<template>
  <div ref="slot" class="audio-slot" />
</template>

<script setup lang="ts">
import { streamService } from '@/service/websdk';
import type { Stream } from '@voximplant/websdk/modules/stream';
import { onMounted, onUnmounted, ref } from 'vue';

interface Props {
  streamId: string;
  resolveStream: (streamId: string) => Stream | null;
}

defineOptions({ name: 'AudioSlot' });

const props = defineProps<Props>();
const slot = ref<HTMLElement | null>(null);

onMounted((): void => {
  const container = slot.value;
  const stream = props.resolveStream(props.streamId);
  if (!container || !stream) return;

  streamService.renderAudio(stream, container);
});

onUnmounted((): void => {
  streamService.clearRenderer(props.streamId);
});
</script>

<style scoped>
.audio-slot {
  display: none;
}
</style>
