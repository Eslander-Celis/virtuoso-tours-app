/**
 * Tour assembler.
 *
 * @summary Converts tour resources into domain entities.
 * @author Student Developer
 *
 */
import { Tour } from '../domain/model/tour.entity.js';

export class TourAssembler {
    /**
     * @param {Object} resource - API resource.
     * @returns {Tour} Tour entity.
     */
    static toEntityFromResource(resource) {
        return new Tour(resource);
    }

    /**
     * @param {import('axios').AxiosResponse} response - API response.
     * @returns {Tour[]} Tour entities.
     */
    static toEntitiesFromResponse(response) {
        return response.data.map(resource => this.toEntityFromResource(resource));
    }
}
