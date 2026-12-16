import { callToken, type CallManager } from '@voximplant/websdk/modules/call-manager';
import { core } from './sdk';

class CallService {
  async start(destination: string): Promise<string> {
    const createdCall = this.getCallManager().createCall(destination, { receiveVideo: true });

    await createdCall.start();

    return createdCall.id;
  }

  hangup(callId: string): void {
    this.getCallManager().getCalls().get(callId)?.hangup();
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
