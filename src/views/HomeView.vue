<template>
  <main class="home" tabindex="-1">
    <div class="intro">
      <h1 class="title">Board</h1>
      <p class="summary">
        {{ store.columns.length }} {{ store.columns.length === 1 ? 'list' : 'lists' }} ·
        {{ store.cardCount }} {{ store.cardCount === 1 ? 'card' : 'cards' }}
      </p>
    </div>

    <KanbanBoard />
  </main>
</template>

<script setup lang="ts">
import KanbanBoard from '@/components/KanbanBoard.vue'
import { useBoardStore } from '@/stores/board'

const store = useBoardStore()
</script>

<style scoped lang="scss">
.home:focus {
  outline: none;
}

.intro {
  @include container;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-top: 64px;
  padding-bottom: 32px;

  @include screenSize768 {
    padding-top: 40px;
    padding-bottom: 24px;
  }
}

.title {
  font-size: $font-size-3xl;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;

  @include screenSize480 {
    font-size: 32px;
  }
}

.summary {
  font-size: $font-size-sm;
  color: $text-muted;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
