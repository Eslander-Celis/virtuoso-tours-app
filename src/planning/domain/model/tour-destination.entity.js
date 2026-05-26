/**
 * Tour destination domain entity.
 *
 * @summary Represents a country destination assigned to a tour.
 * @author Student Developer
 *
 *
 */
export class TourDestination {
    /**
     * @param {Object} values - Tour destination values.
     *
     */
    constructor({ id = 0, tourId = 0, destinationName = '', days = 1, price = 0, registeredAt = '' } = {}) {
        this.id = Number(id);
        this.tourId = Number(tourId);
        this.destinationName = destinationName;
        this.days = Number(days);
        this.price = Number(price);
        this.registeredAt = registeredAt;
    }
}
