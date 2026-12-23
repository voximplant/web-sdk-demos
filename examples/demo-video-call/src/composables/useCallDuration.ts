import { CALL_DURATION_UPDATE_INTERVAL_MS } from '@/constants';
import { callService } from '@/service/websdk';
import { onUnmounted, ref, type Ref } from 'vue';

const humanizeDurationPart = (value: number): string => {
  return value.toString().padStart(2, '0');
};

const formatDuration = (durationMs: number): string => {
  const totalSeconds = Math.floor(Math.max(0, durationMs) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${humanizeDurationPart(hours)}:${humanizeDurationPart(minutes)}:${humanizeDurationPart(seconds)}`;
};

export const useCallDuration = (callId: string | null): Ref<string> => {
  const duration = ref(formatDuration(0));
  let intervalId: ReturnType<typeof setInterval> | null = null;

  const tick = (): void => {
    if (!callId) return;

    const durationMs = callService.getDuration(callId);
    if (durationMs === null) return;

    duration.value = formatDuration(durationMs);
  };

  if (callId) {
    tick();
    intervalId = setInterval(tick, CALL_DURATION_UPDATE_INTERVAL_MS);
  }

  onUnmounted((): void => {
    if (!intervalId) return;
    clearInterval(intervalId);
    intervalId = null;
  });

  return duration;
};
