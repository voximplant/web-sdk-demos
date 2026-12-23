<template>
  <div
    class="participant-tile"
    :class="{ 'participant-tile--adaptive-hide-name': adaptiveHideName }"
  >
    <slot />
    <div v-if="!hasVideo" class="participant-tile__placeholder">
      <Icon
        sprite-url="/icons/sprite.svg"
        name="ic25-video-off"
        :width="48"
        :height="48"
      />
    </div>
    <div v-if="name" class="participant-tile__name">
      <Typography class="participant-tile__name-text" font-color="white">{{ name }}</Typography>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon, Typography } from '@voximplant/spaceui';

interface Props {
  name: string;
  hasVideo: boolean;
  adaptiveHideName?: boolean;
}

defineOptions({ name: 'ParticipantTile' });

withDefaults(defineProps<Props>(), {
  adaptiveHideName: false,
});
</script>

<style scoped>
.participant-tile {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--rounded-md);
  background-color: var(--sui-gray-800);
}

.participant-tile__placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--sui-white);
}

.participant-tile__name {
  position: absolute;
  left: 6px;
  bottom: 6px;
  z-index: 1;
  display: flex;
  align-items: center;
  min-width: 0;
  max-width: calc(100% - 12px);
  height: 24px;
  padding: 0 6px;
  overflow: hidden;
  border-radius: var(--rounded-sm);
  background-color: rgb(31 28 40 / 70%);
}

.participant-tile__name-text {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 767px) {
  .participant-tile--adaptive-hide-name .participant-tile__name {
    display: none;
  }
}

@media (min-width: 768px) {
  .participant-tile__name {
    left: 8px;
    bottom: 8px;
    max-width: calc(100% - 16px);
  }
}
</style>
