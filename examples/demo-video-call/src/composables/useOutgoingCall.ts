import { ROUTE_NAMES } from '@/constants';
import { callService, streamService } from '@/service/websdk';
import { callDestination, currentCallId } from '@/store/call';
import { useNotification } from '@voximplant/spaceui';
import { computed, ref, type ComputedRef, type Ref } from 'vue';
import { useRouter } from 'vue-router';

interface UseOutgoingCall {
  callDestination: Ref<string>;
  canCall: ComputedRef<boolean>;
  calling: Ref<boolean>;
  startCall: (receiveVideo: boolean) => Promise<void>;
}

export const useOutgoingCall = (): UseOutgoingCall => {
  const router = useRouter();
  const { notify } = useNotification();
  const calling = ref(false);

  const canCall = computed((): boolean => Boolean(callDestination.value));

  const startCall = async (receiveVideo: boolean): Promise<void> => {
    if (!canCall.value || calling.value) return;

    calling.value = true;

    try {
      currentCallId.value = await callService.start(callDestination.value, receiveVideo);
      await router.push({ name: ROUTE_NAMES.CALL });
    } catch (error) {
      if (!currentCallId.value) streamService.clear();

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
