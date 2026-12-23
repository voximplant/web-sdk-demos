<template>
  <Teleport to="body">
    <div class="ui-modal">
      <div class="ui-modal-card">
        <Typography font-type="header" font-size="600">{{ title }}</Typography>
        <Typography font-color="gray-600">{{ description }}</Typography>
        <Button mode="primary" width="fill-container" @click="emit('action')">
          {{ actionLabel }}
        </Button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { Button, Typography } from '@voximplant/spaceui';

interface Props {
  title: string;
  description: string;
  actionLabel: string;
}

defineOptions({ name: 'UIModal' });

defineProps<Props>();

const emit = defineEmits<{
  action: [];
}>();
</script>

<style scoped>
.ui-modal {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgb(31 28 40 / 40%);
}

.ui-modal-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: min(100%, 360px);
  padding: 20px;
  border-radius: var(--rounded-lg);
  background-color: var(--sui-white);
  box-shadow: var(--sui-shadow-04);
}
</style>
