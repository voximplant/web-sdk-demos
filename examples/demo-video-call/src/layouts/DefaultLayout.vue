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
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background-color: var(--sui-purple-900);
}
</style>
