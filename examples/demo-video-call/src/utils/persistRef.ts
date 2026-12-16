import { ref, watch, type Ref } from 'vue';

const STORAGE_PREFIX = 'WebSDK_VideoCallDemo';

export const persistRef = <T>(key: string, defaultValue: T): Ref<T> => {
  const fullKey = `${STORAGE_PREFIX}_${key}`;
  const storedValue = localStorage.getItem(fullKey);
  const newRef = ref<T>(storedValue ? JSON.parse(storedValue) : defaultValue);

  watch(
    () => newRef.value,
    (value): void => {
      localStorage.setItem(fullKey, JSON.stringify(value));
    },
  );

  return newRef as Ref<T>;
};
