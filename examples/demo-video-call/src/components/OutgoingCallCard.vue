<template>
  <UICard class="outgoing-call-card">
    <Typography font-type="header" font-size="600">Call</Typography>
    <form class="outgoing-call-form">
      <Input
        v-model="callDestination"
        :disabled="calling"
        label="Call destination"
        placeholder="15551234567 or username"
      />
      <Button
        mode="secondary"
        width="fill-container"
        type="button"
        :disabled="!canCall || calling"
        :loading="calling"
        @click="startCall(false)"
      >
        Audio call
      </Button>
      <Button
        mode="primary"
        width="fill-container"
        type="button"
        :disabled="!canCall || calling"
        :loading="calling"
        @click="startCall(true)"
      >
        Video call
      </Button>
    </form>
  </UICard>
</template>

<script setup lang="ts">
import { Button, Input, Typography } from '@voximplant/spaceui';
import { UICard } from '@/components/ui';
import { useOutgoingCall } from '@/composables/useOutgoingCall';

defineOptions({ name: 'OutgoingCallCard' });

const { callDestination, canCall, calling, startCall } = useOutgoingCall();
</script>

<style scoped>
.outgoing-call-card {
  width: 100%;
  max-width: 360px;
}

.outgoing-call-form {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
