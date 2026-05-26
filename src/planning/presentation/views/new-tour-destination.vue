<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import { useI18n } from 'vue-i18n';
import usePlanningStore from '../../application/planning.store.js';
import useGeographyStore from '../../../geography/application/geography.store.js';

const route = useRoute();
const router = useRouter();
const toast = useToast();
const { t } = useI18n();
const planningStore = usePlanningStore();
const geographyStore = useGeographyStore();

const tourId = computed(() => Number(route.params.tourId));
const tour = computed(() => planningStore.getTourById(tourId.value));
const selectedCountry = ref(null);
const days = ref(1);
const price = ref(0);
const countryOptions = computed(() => geographyStore.countries.map(country => ({
    label: country.name,
    value: country.name
})));

onMounted(async () => {
    await planningStore.fetchPlanningData();
    if (!tour.value) {
        router.push('/not-found');
        return;
    }
    await geographyStore.fetchCountriesByRegion(tour.value.regionName);
});

/**
 * Returns to the edit tour route.
 * @returns {void}
 */
function goBack() {
    router.push(`/planning/tours/${tourId.value}/edit`);
}

/**
 * Creates the tour destination when form data is valid.
 * @returns {Promise<void>} Create task.
 */
async function createDestination() {
    if (!selectedCountry.value || days.value < 1 || days.value > 10 || price.value <= 0) {
        toast.add({ severity: 'warn', summary: t('new-destination.required'), life: 3000 });
        return;
    }

    const created = await planningStore.addTourDestination({
        tourId: tourId.value,
        destinationName: selectedCountry.value,
        days: days.value,
        price: price.value
    });

    if (!created) {
        toast.add({ severity: 'warn', summary: t('new-destination.duplicated'), life: 3000 });
        return;
    }

    goBack();
}
</script>

<template>
  <section v-if="tour" class="page" aria-labelledby="new-destination-title">
    <h1 id="new-destination-title" class="page-title">
      {{ t('new-destination.title', { tour: tour.name }) }}
    </h1>

    <form class="destination-form" aria-label="New tour destination form" @submit.prevent="createDestination">
      <label for="country">{{ t('new-destination.country') }}</label>
      <pv-select
        id="country"
        v-model="selectedCountry"
        :options="countryOptions"
        option-label="label"
        option-value="value"
        filter
        class="w-full"
        aria-label="Country" />

      <label for="days">{{ t('new-destination.days') }}</label>
      <pv-input-number id="days" v-model="days" :min="1" :max="10" show-buttons class="w-full" />

      <label for="price">{{ t('new-destination.price') }}</label>
      <pv-input-number
        id="price"
        v-model="price"
        mode="currency"
        currency="USD"
        locale="en-US"
        :min="0"
        :min-fraction-digits="2"
        :max-fraction-digits="2"
        class="w-full" />

      <div class="form-actions">
        <pv-button type="button" :label="t('new-destination.cancel')" severity="secondary" outlined @click="goBack" />
        <pv-button type="submit" :label="t('new-destination.create')" icon="pi pi-check" />
      </div>
    </form>
  </section>
</template>

<style scoped>
.destination-form {
  display: grid;
  max-width: 560px;
  gap: 0.7rem;
}

.destination-form label {
  color: #0062ff;
  font-weight: 700;
}
</style>
