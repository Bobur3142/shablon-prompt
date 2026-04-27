import type { RouteRecordRaw } from 'vue-router';
import MainLayout from 'layouts/MainLayout.vue'
import IndexPage from 'pages/IndexPage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'HomePage', component: IndexPage },
      // { path: 'path', name: 'name', component: component name },
    ],
  },
/*  {
    path: '/:catchAll(.*)*',
    component: ErrorNotFound,
  },*/
]

export default routes;
