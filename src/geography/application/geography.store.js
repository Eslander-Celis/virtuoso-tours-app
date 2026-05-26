/**
 * Geography bounded context store.
 *
 * @summary Loads countries for the selected tour region.
 * @author Student Developer
 *
 *
 */
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { GeographyApi } from '../infrastructure/geography-api.js';
import { CountryAssembler } from '../infrastructure/country.assembler.js';

const geographyApi = new GeographyApi();

const useGeographyStore = defineStore('geography', () => {
    const countries = ref([]);
    const errors = ref([]);

    /**
     * Loads countries from a region.
     * @param {string} region - Region name.
     * @returns {Promise<void>} Fetch task.
     */
    async function fetchCountriesByRegion(region) {
        try {
            const response = await geographyApi.getCountriesByRegion(region.toLowerCase());
            countries.value = CountryAssembler.toEntitiesFromResponse(response)
                .sort((first, second) => first.name.localeCompare(second.name));
        } catch (error) {
            errors.value.push(error);
            countries.value = [];
        }
    }

    return {
        countries,
        errors,
        fetchCountriesByRegion
    };
});

export default useGeographyStore;
