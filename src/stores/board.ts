import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Card, Column } from '@/types'

const STORAGE_KEY = 'kanban-board'

function createDefaultColumns(): Column[] {
  return [
    {
      id: 'todo',
      title: 'To do',
      cards: [
        { id: crypto.randomUUID(), title: 'Set up project' },
        { id: crypto.randomUUID(), title: 'Design the UI' },
      ],
    },
    {
      id: 'in-progress',
      title: 'In progress',
      cards: [{ id: crypto.randomUUID(), title: 'Build Kanban board' }],
    },
    {
      id: 'done',
      title: 'Done',
      cards: [],
    },
  ]
}

function loadFromStorage(): Column[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = saved ? JSON.parse(saved) : null
    return Array.isArray(parsed) ? (parsed as Column[]) : createDefaultColumns()
  } catch {
    return createDefaultColumns()
  }
}

export const useBoardStore = defineStore('board', () => {
  const columns = ref<Column[]>(loadFromStorage())

  // The card whose details dialog is open. Kept here, not in KanbanCard,
  // so the dialog stays open when its card moves to another list.
  const openCardId = ref<string | null>(null)

  const cardCount = computed(() => columns.value.reduce((sum, col) => sum + col.cards.length, 0))

  watch(columns, (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)), { deep: true })

  function findColumn(columnId: string) {
    return columns.value.find((c) => c.id === columnId)
  }

  function findCard(cardId: string): { card: Card; column: Column } | null {
    for (const column of columns.value) {
      const card = column.cards.find((c) => c.id === cardId)
      if (card) return { card, column }
    }
    return null
  }

  function addCard(columnId: string, title: string) {
    findColumn(columnId)?.cards.push({ id: crypto.randomUUID(), title })
  }

  function deleteCard(columnId: string, cardId: string) {
    const col = findColumn(columnId)
    if (col) col.cards = col.cards.filter((c) => c.id !== cardId)
    if (openCardId.value === cardId) openCardId.value = null
  }

  function updateCard(columnId: string, cardId: string, patch: Partial<Omit<Card, 'id'>>) {
    const card = findColumn(columnId)?.cards.find((c) => c.id === cardId)
    if (card) Object.assign(card, patch)
  }

  // Keyboard and single-pointer alternative to dragging: moves a card to the end of a list
  function moveCard(cardId: string, toColumnId: string) {
    const found = findCard(cardId)
    const target = findColumn(toColumnId)
    if (!found || !target || found.column.id === toColumnId) return
    found.column.cards = found.column.cards.filter((c) => c.id !== cardId)
    target.cards.push(found.card)
  }

  function addColumn(title: string) {
    columns.value.push({ id: crypto.randomUUID(), title, cards: [] })
  }

  function deleteColumn(columnId: string) {
    const col = findColumn(columnId)
    if (col?.cards.some((c) => c.id === openCardId.value)) openCardId.value = null
    columns.value = columns.value.filter((c) => c.id !== columnId)
  }

  return {
    columns,
    openCardId,
    cardCount,
    findCard,
    addCard,
    deleteCard,
    updateCard,
    moveCard,
    addColumn,
    deleteColumn,
  }
})
