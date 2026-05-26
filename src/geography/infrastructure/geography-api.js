/**
 * Geography API gateway.
 *
 * @summary Provides request methods for RESTCountries region data.
 * @author Student Developer
 *
 */
import { BaseApi } from '../../shared/infrastructure/base-api.js';

const apiUrl = import.meta.env.VITE_REST_COUNTRIES_API_URL;
const countriesByRegionEndpointPath = import.meta.env.VITE_COUNTRIES_BY_REGION_ENDPOINT_PATH;

export class GeographyApi extends BaseApi {
    /** Creates the geography API client. */
    constructor() {
        super(apiUrl);
    }

    /**
     * @param {string} region - Region name.
     * @returns {Promise<import('axios').AxiosResponse>} Countries by region response.
     */
    getCountriesByRegion(region) {
        return this.http.get(`${countriesByRegionEndpointPath}/${region}?fields=name,region,subregion`);
    }
}
