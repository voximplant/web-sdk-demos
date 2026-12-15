<template>
  <div class="app-shell">
    <main class="app-main">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'DefaultLayout' });
</script>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  overflow: hidden;
}

.app-main {
  flex: 1;
  display: flex;
  min-width: 0;
  min-height: 0;
  padding: 16px 16px;
  background: #fff;
}

@media (min-width: 768px) {
  .app-main {
    padding: 24px 24px;
  }
}

@media (min-width: 1280px) {
  .app-main {
    padding: 32px 40px;
  }
}

@media (max-height: 500px) {
  .app-main {
    padding-block: 8px;
  }
}
</style>
