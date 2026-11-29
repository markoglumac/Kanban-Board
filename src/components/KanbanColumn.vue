<template>
  <section class="column" :aria-labelledby="`list-${column.id}`">
    <header class="column__header">
      <h2 :id="`list-${column.id}`" class="column__title">{{ column.title }}</h2>
      <span class="column__count" :aria-label="`${cards.length} cards`">{{ cards.length }}</span>
      <button
        v-if="!confirmingDelete"
        class="column__delete"
        :aria-label="`Delete list ${column.title}`"
        @click="requestDelete"
      >
        <AppIcon name="trash" />
      </button>
    </header>

    <div v-if="confirmingDelete" class="confirm" role="group" aria-label="Confirm delete">
      <p class="confirm__text">
        Delete this list and its {{ cards.length }} {{ cards.length === 1 ? 'card' : 'cards' }}?
      </p>
      <div class="confirm__actions">
        <button ref="confirmRef" class="btn btn--secondary confirm__danger" @click="deleteNow">
          Delete
        </button>
        <button class="btn btn--ghost" @click="confirmingDelete = false">Cancel</button>
      </div>
    </div>

    <VueDraggable
      v-model="cards"
      tag="ul"
      group="cards"
      class="column__cards"
      :class="{ 'is-empty': cards.length === 0 }"
      :aria-label="`Cards in ${column.title}`"
      ghost-class="is-ghost"
      handle=".card__handle"
      :animation="150"
    >
      <li v-for="card in cards" :key="card.id">
        <KanbanCard :card="card" :column-id="column.id" />
      </li>
    </VueDraggable>

    <form v-if="adding" class="add-form" @submit.prevent="confirmAdd">
      <label class="visually-hidden" :for="`new-card-${column.id}`">Card title</label>
      <textarea
        :id="`new-card-${column.id}`"
        ref="inputRef"
        v-model="newTitle"
        class="field add-form__input"
        placeholder="What needs doing?"
        rows="2"
        @keydown.enter.exact.prevent="confirmAdd"
        @keydown.esc="cancelAdd"
      />
      <div class="add-form__actions">
        <button type="submit" class="btn" :disabled="!newTitle.trim()">Add card</button>
        <button type="button" class="btn btn--ghost" @click="cancelAdd">Cancel</button>
      </div>
    </form>

    <button v-else ref="addButtonRef" class="column__add" @click="startAdd">
      <AppIcon name="plus" />
      Add a card
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { useBoardStore } from '@/stores/board'
import type { Card, Column } from '@/types'
import AppIcon from './AppIcon.vue'
import KanbanCard from './KanbanCard.vue'

const props = defineProps<{
  column: Column
}>()

const store = useBoardStore()

const cards = computed<Card[]>({
  get: () => props.column.cards,
  set: (val) => {
    const col = store.columns.find((c) => c.id === props.column.id)
    if (col) col.cards = val
  },
})

const adding = ref(false)
const newTitle = ref('')
const inputRef = ref<HTMLTextAreaElement | null>(null)
const addButtonRef = ref<HTMLButtonElement | null>(null)

async function startAdd() {
  adding.value = true
  await nextTick()
  inputRef.value?.focus()
}

async function confirmAdd() {
  const title = newTitle.value.trim()
  if (!title) return
  store.addCard(props.column.id, title)
  newTitle.value = ''
  // stay in the form so several cards can be added in a row
  await nextTick()
  inputRef.value?.focus()
}

async function cancelAdd() {
  adding.value = false
  newTitle.value = ''
  await nextTick()
  addButtonRef.value?.focus()
}

// Empty lists go straight away; lists with cards ask first
const confirmingDelete = ref(false)
const confirmRef = ref<HTMLButtonElement | null>(null)

async function requestDelete() {
  if (cards.value.length === 0) return deleteNow()
  confirmingDelete.value = true
  await nextTick()
  confirmRef.value?.focus()
}

function deleteNow() {
  store.deleteColumn(props.column.id)
}
</script>

<style scoped lang="scss">
.column {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: $column-width;
  padding: 8px;
  border: 1px solid $border;
  border-radius: $radius-lg;
  background: $bg-secondary;

  @include screenSize768 {
    width: min(82vw, #{$column-width});
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 4px 0 8px;
  }

  &__title {
    min-width: 0;
    font-size: $font-size-md;
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  &__count {
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: $radius-full;
    background: $bg-hover;
    color: $text-secondary;
    font-size: $font-size-xs;
    font-weight: 600;
    line-height: 20px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  &__delete {
    @include icon-button;
    margin-left: auto;
    opacity: 0;
    transition:
      opacity $duration-fast,
      background-color $duration-fast,
      color $duration-fast;

    .column:hover &,
    &:focus-visible {
      opacity: 1;
    }

    &:hover {
      color: $error;
    }

    @media (hover: none) {
      opacity: 1;
    }
  }

  &__cards {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 64px;
    margin: 0;

    // Placeholder left where the card will land while dragging
    > li.is-ghost :deep(.card) {
      border-style: dashed;
      border-color: $border-strong;
      background: transparent;

      > * {
        visibility: hidden;
      }
    }

    // Drop zone hint for an empty list; a pseudo-element so the
    // drag library never treats it as a card
    &.is-empty::after {
      content: 'No cards';
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      border: 1px dashed $border-strong;
      border-radius: $radius-md;
      font-size: $font-size-sm;
      color: $text-muted;
      pointer-events: none;
    }
  }

  &__add {
    @include button-ghost;
    justify-content: flex-start;
    width: 100%;
    padding: 0 8px;
  }
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__input {
    resize: none;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }
}

.confirm {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border: 1px solid rgba($error, 0.25);
  border-radius: $radius-md;
  background: rgba($error, 0.06);

  &__text {
    font-size: $font-size-md;
    color: $text-primary;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }

  &__danger:hover:not(:disabled) {
    border-color: rgba($error, 0.5);
  }
}

.visually-hidden {
  @include visually-hidden;
}
</style>
