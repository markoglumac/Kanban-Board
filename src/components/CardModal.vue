<template>
  <Teleport to="body">
    <dialog
      ref="dialogRef"
      class="dialog"
      aria-labelledby="card-dialog-title"
      @cancel.prevent="close"
      @click.self="close"
    >
      <div class="dialog__panel">
        <header class="dialog__top">
          <h2 id="card-dialog-title" class="visually-hidden">Card details</h2>
          <label class="visually-hidden" for="card-dialog-name">Card title</label>
          <textarea
            id="card-dialog-name"
            v-model="localTitle"
            class="dialog__title"
            rows="1"
            @keydown.enter.prevent="($event.target as HTMLTextAreaElement).blur()"
            @blur="saveTitle"
          />
          <button class="dialog__close" aria-label="Close" @click="close">
            <AppIcon name="x" :size="18" />
          </button>
        </header>

        <div class="dialog__section">
          <label class="dialog__heading" for="card-dialog-list">List</label>
          <select
            id="card-dialog-list"
            class="field dialog__select"
            :value="columnId"
            @change="moveTo(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="col in store.columns" :key="col.id" :value="col.id">
              {{ col.title }}
            </option>
          </select>
        </div>

        <div class="dialog__section">
          <h3 class="dialog__heading">Labels</h3>
          <ul v-if="card.labels?.length" class="dialog__labels">
            <li v-for="label in card.labels" :key="label.id" class="label">
              <i class="label__dot" :style="{ background: label.color }" aria-hidden="true" />
              {{ label.text }}
              <button
                class="label__remove"
                :aria-label="`Remove label ${label.text}`"
                @click="removeLabel(label.id)"
              >
                <AppIcon name="x" :size="12" />
              </button>
            </li>
          </ul>

          <form class="label-form" @submit.prevent="addLabel">
            <label class="visually-hidden" for="card-dialog-label">New label</label>
            <input
              id="card-dialog-label"
              v-model="newLabelText"
              class="field label-form__input"
              placeholder="New label"
              autocomplete="off"
            />
            <div class="swatches" role="radiogroup" aria-label="Label color">
              <button
                v-for="color in LABEL_COLORS"
                :key="color.value"
                type="button"
                role="radio"
                class="swatches__item"
                :aria-checked="selectedColor === color.value"
                :aria-label="color.name"
                :style="{ '--swatch': color.value }"
                @click="selectedColor = color.value"
              />
            </div>
            <button type="submit" class="btn btn--secondary" :disabled="!newLabelText.trim()">
              Add label
            </button>
          </form>
        </div>

        <div class="dialog__section">
          <label class="dialog__heading" for="card-dialog-notes">Notes</label>
          <textarea
            id="card-dialog-notes"
            v-model="localDescription"
            class="field dialog__notes"
            rows="6"
            placeholder="Add details, links or a checklist"
            @blur="saveDescription"
          />
        </div>

        <footer class="dialog__footer">
          <button class="btn btn--ghost dialog__delete" @click="deleteCard">
            <AppIcon name="trash" />
            Delete card
          </button>
          <button class="btn" @click="close">Done</button>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useBoardStore } from '@/stores/board'
import { LABEL_COLORS, type Card, type Label } from '@/types'
import AppIcon from './AppIcon.vue'

const props = defineProps<{
  card: Card
  columnId: string
}>()

const emit = defineEmits<{
  close: []
}>()

const store = useBoardStore()
const dialogRef = ref<HTMLDialogElement | null>(null)

const localTitle = ref(props.card.title)
const localDescription = ref(props.card.description ?? '')
const newLabelText = ref('')
const selectedColor = ref<string>(LABEL_COLORS[0].value)

watch(
  () => props.card.id,
  () => {
    localTitle.value = props.card.title
    localDescription.value = props.card.description ?? ''
  },
)

onMounted(() => dialogRef.value?.showModal())

function saveTitle() {
  const title = localTitle.value.trim()
  if (title) store.updateCard(props.columnId, props.card.id, { title })
  else localTitle.value = props.card.title
}

function saveDescription() {
  store.updateCard(props.columnId, props.card.id, { description: localDescription.value })
}

function addLabel() {
  const text = newLabelText.value.trim()
  if (!text) return
  const label: Label = { id: crypto.randomUUID(), text, color: selectedColor.value }
  store.updateCard(props.columnId, props.card.id, { labels: [...(props.card.labels ?? []), label] })
  newLabelText.value = ''
}

function removeLabel(id: string) {
  const labels = (props.card.labels ?? []).filter((l) => l.id !== id)
  store.updateCard(props.columnId, props.card.id, { labels })
}

function moveTo(columnId: string) {
  saveTitle()
  saveDescription()
  store.moveCard(props.card.id, columnId)
}

function deleteCard() {
  store.deleteCard(props.columnId, props.card.id)
}

function close() {
  saveTitle()
  saveDescription()
  dialogRef.value?.close()
  emit('close')
}
</script>

<style scoped lang="scss">
.dialog {
  width: 560px;
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 64px);
  padding: 0;
  border: 1px solid $border-strong;
  border-radius: $radius-lg;
  background: $bg-secondary;
  color: $text-primary;
  box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.7);

  &::backdrop {
    background: rgba(0, 0, 0, 0.6);
  }

  @include screenSize768 {
    max-width: 100vw;
    width: 100%;
    max-height: 88dvh;
    margin: auto 0 0;
    border-bottom: 0;
    border-radius: $radius-lg $radius-lg 0 0;
  }

  &__panel {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 20px 24px 24px;

    @include screenSize480 {
      padding: 16px 16px 20px;
    }
  }

  &__top {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  &__title {
    flex: 1;
    min-width: 0;
    margin: 0 0 0 -8px;
    padding: 4px 8px;
    border: 1px solid transparent;
    border-radius: $radius-md;
    background: transparent;
    font-size: $font-size-xl;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.015em;
    resize: none;
    field-sizing: content;
    transition:
      border-color $duration-fast,
      background-color $duration-fast;

    &:hover {
      border-color: $border;
    }

    &:focus {
      outline: none;
      border-color: rgba(255, 255, 255, 0.4);
      background: $bg-elevated;
    }
  }

  &__close {
    @include icon-button;
    width: 36px;
    height: 36px;
  }

  &__section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__heading {
    font-size: $font-size-md;
    font-weight: 600;
  }

  &__select {
    appearance: none;
    padding-right: 36px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%237f7f88' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    cursor: pointer;
  }

  &__labels {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__notes {
    line-height: 1.6;
    resize: vertical;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-top: 16px;
    border-top: 1px solid $border;
  }

  &__delete:hover:not(:disabled) {
    color: $error;
  }
}

.label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 2px 0 10px;
  border-radius: $radius-full;
  background: $bg-elevated;
  font-size: $font-size-sm;
  font-weight: 500;
  color: $text-secondary;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  &__remove {
    @include icon-button;
    width: 24px;
    height: 24px;
    border-radius: $radius-full;
  }
}

.label-form {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  &__input {
    flex: 1;
    min-width: 160px;
  }
}

.swatches {
  display: flex;
  gap: 2px;

  &__item {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: $radius-full;
    background: transparent;
    cursor: pointer;

    &::before {
      content: '';
      width: 16px;
      height: 16px;
      border-radius: inherit;
      background: var(--swatch);
      transition: box-shadow $duration-fast;
    }

    &:hover::before {
      box-shadow: 0 0 0 2px $bg-secondary, 0 0 0 3px $border-strong;
    }

    &[aria-checked='true']::before {
      box-shadow: 0 0 0 2px $bg-secondary, 0 0 0 4px $text-primary;
    }
  }
}

.visually-hidden {
  @include visually-hidden;
}
</style>
