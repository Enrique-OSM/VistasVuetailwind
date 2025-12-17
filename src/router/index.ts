import { createRouter, createWebHistory } from 'vue-router';
import HelloWorld from '../components/HelloWorld.vue';
import HexagonGrid from '../HexagonGrid.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HelloWorld, // Componente para la vista principal
  },
  {
    path: '/hexagon',
    name: 'HexagonGrid',
    component: HexagonGrid, // Componente para la vista de HexagonGrid
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;