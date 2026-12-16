import type { ConnectionNode } from '@voximplant/websdk';
import { STORAGE_KEYS } from '@/constants';
import { persistRef } from '@/utils/persistRef';

export const username = persistRef(STORAGE_KEYS.USERNAME, '');
export const node = persistRef<ConnectionNode | ''>(STORAGE_KEYS.NODE, '');
