/**
 * Main router for the Virtuoso frontend.
 *
 * @summary Configures semantic routes and planning child routes.
 * @author Student Developer
 *
 */
import { createRouter, createWebHistory } from 'vue-router';
import Home from './shared/presentation/views/home.vue';
import planningRoutes from './planning/presentation/planning-routes.js';

const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue');

const routes = [
    { path: '/home', name: 'home', component: Home, meta: { title: 'Home' } },
    { path: '/planning', name: 'planning', children: planningRoutes },
    { path: '/', redirect: '/home' },
    { path: '/:pathMatch(.*)*', name: 'page-not-found', component: pageNotFound, meta: { title: 'Page Not Found' } }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

router.beforeEach((to, from, next) => {
    const baseTitle = 'Virtuoso';
    document.title = `${baseTitle} - ${to.meta.title ?? 'Travel'}`;
    next();

});

export default router;
