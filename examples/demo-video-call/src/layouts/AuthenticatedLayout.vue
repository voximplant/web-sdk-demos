<template>
  <div class="authenticated-layout">
    <router-view />
    <UserMenu class="user-menu" />
  </div>
</template>

<script setup lang="ts">
import { UserMenu } from '@/components';

defineOptions({ name: 'AuthenticatedLayout' });
</script>

<style scoped>
.authenticated-layout {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.user-menu {
  position: fixed;
  top: 16px;
  right: 16px;
}
</style>
