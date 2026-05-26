<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useConfirm } from 'primevue/useconfirm';
import { useI18n } from 'vue-i18n';
import usePlanningStore from '../../application/planning.store.js';

const route = useRoute();
const router = useRouter();
const confirm = useConfirm();
const { t } = useI18n();
const planningStore = usePlanningStore();

const tourId = computed(() => Number(route.params.tourId));
const tour = computed(() => planningStore.getTourById(tourId.value));
const destinations = computed(() => planningStore.getDestinationsByTourId(tourId.value));
const totalDays = computed(() => planningStore.getTotalDaysByTourId(tourId.value));
const formattedPrice = computed(() => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
}).format(planningStore.getTotalPriceByTourId(tourId.value)));

onMounted(async () => {
    await planningStore.fetchPlanningData();
    if (!planningStore.getTourById(tourId.value)) router.push('/not-found');
});

/**
 * Formats date values for the table.
 * @param {string} value - ISO date.
 * @returns {string} Formatted date.
 */
function formatDate(value) {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

/**
 * Formats money values.
 * @param {number} value - Price value.
 * @returns {string} USD amount.
 */
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

/**
 * Asks confirmation and deletes a destination.
 * @param {Object} destination - Destination row.
 * @returns {void}
 */
function confirmDelete(destination) {
    confirm.require({
        message: t('edit-tour.confirm-message', { destination: destination.destinationName }),
        header: t('edit-tour.confirm-title'),
        icon: 'pi pi-exclamation-triangle',
        accept: () => planningStore.deleteTourDestination(destination.id)
    });
}
</script>

<template>
  <section v-if="tour" class="page" aria-labelledby="edit-tour-title">
    <h1 id="edit-tour-title" class="page-title">{{ t('edit-tour.title') }}</h1>
    <h2 class="tour-subtitle">{{ tour.name }}</h2>

    <section class="tour-header" aria-label="Tour information">
      <img :src="tour.urlToImage" :alt="tour.name">
      <div>
        <pv-tag :value="tour.regionName" />
        <p>{{ tour.description }}</p>
        <p><strong>{{ totalDays }}</strong> days · <strong>{{ formattedPrice }}</strong></p>
      </div>
    </section>

    <div class="table-header">
      <h3>{{ t('edit-tour.destination') }}</h3>
      <pv-button
        :label="t('edit-tour.new-destination')"
        icon="pi pi-plus"
        @click="router.push(`/planning/tours/${tourId}/destinations/new`)" />
    </div>

    <pv-data-table :value="destinations" data-key="id" responsive-layout="scroll" aria-label="Tour destinations">
      <pv-column field="destinationName" :header="t('edit-tour.destination')" />
      <pv-column field="days" :header="t('edit-tour.days')" />
      <pv-column :header="t('edit-tour.price')">
        <template #body="slotProps">{{ formatCurrency(slotProps.data.price) }}</template>
      </pv-column>
      <pv-column :header="t('edit-tour.registered-at')">
        <template #body="slotProps">{{ formatDate(slotProps.data.registeredAt) }}</template>
      </pv-column>
      <pv-column>
        <template #body="slotProps">
          <pv-button
            :label="t('edit-tour.delete')"
            icon="pi pi-trash"
            severity="danger"
            outlined
            @click="confirmDelete(slotProps.data)" />
        </template>
      </pv-column>
    </pv-data-table>
  </section>
</template>

<style scoped>
.tour-subtitle {
  margin: 0 0 1rem;
  color: #0062f8;
  font-size: 1.25rem;
}

.tour-header {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.5rem;
  align-items: center;
}

.tour-header img {
  width: 100%;
  height: 145px;
  border-radius: 8px;
  object-fit: cover;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
}

@media (max-width: 720px) {
  .tour-header {
    grid-template-columns: 1fr;
  }
}
</style>
