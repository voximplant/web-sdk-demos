import { ref } from 'vue';
import { STORAGE_KEYS } from '@/constants';
import { persistRef } from '@/utils/persistRef';

export const callDestination = persistRef(STORAGE_KEYS.CALL_DESTINATION, '');
export const currentCallId = ref<string | null>(null);
