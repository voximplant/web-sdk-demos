import { useNotification } from '@voximplant/spaceui';
import { computed, ref, type ComputedRef, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import { ROUTE_NAMES } from '@/constants';
import { callService } from '@/service/websdk';
import { callDestination, currentCallId } from '@/store/call';

interface UseOutgoingCall {
  callDestination: Ref<string>;
  canCall: ComputedRef<boolean>;
  calling: Ref<boolean>;
  startCall: () => Promise<void>;
}

export const useOutgoingCall = (): UseOutgoingCall => {
  const router = useRouter();
  const { notify } = useNotification();
  const calling = ref(false);

  const canCall = computed((): boolean => Boolean(callDestination.value));

  const startCall = async (): Promise<void> => {
    if (!canCall.value) return;

    calling.value = true;

    try {
      currentCallId.value = await callService.start(callDestination.value);
      await router.push({ name: ROUTE_NAMES.CALL });
    } catch (error) {
      notify({
        title: 'Call failed',
        text: error instanceof Error ? error.message : 'Call failed',
        type: 'error',
      });
    } finally {
      calling.value = false;
    }
  };

  return { callDestination, canCall, calling, startCall };
};
