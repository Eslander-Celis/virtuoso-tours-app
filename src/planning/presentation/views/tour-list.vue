<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import usePlanningStore from '../../application/planning.store.js';
import TourSummary from '../components/tour-summary.vue';

const { t } = useI18n();
const planningStore = usePlanningStore();
const { toursWithDestinations } = storeToRefs(planningStore);

onMounted(() => {
    planningStore.fetchPlanningData();
});
</script>

<template>
  <section class="page" aria-labelledby="tours-title">
    <h1 id="tours-title" class="page-title">{{ t('tours.title') }}</h1>
    <div class="grid-list" aria-label="Tours list">
      <tour-summary
        v-for="item in toursWithDestinations"
        :key="item.tour.id"
        :tour="item.tour"
        :destinations="item.destinations" />
    </div>
  </section>
</template>
