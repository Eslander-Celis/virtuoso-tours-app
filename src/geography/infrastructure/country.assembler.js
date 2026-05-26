/**
 * Country assembler.
 *
 * @summary Converts RESTCountries resources into country entities.
 * @author Student Developer
 *
 */
import { Country } from '../domain/model/country.entity.js';

export class CountryAssembler {
    /**
     * @param {Object} resource - RESTCountries resource.
     * @returns {Country} Country entity.
     *
     */
    static toEntityFromResource(resource) {
        return new Country({
            name: resource.name?.common ?? '',
            region: resource.region ?? '',
            subregion: resource.subregion ?? ''
        });
    }

    /**
     * @param {import('axios').AxiosResponse} response - API response.
     * @returns {Country[]} Country entities.
     */
    static toEntitiesFromResponse(response) {
        return response.data.map(resource => this.toEntityFromResource(resource));
    }
}
