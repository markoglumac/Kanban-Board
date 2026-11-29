<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="/" class="brand">
        <span class="brand-mark" aria-hidden="true"></span>
        Kanban Board
      </a>
      <p class="saved-note">Saved in this browser</p>
    </div>
  </header>

  <RouterView id="main" />

  <footer class="footer">
    <div class="footer-inner">
      <p>Built by Marko Glumac</p>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.skip-link {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 100;
  padding: 8px 12px;
  border-radius: $radius-sm;
  background: $text-primary;
  color: $bg-primary;
  font-size: $font-size-sm;
  font-weight: 500;
  text-decoration: none;
  transform: translateY(-200%);

  &:focus-visible {
    transform: none;
  }
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba($bg-primary, 0.8);
  backdrop-filter: saturate(1.4) blur(12px);
  -webkit-backdrop-filter: saturate(1.4) blur(12px);
  border-bottom: 1px solid $border;
}

.topbar-inner {
  @include container;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 60px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: $text-primary;
  border-radius: $radius-sm;
}

// A tiny "board" glyph: three columns of different heights
.brand-mark {
  width: 18px;
  height: 18px;
  background:
    linear-gradient($text-primary, $text-primary) left top / 5px 100% no-repeat,
    linear-gradient($text-primary, $text-primary) center top / 5px 65% no-repeat,
    linear-gradient($text-primary, $text-primary) right top / 5px 35% no-repeat;
  border-radius: 2px;
}

.saved-note {
  font-size: $font-size-sm;
  color: $text-muted;
}

.footer {
  margin-top: 64px;
  border-top: 1px solid $border;
}

.footer-inner {
  @include container;
  padding-top: 24px;
  padding-bottom: 32px;
  font-size: $font-size-sm;
  color: $text-muted;
}
</style>
