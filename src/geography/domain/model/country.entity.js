/**
 * Country domain entity.
 *
 * @summary Represents country data obtained from RESTCountries.
 * @author Student Developer
 *
 *
 *
 */
export class Country {
    /**
     * @param {Object} values - Country values.
     */
    constructor({ name = '', region = '', subregion = '' } = {}) {
        this.name = name;
        this.region = region;
        this.subregion = subregion;
    }
}
