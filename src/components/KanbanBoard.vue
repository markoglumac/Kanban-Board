<template>
  <div v-if="store.columns.length === 0 && !adding" class="empty">
    <div class="empty__inner">
      <p class="empty__title">No lists yet</p>
      <p class="empty__text">Lists hold your cards. Start with one, such as "To do".</p>
      <button class="btn" @click="startAdd">
        <AppIcon name="plus" />
        Add a list
      </button>
    </div>
  </div>

  <div v-else class="board">
    <ul class="board__track" aria-label="Lists">
      <li v-for="column in store.columns" :key="column.id" class="board__item">
        <KanbanColumn :column="column" />
      </li>

      <li class="board__item">
        <form v-if="adding" class="add-form" @submit.prevent="confirmAdd">
          <label class="add-form__label" for="new-list-title">List name</label>
          <input
            id="new-list-title"
            ref="inputRef"
            v-model="newTitle"
            class="field"
            placeholder="e.g. Backlog"
            autocomplete="off"
            @keydown.esc="cancelAdd"
          />
          <div class="add-form__actions">
            <button type="submit" class="btn" :disabled="!newTitle.trim()">Add list</button>
            <button type="button" class="btn btn--ghost" @click="cancelAdd">Cancel</button>
          </div>
        </form>

        <button v-else ref="addButtonRef" class="add-list" @click="startAdd">
          <AppIcon name="plus" />
          Add a list
        </button>
      </li>
    </ul>
  </div>

  <CardModal v-if="openCard" :card="openCard.card" :column-id="openCard.column.id" @close="closeCard" />
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useBoardStore } from '@/stores/board'
import AppIcon from './AppIcon.vue'
import CardModal from './CardModal.vue'
import KanbanColumn from './KanbanColumn.vue'

const store = useBoardStore()

const adding = ref(false)
const newTitle = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const addButtonRef = ref<HTMLButtonElement | null>(null)

const openCard = computed(() => (store.openCardId ? store.findCard(store.openCardId) : null))

async function startAdd() {
  adding.value = true
  await nextTick()
  inputRef.value?.focus()
}

async function confirmAdd() {
  const title = newTitle.value.trim()
  if (!title) return
  store.addColumn(title)
  newTitle.value = ''
  // stay in the form so several lists can be added in a row
  await nextTick()
  inputRef.value?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  inputRef.value?.focus()
}

async function cancelAdd() {
  adding.value = false
  newTitle.value = ''
  await nextTick()
  addButtonRef.value?.focus()
}

// The card may have moved lists while the dialog was open, so find its
// open button again rather than relying on the browser's focus restore.
async function closeCard() {
  const id = store.openCardId
  store.openCardId = null
  await nextTick()
  if (id) document.querySelector<HTMLElement>(`[data-card-id="${id}"] .card__open`)?.focus()
}
</script>

<style scoped lang="scss">
.board {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-color: $bg-hover transparent;

  @include screenSize768 {
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 20px;
  }

  &__track {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    width: max-content;
    // first list lines up with the page title; the board runs past it on the right
    padding: 0 $gutter 24px max(#{$gutter}, calc((100vw - #{$content-width}) / 2 + #{$gutter}));

    @include screenSize768 {
      gap: 12px;
      padding-inline: 20px;
    }

    @include screenSize480 {
      padding-inline: 16px;
    }
  }

  &__item {
    flex-shrink: 0;
    scroll-snap-align: start;
  }
}

.add-list {
  @include button-ghost;
  justify-content: flex-start;
  width: $column-width;
  height: 48px;
  padding: 0 16px;
  border-color: $border;
  border-radius: $radius-lg;

  @include screenSize768 {
    width: min(82vw, #{$column-width});
  }
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: $column-width;
  padding: 12px;
  border: 1px solid $border;
  border-radius: $radius-lg;
  background: $bg-secondary;

  @include screenSize768 {
    width: min(82vw, #{$column-width});
  }

  &__label {
    font-size: $font-size-sm;
    color: $text-muted;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }
}

.empty {
  @include container;

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 64px 24px;
    border: 1px dashed $border-strong;
    border-radius: $radius-lg;
    text-align: center;
  }

  &__title {
    font-size: 16px;
    font-weight: 500;
  }

  &__text {
    max-width: 40ch;
    margin-bottom: 16px;
    font-size: $font-size-md;
    color: $text-secondary;
  }
}
</style>
