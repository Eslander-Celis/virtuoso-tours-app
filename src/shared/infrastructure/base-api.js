/**
 * Shared Axios client factory.
 *
 * @summary Builds HTTP clients from environment variables.
 * @author Student Developer
 *
 *
 */
import axios from 'axios';

/**
 * Base API class used by infrastructure services.
 */
export class BaseApi {
    #http;

    /**
     * @param {string} baseURL - API base URL.
     */
    constructor(baseURL) {
        this.#http = axios.create({
            baseURL,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    /**
     * @returns {import('axios').AxiosInstance} Configured Axios client.
     */
    get http() {
        return this.#http;
    }
}
