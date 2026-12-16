<template>
  <section class="ui-card">
    <slot />
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'UICard' });
</script>

<style scoped>
.ui-card {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 20px;
  border: var(--sui-border-1px-solid-gray-300);
  border-radius: var(--rounded-lg);
  background-color: var(--sui-white);
  box-shadow: var(--sui-shadow-04);
}
</style>
