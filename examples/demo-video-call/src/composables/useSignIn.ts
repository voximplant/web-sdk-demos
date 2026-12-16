import { ROUTE_NAMES } from '@/constants';
import { coreService } from '@/service/websdk';
import { node, username } from '@/store/user';
import { useNotification, type DropdownOptionProps } from '@voximplant/spaceui';
import { ConnectionNode } from '@voximplant/websdk';
import { computed, ref, type ComputedRef, type Ref } from 'vue';
import { useRouter } from 'vue-router';

interface UseSignIn {
  username: Ref<string>;
  password: Ref<string>;
  selectedNode: ComputedRef<DropdownOptionProps<ConnectionNode> | undefined>;
  nodeOptions: DropdownOptionProps<ConnectionNode>[];
  canSubmit: ComputedRef<boolean>;
  signingIn: Ref<boolean>;
  submit: () => Promise<void>;
}

const NODE_OPTIONS = Object.values(ConnectionNode).map(
  (connectionNode): DropdownOptionProps<ConnectionNode> => ({
    label: connectionNode,
    value: connectionNode,
  }),
);

export const useSignIn = (): UseSignIn => {
  const router = useRouter();
  const { notify } = useNotification();

  const password = ref('');
  const signingIn = ref(false);

  const selectedNode = computed({
    get: (): DropdownOptionProps<ConnectionNode> | undefined => {
      if (!node.value) return undefined;

      return { label: node.value, value: node.value };
    },
    set: (option: DropdownOptionProps<ConnectionNode> | undefined): void => {
      node.value = option?.value ?? '';
    },
  });

  const canSubmit = computed((): boolean =>
    Boolean(username.value && password.value && node.value),
  );

  const submit = async (): Promise<void> => {
    if (!canSubmit.value || !node.value) return;

    signingIn.value = true;

    try {
      await coreService.connect(node.value);
      await coreService.login(username.value, password.value);
      await router.push({ name: ROUTE_NAMES.MAIN });
    } catch (error) {
      notify({
        title: 'Login failed',
        text: error instanceof Error ? error.message : 'Login failed',
        type: 'error',
      });
      await coreService.disconnect();
    } finally {
      signingIn.value = false;
    }
  };

  return {
    username,
    password,
    selectedNode,
    nodeOptions: NODE_OPTIONS,
    canSubmit,
    signingIn,
    submit,
  };
};
