<template>
  <ScreenLayout class="call-screen" plain>
    <div class="call">
      <div class="call-stage">
        <div v-if="connecting" class="call-connecting">
          <Spinner size="xl" />
          <Typography font-color="white">Connecting...</Typography>
        </div>

        <ParticipantTile
          v-else
          class="remote-tile"
          :name="remoteName"
          :has-video="Boolean(remoteVideoStreamId)"
        >
          <VideoSlot
            v-if="remoteVideoStreamId"
            :key="remoteVideoStreamId"
            :stream-id="remoteVideoStreamId"
            :resolve-stream="resolveRemoteStream"
          />
        </ParticipantTile>

        <ParticipantTile
          class="local-tile"
          :name="localName"
          :has-video="Boolean(localVideoStreamId)"
          adaptive-hide-name
        >
          <VideoSlot
            v-if="localVideoStreamId"
            :key="localVideoStreamId"
            :stream-id="localVideoStreamId"
            :resolve-stream="resolveLocalStream"
            mirror
          />
        </ParticipantTile>
      </div>

      <CallControls
        :muted="muted"
        :sending-video="sendingVideo"
        :duration="duration"
        :disabled="failed"
        @toggle-mute="toggleMute"
        @toggle-video="toggleVideo"
        @hangup="hangup"
      />

      <UIModal
        v-if="failed"
        title="Call failed"
        :description="failDescription"
        action-label="Close"
        @action="exitToMain"
      />
    </div>

    <Teleport to="body">
      <AudioSlot
        v-if="remoteAudioStreamId"
        :key="remoteAudioStreamId"
        :stream-id="remoteAudioStreamId"
        :resolve-stream="resolveRemoteStream"
      />
    </Teleport>
  </ScreenLayout>
</template>

<script setup lang="ts">
import { AudioSlot, CallControls, ParticipantTile, VideoSlot } from '@/components';
import { UIModal } from '@/components/ui';
import { useCallScreen } from '@/composables/useCallScreen';
import { ScreenLayout } from '@/layouts';
import { Spinner, Typography } from '@voximplant/spaceui';

defineOptions({ name: 'CallView' });

const {
  remoteName,
  localName,
  connecting,
  failed,
  failDescription,
  duration,
  muted,
  sendingVideo,
  remoteVideoStreamId,
  remoteAudioStreamId,
  localVideoStreamId,
  resolveRemoteStream,
  resolveLocalStream,
  toggleMute,
  toggleVideo,
  hangup,
  exitToMain,
} = useCallScreen();
</script>

<style scoped>
.call-screen {
  background-color: var(--sui-gray-900);
}

.call {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1440px;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.call-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  border-radius: var(--rounded-md);
  background-color: var(--sui-gray-900);
}

.call-connecting {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
  height: 100%;
}

.remote-tile {
  width: 100%;
  height: 100%;
}

.local-tile {
  position: absolute;
  right: 16px;
  bottom: 16px;
  width: min(36%, 140px);
  height: auto;
  aspect-ratio: 16 / 9;
  box-shadow: var(--sui-shadow-04);
}

@media (orientation: portrait) {
  .local-tile {
    top: 16px;
    right: 16px;
    bottom: auto;
    height: auto;
    aspect-ratio: 11 / 16;
  }
}

@media (max-width: 479px) and (orientation: portrait) {
  .local-tile {
    width: 110px;
    height: 160px;
    aspect-ratio: auto;
  }
}

@media (min-width: 480px) and (orientation: portrait) {
  .local-tile {
    width: 220px;
  }
}

@media (min-width: 768px) and (orientation: landscape) {
  .local-tile {
    width: 280px;
  }
}

@media (min-width: 1280px) and (orientation: landscape) {
  .local-tile {
    width: 360px;
  }
}
</style>
