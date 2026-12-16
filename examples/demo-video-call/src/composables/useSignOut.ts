import { useRouter } from 'vue-router';
import { ROUTE_NAMES } from '@/constants';
import { coreService } from '@/service/websdk';

interface UseSignOut {
  signOut: () => Promise<void>;
}

export const useSignOut = (): UseSignOut => {
  const router = useRouter();

  const signOut = async (): Promise<void> => {
    await coreService.disconnect();
    await router.replace({ name: ROUTE_NAMES.SIGNIN });
  };

  return { signOut };
};
