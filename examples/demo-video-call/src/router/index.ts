import { createRouter, createWebHashHistory } from 'vue-router';
import { ROUTE_NAMES } from '@/constants';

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
      component: (): Promise<typeof import('../views/Main.vue')> => import('../views/Main.vue'),
    },
    {
      path: '/call',
      name: ROUTE_NAMES.CALL,
      component: (): Promise<typeof import('../views/Call.vue')> => import('../views/Call.vue'),
    },
  ],
});

export default router;
