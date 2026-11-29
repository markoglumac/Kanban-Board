export interface Label {
  id: string
  text: string
  color: string
}

export interface Card {
  id: string
  title: string
  description?: string
  labels?: Label[]
}

export interface Column {
  id: string
  title: string
  cards: Card[]
}

export interface BoardState {
  columns: Column[]
}

// User-picked label tones, tuned to read on the near-black surfaces.
// They are the only saturated color the board shows.
export const LABEL_COLORS = [
  { name: 'Green', value: '#34d399' },
  { name: 'Blue', value: '#60a5fa' },
  { name: 'Violet', value: '#a78bfa' },
  { name: 'Pink', value: '#f472b6' },
  { name: 'Amber', value: '#fbbf24' },
  { name: 'Grey', value: '#a1a1aa' },
] as const
