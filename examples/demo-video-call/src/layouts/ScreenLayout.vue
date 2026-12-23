<template>
  <section class="screen">
    <UIBackground v-if="!plain" :glows="glows" />
    <div class="screen-content">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { UIBackground } from '@/components/ui';

defineOptions({ name: 'ScreenLayout' });

interface Props {
  glows?: boolean;
  plain?: boolean;
}

withDefaults(defineProps<Props>(), {
  glows: false,
  plain: false,
});
</script>

<style scoped>
.screen {
  position: relative;
  z-index: 0;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.screen-content {
  position: relative;
  z-index: 1;
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  padding: 16px;
}

@media (min-width: 768px) {
  .screen-content {
    padding: 24px;
  }
}

@media (min-width: 1280px) {
  .screen-content {
    padding: 32px 40px;
  }
}

@media (max-height: 500px) {
  .screen-content {
    padding-block: 8px;
  }
}
</style>
