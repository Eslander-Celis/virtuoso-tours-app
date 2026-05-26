<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const props = defineProps({
    tour: { type: Object, required: true },
    destinations: { type: Array, required: true }
});

const router = useRouter();
const { t } = useI18n();

const totalDays = computed(() => props.destinations.reduce((total, destination) => total + destination.days, 0));
const totalPrice = computed(() => props.destinations.reduce((total, destination) => total + destination.price, 0));
const destinationNames = computed(() => props.destinations.map(destination => destination.destinationName).join(', '));
const formattedPrice = computed(() => new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
}).format(totalPrice.value));

/**
 * Navigates to the edit tour view.
 * @returns {void}
 */
function editTour() {
    router.push(`/planning/tours/${props.tour.id}/edit`);
}

/**
 * Opens the Virtuoso site tour URL.
 * @returns {void}
 */
function viewOnSite() {
    window.open(props.tour.urlToTour, '_blank', 'noopener');
}
</script>

<template>
  <pv-card class="tour-card" :aria-label="tour.name">
    <template #header>
      <img class="tour-image" :src="tour.urlToImage" :alt="tour.name">
    </template>

    <template #title>{{ tour.name }}</template>

    <template #subtitle>
      <div class="tour-metrics">
        <span>{{ t('tours.days', { count: totalDays }) }}</span>
        <span>{{ t('tours.price', { amount: formattedPrice }) }}</span>
      </div>
    </template>

    <template #content>
      <p class="destination-list">
        {{ destinations.length ? destinationNames : t('tours.no-destinations') }}
      </p>
    </template>

    <template #footer>
      <div class="row-actions">
        <pv-button :label="t('tours.edit')" icon="pi pi-pencil" severity="secondary" @click="editTour" />
        <pv-button :label="t('tours.view-on-site')" icon="pi pi-external-link" @click="viewOnSite" />
      </div>
    </template>
  </pv-card>
</template>

<style scoped>
.tour-image {
  width: 100%;
  height: 180px;
  display: block;
  object-fit: cover;
}

.tour-metrics {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #c8a0bd;
  font-weight: 700;
}

.destination-list {
  margin: 0;
  color: #111827;
  font-weight: 600;
}
.tour-card{
  background: #8e7650;
}
</style>
