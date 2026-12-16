<template>
  <ScreenLayout glows>
    <SignInCard />
  </ScreenLayout>
</template>

<script setup lang="ts">
import { SignInCard } from '@/components';
import { ScreenLayout } from '@/layouts';

defineOptions({ name: 'SignInView' });
</script>
