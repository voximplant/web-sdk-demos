<template>
  <UICard class="signin-card">
    <Typography font-type="header" font-size="600">Sign in</Typography>
    <form class="signin-form" @submit.prevent="submit">
      <Input
        v-model="username"
        :disabled="signingIn"
        label="Login"
        placeholder="user@app.account.node.voximplant.com"
      />
      <Input
        v-model="password"
        :disabled="signingIn"
        label="Password"
        type="password"
        placeholder="User password"
      />
      <Select
        v-model:model-value="selectedNode"
        :options="nodeOptions"
        :disabled="signingIn"
        label="Node"
        placeholder="Select node"
      />
      <Button
        mode="primary"
        width="fill-container"
        type="submit"
        :disabled="!canSubmit || signingIn"
        :loading="signingIn"
      >
        Sign in
      </Button>
    </form>
  </UICard>
</template>

<script setup lang="ts">
import { Button, Input, Select, Typography } from '@voximplant/spaceui';
import { UICard } from '@/components/ui';
import { useSignIn } from '@/composables/useSignIn';

defineOptions({ name: 'SignInCard' });

const { username, password, selectedNode, nodeOptions, canSubmit, signingIn, submit } =
  useSignIn();
</script>

<style scoped>
.signin-card {
  width: 100%;
  max-width: 360px;
}

.signin-form {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
