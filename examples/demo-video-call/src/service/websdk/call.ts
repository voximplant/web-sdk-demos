import {
  CallEvent,
  CallState,
  callToken,
  type Call,
  type CallFailed,
  type CallManager,
} from '@voximplant/websdk/modules/call-manager';
import { StreamType, type Stream } from '@voximplant/websdk/modules/stream';
import { core } from './sdk';
import { streamService } from './stream';

export interface CallScreenState {
  remoteName: string;
  muted: boolean;
  connecting: boolean;
  remoteVideoStreamId: string | null;
  remoteAudioStreamId: string | null;
}

class CallService {
  async start(destination: string, receiveVideo: boolean): Promise<string> {
    const createdCall = this.getCallManager().createCall(destination, { receiveVideo });

    await streamService.attach(createdCall, receiveVideo);
    await createdCall.start();

    return createdCall.id;
  }

  hangup(callId: string): void {
    this.getCall(callId)?.hangup();
  }

  toggleMute(callId: string): void {
    this.getCall(callId)?.toggleMicrophone();
  }

  getDuration(callId: string): number | null {
    const call = this.getCall(callId);
    return call ? call.duration : null;
  }

  subscribe(callId: string, listener: (state: CallScreenState) => void): () => void {
    const call = this.getCall(callId);
    if (!call) return () => undefined;

    const emit = (): void => {
      listener(this.toScreenState(call));
    };

    const unwatchRemote = call.remoteStreams.watch(emit);
    const unwatchMute = call.isMicrophoneMuted.watch(emit);
    const unwatchName = call.remoteDisplayName.watch(emit);
    const unwatchState = call.state.watch(emit);
    emit();

    return () => {
      unwatchRemote();
      unwatchMute();
      unwatchName();
      unwatchState();
    };
  }

  onFailed(
    callId: string,
    listener: (payload: { code: number; reason: string }) => void,
  ): () => void {
    const call = this.getCall(callId);
    if (!call) return () => undefined;

    const onFailed = (event: CallFailed): void => {
      listener({ code: event.payload.code, reason: event.payload.reason });
    };

    call.addEventListener(CallEvent.Failed, onFailed);

    return () => {
      call.removeEventListener(CallEvent.Failed, onFailed);
    };
  }

  onDisconnected(callId: string, listener: () => void): () => void {
    const call = this.getCall(callId);
    if (!call) return () => undefined;

    const onDisconnected = (): void => {
      listener();
    };

    call.addEventListener(CallEvent.Disconnected, onDisconnected);

    return () => {
      call.removeEventListener(CallEvent.Disconnected, onDisconnected);
    };
  }

  findStream(callId: string, streamId: string): Stream | null {
    const call = this.getCall(callId);
    if (!call) return null;

    return Array.from(call.remoteStreams.value).find((stream) => stream.id === streamId) ?? null;
  }

  private toScreenState(call: Call): CallScreenState {
    const remoteStreams = Array.from(call.remoteStreams.value);
    const state = call.state.value;

    return {
      remoteName: call.remoteDisplayName.value || call.destination,
      muted: call.isMicrophoneMuted.value,
      connecting: state === CallState.Created || state === CallState.Connecting,
      remoteVideoStreamId:
        remoteStreams.find((stream) => stream.type === StreamType.Video)?.id ?? null,
      remoteAudioStreamId:
        remoteStreams.find((stream) => stream.type === StreamType.Audio)?.id ?? null,
    };
  }

  private getCall(callId: string): Call | undefined {
    return this.getCallManager().getCalls().get(callId);
  }

  private getCallManager(): CallManager {
    const callManager = core.getModule(callToken);

    if (!callManager) {
      throw new Error('Call module is not registered');
    }

    return callManager;
  }
}

export const callService = new CallService();
