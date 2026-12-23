import { STORAGE_KEYS } from '@/constants';
import { persistRef } from '@/utils/persistRef';
import { ref } from 'vue';

export const callDestination = persistRef(STORAGE_KEYS.CALL_DESTINATION, '');
export const currentCallId = ref<string | null>(null);
