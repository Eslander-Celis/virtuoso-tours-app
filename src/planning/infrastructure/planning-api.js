/**
 * Planning API gateway.
 *
 * @summary Provides request methods for tours and tour destinations.
 * @author Student Developer
 *
 *
 */
import { BaseApi } from '../../shared/infrastructure/base-api.js';
import { BaseEndpoint } from '../../shared/infrastructure/base-endpoint.js';

const apiUrl = import.meta.env.VITE_VIRTUOSO_API_URL;
const toursEndpointPath = import.meta.env.VITE_TOURS_ENDPOINT_PATH;
const tourDestinationsEndpointPath = import.meta.env.VITE_TOUR_DESTINATIONS_ENDPOINT_PATH;

export class PlanningApi extends BaseApi {
    #toursEndpoint;
    #tourDestinationsEndpoint;

    /** Creates planning endpoints. */
    constructor() {
        super(apiUrl);
        this.#toursEndpoint = new BaseEndpoint(this, toursEndpointPath);
        this.#tourDestinationsEndpoint = new BaseEndpoint(this, tourDestinationsEndpointPath);
    }

    /** @returns {Promise<import('axios').AxiosResponse>} Tours response. */
    getTours() {
        return this.#toursEndpoint.getAll();
    }

    /**
     * @param {number|string} id - Tour id.
     * @returns {Promise<import('axios').AxiosResponse>} Tour response.
     */
    getTourById(id) {
        return this.#toursEndpoint.getById(id);
    }

    /** @returns {Promise<import('axios').AxiosResponse>} Tour destinations response. */
    getTourDestinations() {
        return this.#tourDestinationsEndpoint.getAll();
    }

    /**
     * @param {Object} resource - Tour destination payload.
     * @returns {Promise<import('axios').AxiosResponse>} Created destination response.
     */
    createTourDestination(resource) {
        return this.#tourDestinationsEndpoint.create(resource);
    }

    /**
     * @param {number|string} id - Destination id.
     * @returns {Promise<import('axios').AxiosResponse>} Delete response.
     */
    deleteTourDestination(id) {
        return this.#tourDestinationsEndpoint.delete(id);
    }
}
