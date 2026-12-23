<template>
  <div class="user-menu">
    <Typography>{{ usernameToShow }}</Typography>
    <Button size="s" mode="flat" @click="signOut">Sign out</Button>
  </div>
</template>

<script setup lang="ts">
import { Button, Typography } from '@voximplant/spaceui';
import { computed } from 'vue';
import { useSignOut } from '@/composables/useSignOut';
import { username } from '@/store/user';

defineOptions({ name: 'UserMenu' });

const { signOut } = useSignOut();

const usernameToShow = computed((): string => username.value.split('@')[0] ?? '');
</script>

<style scoped>
.user-menu {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 4px 4px 12px;
  border-radius: var(--rounded-md);
  background-color: var(--sui-white);
  box-shadow: var(--sui-shadow-02);
}
</style>
