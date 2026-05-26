/**
 * Generic endpoint helper.
 *
 * @summary Wraps CRUD HTTP operations for resource endpoints.
 * @author Student Developer
 *
 *
 */
export class BaseEndpoint {
    /**
     * @param {import('./base-api.js').BaseApi} baseApi - Base API client.
     * @param {string} endpointPath - Endpoint path.
     */
    constructor(baseApi, endpointPath) {
        this.http = baseApi.http;
        this.endpointPath = endpointPath;
    }

    /** @returns {Promise<import('axios').AxiosResponse>} Response with all resources. */
    getAll() {
        return this.http.get(this.endpointPath);

    }

    /**
     * @param {number|string} id - Resource id.
     * @returns {Promise<import('axios').AxiosResponse>} Response with one resource.
     */
    getById(id) {

        return this.http.get(`${this.endpointPath}/${id}`);
    }

    /**
     * @param {Object} resource - Resource to create.
     * @returns {Promise<import('axios').AxiosResponse>} Created resource response.
     */
    create(resource) {
        return this.http.post(this.endpointPath, resource);
    }

    /**
     * @param {number|string} id - Resource id.
     * @param {Object} resource - Resource payload.
     * @returns {Promise<import('axios').AxiosResponse>} Updated resource response.
     */
    update(id, resource) {
        return this.http.put(`${this.endpointPath}/${id}`, resource);
    }

    /**
     * @param {number|string} id - Resource id.
     * @returns {Promise<import('axios').AxiosResponse>} Delete response.
     */
    delete(id) {
        return this.http.delete(`${this.endpointPath}/${id}`);
    }
}
