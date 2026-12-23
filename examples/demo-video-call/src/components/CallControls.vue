<template>
  <div class="call-controls">
    <div class="call-controls__duration">
      <Typography font-color="gray-700">{{ duration }}</Typography>
    </div>

    <div class="call-controls__buttons">
      <Hint :text="muteHint">
        <Button
          mode="outlined"
          icon-only
          :icon="muteIcon"
          :disabled="disabled"
          @click="emit('toggleMute')"
        />
      </Hint>
      <Hint :text="videoHint">
        <Button
          mode="outlined"
          icon-only
          :icon="videoIcon"
          :disabled="disabled"
          @click="emit('toggleVideo')"
        />
      </Hint>
      <Hint text="Hang up">
        <Button
          mode="alert"
          icon-only
          :icon="hangupIcon"
          :disabled="disabled"
          @click="emit('hangup')"
        />
      </Hint>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button, Hint, Typography } from '@voximplant/spaceui';
import { computed } from 'vue';

interface Props {
  muted: boolean;
  sendingVideo: boolean;
  duration: string;
  disabled?: boolean;
}

interface CallIcon {
  spriteUrl: string;
  name: string;
  width: string;
  height: string;
}

defineOptions({ name: 'CallControls' });

const CALL_ICON_SPRITE = '/icons/sprite.svg';
const CALL_ICON_SIZE = '25px';

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
});

const emit = defineEmits<{
  toggleMute: [];
  toggleVideo: [];
  hangup: [];
}>();

const callIcon = (name: string): CallIcon => {
  return {
    spriteUrl: CALL_ICON_SPRITE,
    name,
    width: CALL_ICON_SIZE,
    height: CALL_ICON_SIZE,
  };
};

const muteHint = computed((): string => {
  return props.muted ? 'Unmute microphone' : 'Mute microphone';
});

const videoHint = computed((): string => {
  return props.sendingVideo ? 'Turn off the camera' : 'Turn on the camera';
});

const muteIcon = computed((): CallIcon => {
  return callIcon(props.muted ? 'ic25-mic-off' : 'ic25-mic-on-40');
});

const videoIcon = computed((): CallIcon => {
  return callIcon(props.sendingVideo ? 'ic25-video-on' : 'ic25-video-off');
});

const hangupIcon = callIcon('ic25-leave-call-white');
</script>

<style scoped>
.call-controls {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 12px;
  border-radius: var(--rounded-lg);
  background-color: var(--sui-white);
  box-shadow: var(--sui-shadow-04);
}

.call-controls__duration {
  justify-self: start;
}

.call-controls__buttons {
  grid-column: 2;
  display: flex;
  gap: 12px;
}

@media (max-width: 767px) {
  .call-controls {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .call-controls__duration {
    display: none;
  }

  .call-controls__buttons {
    grid-column: 1;
  }
}
</style>
