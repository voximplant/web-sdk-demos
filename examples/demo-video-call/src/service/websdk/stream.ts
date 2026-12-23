import type { Call } from '@voximplant/websdk/modules/call-manager';
import {
  StreamHelper,
  streamToken,
  type DeviceTrackerHelper,
  type LocalStream,
  type RendererManager,
  type Stream,
  type StreamModule,
  StreamType,
} from '@voximplant/websdk/modules/stream';
import { core } from './sdk';

class StreamService {
  private readonly deviceTracker: DeviceTrackerHelper;
  private readonly rendererManager: RendererManager;

  constructor() {
    const streamModule = this.getStreamModule();
    this.deviceTracker = streamModule.createHelper(StreamHelper.DeviceTracker);
    this.rendererManager = streamModule.rendererManager;
    this.deviceTracker.enableTracker();
  }

  async attach(call: Call, sendVideo: boolean): Promise<void> {
    this.deviceTracker.shouldSendVideo.value = sendVideo;
    await this.deviceTracker.attachCall(call);
  }

  getLocalVideoStream(): LocalStream<StreamType.Video> | null {
    return this.deviceTracker.videoStream.value;
  }

  watchLocalVideo(listener: (streamId: string | null) => void): () => void {
    listener(this.deviceTracker.videoStream.value?.id ?? null);

    return this.deviceTracker.videoStream.watch((stream) => {
      listener(stream?.id ?? null);
    });
  }

  watchSendingVideo(listener: (sending: boolean) => void): () => void {
    listener(this.deviceTracker.shouldSendVideo.value);

    return this.deviceTracker.shouldSendVideo.watch((sending) => {
      listener(sending);
    });
  }

  toggleSendingVideo(): Promise<void> {
    return this.deviceTracker.toggleSendingVideo();
  }

  renderVideo(stream: Stream, container: HTMLElement, mirror: boolean): void {
    this.clearRenderer(stream.id);

    const renderer = this.rendererManager.createVideoRenderer(stream);
    const element = renderer.getElement();
    element.muted = true;
    element.style.width = '100%';
    element.style.height = '100%';
    element.style.objectFit = 'cover';

    if (mirror) renderer.mirror();

    container.replaceChildren(element);
  }

  renderAudio(stream: Stream, container: HTMLElement): void {
    this.clearRenderer(stream.id);

    const renderer = this.rendererManager.createAudioRenderer(stream);
    container.replaceChildren(renderer.getElement());
  }

  clearRenderer(streamId: string): void {
    this.rendererManager.removeByStreamId(streamId);
  }

  clear(): Promise<void> {
    return this.deviceTracker.clear();
  }

  private getStreamModule(): StreamModule {
    const streamModule = core.getModule(streamToken);

    if (!streamModule) {
      throw new Error('Stream module is not registered');
    }

    return streamModule;
  }
}

export const streamService = new StreamService();
