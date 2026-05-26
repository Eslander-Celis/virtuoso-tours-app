/**
 * Planning presentation routes.
 *
 * @summary Exposes child routes for tours and tour destinations.
 * @author Student Developer
 */
const tourList = () => import('./views/tour-list.vue');
const editTour = () => import('./views/edit-tour.vue');
const newTourDestination = () => import('./views/new-tour-destination.vue');

const planningRoutes = [
    { path: 'tours', name: 'planning-tours', component: tourList, meta: { title: 'Tours' } },
    { path: 'tours/:tourId/edit', name: 'planning-tour-edit', component: editTour, meta: { title: 'Edit Tour' } },
    { path: 'tours/:tourId/destinations/new', name: 'planning-tour-destination-new', component: newTourDestination, meta: { title: 'New Tour Destination' } }
];

export default planningRoutes;
