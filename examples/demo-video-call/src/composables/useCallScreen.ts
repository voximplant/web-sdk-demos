import { ROUTE_NAMES } from '@/constants';
import { callService, streamService } from '@/service/websdk';
import { callDestination, currentCallId } from '@/store/call';
import { username } from '@/store/user';
import type { Stream } from '@voximplant/websdk/modules/stream';
import { onUnmounted, ref, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCallDuration } from './useCallDuration';

interface UseCallScreen {
  remoteName: Ref<string>;
  localName: string;
  connecting: Ref<boolean>;
  failed: Ref<boolean>;
  failDescription: Ref<string>;
  duration: Ref<string>;
  muted: Ref<boolean>;
  sendingVideo: Ref<boolean>;
  remoteVideoStreamId: Ref<string | null>;
  remoteAudioStreamId: Ref<string | null>;
  localVideoStreamId: Ref<string | null>;
  resolveRemoteStream: (streamId: string) => Stream | null;
  resolveLocalStream: (streamId: string) => Stream | null;
  toggleMute: () => void;
  toggleVideo: () => void;
  hangup: () => void;
  exitToMain: () => Promise<void>;
}

export const useCallScreen = (): UseCallScreen => {
  const router = useRouter();
  const remoteName = ref(callDestination.value);
  const localName = username.value.split('@')[0] ?? '';
  const connecting = ref(true);
  const failed = ref(false);
  const failDescription = ref('');
  const finished = ref(false);
  const muted = ref(false);
  const sendingVideo = ref(false);
  const remoteVideoStreamId = ref<string | null>(null);
  const remoteAudioStreamId = ref<string | null>(null);
  const localVideoStreamId = ref<string | null>(null);

  const callId = currentCallId.value;
  const duration = useCallDuration(callId);
  const unsubscribers: Array<() => void> = [];

  const stopWatching = (): void => {
    unsubscribers.forEach((unsubscribe) => unsubscribe());
    unsubscribers.length = 0;
  };

  const leave = (): void => {
    currentCallId.value = null;
  };

  const exitToMain = async (): Promise<void> => {
    await router.replace({ name: ROUTE_NAMES.MAIN });
  };

  const resolveRemoteStream = (streamId: string): Stream | null => {
    if (!callId) return null;
    return callService.findStream(callId, streamId);
  };

  const resolveLocalStream = (streamId: string): Stream | null => {
    const localStream = streamService.getLocalVideoStream();
    if (localStream?.id === streamId) return localStream;
    return null;
  };

  if (callId) {
    unsubscribers.push(
      callService.subscribe(callId, (state) => {
        if (finished.value) return;

        remoteName.value = state.remoteName;
        muted.value = state.muted;
        connecting.value = state.connecting;
        remoteVideoStreamId.value = state.remoteVideoStreamId;
        remoteAudioStreamId.value = state.remoteAudioStreamId;
      }),
    );
    unsubscribers.push(
      callService.onFailed(callId, ({ code, reason }) => {
        finished.value = true;
        failed.value = true;
        failDescription.value = reason ? `${reason} (Code: ${code})` : `Code: ${code}`;
        remoteVideoStreamId.value = null;
        remoteAudioStreamId.value = null;
        localVideoStreamId.value = null;
        streamService.clear();
      }),
    );
    unsubscribers.push(
      callService.onDisconnected(callId, () => {
        finished.value = true;
        exitToMain();
      }),
    );
  }

  unsubscribers.push(
    streamService.watchLocalVideo((streamId) => {
      if (finished.value) return;
      localVideoStreamId.value = streamId;
    }),
  );
  unsubscribers.push(
    streamService.watchSendingVideo((sending) => {
      if (finished.value) return;
      sendingVideo.value = sending;
    }),
  );

  const toggleMute = (): void => {
    if (!callId || finished.value) return;
    callService.toggleMute(callId);
  };

  const toggleVideo = (): void => {
    if (finished.value) return;
    streamService.toggleSendingVideo();
  };

  const hangup = (): void => {
    if (!callId || finished.value) return;
    callService.hangup(callId);
  };

  onUnmounted((): void => {
    stopWatching();

    if (callId && !finished.value) callService.hangup(callId);
    streamService.clear();
    leave();
  });

  return {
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
  };
};
