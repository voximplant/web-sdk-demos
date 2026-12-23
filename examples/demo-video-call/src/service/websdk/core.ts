import { ClientState, type ConnectionNode, type UnwatchFunction } from '@voximplant/websdk';
import { ref, type Ref } from 'vue';
import { core } from './sdk';

class CoreService {
  readonly isAuthenticated: Ref<boolean> = ref(false);

  constructor() {
    this.subscribe((state): void => {
      this.isAuthenticated.value = state === ClientState.LoggedIn;
    });
  }

  connect(node: ConnectionNode): Promise<void> {
    return core.client.connect({ node });
  }

  async login(username: string, password: string): Promise<void> {
    await core.client.login({ username, password });
  }

  async disconnect(): Promise<void> {
    await core.client.disconnect();
  }

  private subscribe(listener: (state: ClientState) => void): UnwatchFunction {
    return core.client.state.watch(listener);
  }
}

export const coreService = new CoreService();
