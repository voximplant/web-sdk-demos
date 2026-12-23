<template>
  <ScreenLayout glows>
    <OutgoingCallCard />
  </ScreenLayout>
  <UserMenu class="user-menu" />
</template>

<script setup lang="ts">
import { OutgoingCallCard, UserMenu } from '@/components';
import { ScreenLayout } from '@/layouts';

defineOptions({ name: 'MainView' });
</script>

<style scoped>
.user-menu {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 2;
}
</style>
