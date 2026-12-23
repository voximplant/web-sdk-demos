<template>
  <div ref="slot" class="video-slot" />
</template>

<script setup lang="ts">
import { streamService } from '@/service/websdk';
import type { Stream } from '@voximplant/websdk/modules/stream';
import { onMounted, onUnmounted, ref } from 'vue';

interface Props {
  streamId: string;
  resolveStream: (streamId: string) => Stream | null;
  mirror?: boolean;
}

defineOptions({ name: 'VideoSlot' });

const props = withDefaults(defineProps<Props>(), {
  mirror: false,
});

const slot = ref<HTMLElement | null>(null);

onMounted((): void => {
  const container = slot.value;
  const stream = props.resolveStream(props.streamId);
  if (!container || !stream) return;

  streamService.renderVideo(stream, container, props.mirror);
});

onUnmounted((): void => {
  streamService.clearRenderer(props.streamId);
});
</script>

<style scoped>
.video-slot {
  width: 100%;
  height: 100%;
}
</style>
