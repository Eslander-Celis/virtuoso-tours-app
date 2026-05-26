/**
 * Tour domain entity.
 *
 * @summary Represents one Virtuoso tour.
 * @author Student Developer
 *
 */
export class Tour {
    /**
     * @param {Object} values - Tour values.
     *
     */
    constructor({ id = 0, name = '', description = '', regionName = '', urlToImage = '', urlToTour = '' } = {}) {
        this.id = Number(id);
        this.name = name;
        this.description = description;
        this.regionName = regionName;
        this.urlToImage = urlToImage;
        this.urlToTour = urlToTour;
    }
}
