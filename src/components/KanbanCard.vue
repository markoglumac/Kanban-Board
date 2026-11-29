<template>
  <article class="card" :data-card-id="card.id">
    <span class="card__handle" title="Drag to move" aria-hidden="true">
      <AppIcon name="grip" :size="14" />
    </span>

    <form v-if="editing" class="card__edit" @submit.prevent="confirmEdit">
      <label class="visually-hidden" :for="`rename-${card.id}`">Card title</label>
      <textarea
        :id="`rename-${card.id}`"
        ref="inputRef"
        v-model="editTitle"
        class="field card__edit-input"
        rows="2"
        @keydown.enter.exact.prevent="confirmEdit"
        @keydown.esc="cancelEdit"
      />
      <div class="card__edit-actions">
        <button type="submit" class="btn" :disabled="!editTitle.trim()">Save</button>
        <button type="button" class="btn btn--ghost" @click="cancelEdit">Cancel</button>
      </div>
    </form>

    <template v-else>
      <div class="card__body">
        <ul v-if="card.labels?.length" class="card__labels" aria-label="Labels">
          <li v-for="label in card.labels" :key="label.id" class="label">
            <i class="label__dot" :style="{ background: label.color }" aria-hidden="true" />
            {{ label.text }}
          </li>
        </ul>
        <h3 class="card__heading">
          <button class="card__open" @click="store.openCardId = card.id">{{ card.title }}</button>
        </h3>
        <p v-if="card.description?.trim()" class="card__meta">
          <AppIcon name="notes" :size="14" />
          Notes
        </p>
      </div>

      <div class="card__actions">
        <button class="card__btn" :aria-label="`Rename ${card.title}`" @click="startEdit">
          <AppIcon name="pencil" :size="14" />
        </button>
        <button
          class="card__btn card__btn--danger"
          :aria-label="`Delete ${card.title}`"
          @click="store.deleteCard(columnId, card.id)"
        >
          <AppIcon name="trash" :size="14" />
        </button>
      </div>
    </template>
  </article>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useBoardStore } from '@/stores/board'
import type { Card } from '@/types'
import AppIcon from './AppIcon.vue'

const props = defineProps<{
  card: Card
  columnId: string
}>()

const store = useBoardStore()

const editing = ref(false)
const editTitle = ref('')
const inputRef = ref<HTMLTextAreaElement | null>(null)

async function startEdit() {
  editTitle.value = props.card.title
  editing.value = true
  await nextTick()
  inputRef.value?.focus()
  inputRef.value?.select()
}

function confirmEdit() {
  const title = editTitle.value.trim()
  if (title) store.updateCard(props.columnId, props.card.id, { title })
  closeEdit()
}

function cancelEdit() {
  closeEdit()
}

async function closeEdit() {
  editing.value = false
  await nextTick()
  document.querySelector<HTMLElement>(`[data-card-id="${props.card.id}"] .card__open`)?.focus()
}
</script>

<style scoped lang="scss">
.card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 4px;
  padding: 10px 6px 10px 4px;
  border: 1px solid $border;
  border-radius: $radius-md;
  background: $bg-elevated;
  transition:
    background-color $duration-fast,
    border-color $duration-fast;

  &:hover,
  &:focus-within {
    background: $bg-hover;
    border-color: $border-strong;
  }

  &__handle {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 20px;
    height: 24px;
    border-radius: 4px;
    color: $text-muted;
    cursor: grab;
    touch-action: none;
    transition: color $duration-fast;

    &:hover {
      color: $text-primary;
    }

    &:active {
      cursor: grabbing;
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    padding-top: 2px;
  }

  &__labels {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 8px;
  }

  &__heading {
    font-size: $font-size-md;
    font-weight: 500;
    line-height: 1.45;
  }

  // The title opens the details dialog; the button stretches over the
  // card so the whole card is a click target, while the other buttons
  // sit above it as siblings rather than nested inside it.
  &__open {
    display: inline;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    text-align: left;
    overflow-wrap: anywhere;
    cursor: pointer;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }

    &:focus-visible {
      outline: none;

      &::after {
        outline: 2px solid $text-primary;
        outline-offset: 2px;
        border-radius: $radius-md;
      }
    }
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 6px;
    font-size: $font-size-xs;
    color: $text-muted;
  }

  &__actions {
    position: relative;
    z-index: 1;
    display: flex;
    opacity: 0;
    transition: opacity $duration-fast;

    .card:hover &,
    .card:focus-within & {
      opacity: 1;
    }

    @media (hover: none) {
      opacity: 1;
    }
  }

  &__btn {
    @include icon-button;
    width: 28px;
    height: 28px;

    &--danger:hover {
      color: $error;
    }
  }

  &__edit {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__edit-input {
    resize: none;
  }

  &__edit-actions {
    display: flex;
    gap: 8px;
  }
}

.label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: $radius-full;
  background: $bg-secondary;
  font-size: $font-size-xs;
  font-weight: 500;
  color: $text-secondary;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
}

.visually-hidden {
  @include visually-hidden;
}
</style>
