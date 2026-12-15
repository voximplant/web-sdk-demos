<script setup lang="ts">
import { NotificationManager } from '@voximplant/spaceui';
import { DefaultLayout } from './layouts';
</script>

<template>
  <NotificationManager />
  <DefaultLayout>
    <router-view />
  </DefaultLayout>
</template>
