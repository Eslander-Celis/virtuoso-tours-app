/** Planning store.
 *
 *
 * @summary Handles tours and destinations state.
 * @author Student
 *
 *
 */
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { PlanningApi } from '../infrastructure/planning-api.js';
import { TourAssembler } from '../infrastructure/tour.assembler.js';
import { TourDestinationAssembler } from '../infrastructure/tour-destination.assembler.js';

const planningApi = new PlanningApi();

const usePlanningStore = defineStore('planning', () => {
    const tours = ref([]);
    const tourDestinations = ref([]);
    const errors = ref([]);
    const loaded = ref(false);

    const toursWithDestinations = computed(() => tours.value.map(tour => ({
        tour,
        destinations: getDestinationsByTourId(tour.id)
    })));

    /** @returns {Promise<void>} Loads tours and destinations. */
    async function fetchPlanningData() {
        try {
            const [toursResponse, destinationsResponse] = await Promise.all([
                planningApi.getTours(),
                planningApi.getTourDestinations()
            ]);
            tours.value = TourAssembler.toEntitiesFromResponse(toursResponse);
            tourDestinations.value = TourDestinationAssembler.toEntitiesFromResponse(destinationsResponse);
            loaded.value = true;
        } catch (error) {
            errors.value.push(error);
        }
    }

    /** @param {number|string} id @returns {Object|undefined} */
    function getTourById(id) {
        return tours.value.find(tour => tour.id === Number(id));
    }

    /** @param {number|string} tourId @returns {Array} */
    function getDestinationsByTourId(tourId) {
        return tourDestinations.value.filter(destination => destination.tourId === Number(tourId));
    }

    /** @param {number|string} tourId @returns {number} */
    function getTotalDaysByTourId(tourId) {
        return getDestinationsByTourId(tourId).reduce((total, destination) => total + destination.days, 0);
    }

    /** @param {number|string} tourId @returns {number} */
    function getTotalPriceByTourId(tourId) {
        return getDestinationsByTourId(tourId).reduce((total, destination) => total + destination.price, 0);
    }

    /** @param {number|string} tourId @param {string} destinationName @returns {boolean} */
    function hasDestination(tourId, destinationName) {
        return getDestinationsByTourId(tourId)
            .some(destination => destination.destinationName.toLowerCase() === destinationName.toLowerCase());
    }

    /** @param {Object} payload @returns {Promise<boolean>} */
    async function addTourDestination(payload) {
        if (hasDestination(payload.tourId, payload.destinationName)) return false;
        try {
            const response = await planningApi.createTourDestination({
                ...payload,
                registeredAt: new Date().toISOString()
            });
            tourDestinations.value.push(TourDestinationAssembler.toEntityFromResource(response.data));
            return true;
        } catch (error) {
            errors.value.push(error);
            return false;
        }
    }

    /** @param {number|string} id @returns {Promise<void>} */
    async function deleteTourDestination(id) {
        try {
            await planningApi.deleteTourDestination(id);
            tourDestinations.value = tourDestinations.value.filter(destination => destination.id !== Number(id));
        } catch (error) {
            errors.value.push(error);
        }
    }

    return {
        tours,
        tourDestinations,
        errors,
        loaded,
        toursWithDestinations,
        fetchPlanningData,
        getTourById,
        getDestinationsByTourId,
        getTotalDaysByTourId,
        getTotalPriceByTourId,
        hasDestination,
        addTourDestination,
        deleteTourDestination
    };
});

export default usePlanningStore;
