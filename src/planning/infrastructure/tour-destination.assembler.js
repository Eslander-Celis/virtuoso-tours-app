/**
 * Tour destination assembler.
 *
 * @summary Converts tour destination resources into domain entities.
 * @author Student Developer
 *
 */
import { TourDestination } from '../domain/model/tour-destination.entity.js';

export class TourDestinationAssembler {
    /**
     * @param {Object} resource - API resource.
     * @returns {TourDestination} Tour destination entity.
     */
    static toEntityFromResource(resource) {
        return new TourDestination(resource);
    }

    /**
     * @param {import('axios').AxiosResponse} response - API response.
     * @returns {TourDestination[]} Tour destination entities.
     */
    static toEntitiesFromResponse(response) {
        return response.data.map(resource => this.toEntityFromResource(resource));
    }
}
