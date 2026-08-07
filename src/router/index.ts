import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  { path: "/", name: "home", component: () => import("@/views/HomeView.vue") },
  { path: "/produtos", name: "produtos", component: () => import("@/views/CatalogView.vue") },
  {
    path: "/produtos/:slug",
    name: "produto",
    component: () => import("@/views/ProductView.vue"),
  },
  { path: "/cotacao", name: "cotacao", component: () => import("@/views/QuoteView.vue") },
  {
    path: "/cotacao/enviada/:code",
    name: "cotacao-enviada",
    component: () => import("@/views/QuoteSentView.vue"),
  },
  { path: "/:pathMatch(.*)*", name: "nao-encontrado", component: () => import("@/views/NotFoundView.vue") },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
