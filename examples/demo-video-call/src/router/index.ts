import { ROUTE_NAMES } from '@/constants';
import { coreService } from '@/service/websdk';
import { currentCallId } from '@/store/call';
import { createRouter, createWebHashHistory } from 'vue-router';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: ROUTE_NAMES.SIGNIN } },
    {
      path: '/signin',
      name: ROUTE_NAMES.SIGNIN,
      component: (): Promise<typeof import('../views/SignIn.vue')> => import('../views/SignIn.vue'),
    },
    {
      path: '/main',
      name: ROUTE_NAMES.MAIN,
      meta: { requiresAuth: true },
      component: (): Promise<typeof import('../views/Main.vue')> => import('../views/Main.vue'),
    },
    {
      path: '/call',
      name: ROUTE_NAMES.CALL,
      meta: { requiresAuth: true },
      component: (): Promise<typeof import('../views/Call.vue')> => import('../views/Call.vue'),
    },
  ],
});

router.beforeEach((to) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth === true);

  if (requiresAuth && !coreService.isAuthenticated.value) {
    return { name: ROUTE_NAMES.SIGNIN };
  }

  if (to.name === ROUTE_NAMES.CALL && !currentCallId.value) {
    return { name: ROUTE_NAMES.MAIN };
  }

  return true;
});

export default router;
