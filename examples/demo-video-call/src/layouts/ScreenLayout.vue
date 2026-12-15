<template>
  <section class="screen">
    <slot />
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'ScreenLayout' });
</script>

<style scoped>
.screen {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
}
</style>
