<template>
  <ScreenLayout glows>
    <OutgoingCallCard />
  </ScreenLayout>
</template>

<script setup lang="ts">
import { OutgoingCallCard } from '@/components';
import { ScreenLayout } from '@/layouts';

defineOptions({ name: 'MainView' });
</script>
