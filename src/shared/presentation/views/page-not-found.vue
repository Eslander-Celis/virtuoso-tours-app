<script setup>
/**
 * Page not found route view.
 *
 * @summary Reports unsupported routes and provides navigation back to Home.
 * @author Student Developer
 *
 */
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
</script>

<template>
  <section class="page" aria-labelledby="not-found-title">
    <h1 id="not-found-title" class="page-title">404</h1>
    <p class="muted">{{ t('page-not-found.message', { path: route.fullPath }) }}</p>
    <pv-button :label="t('page-not-found.home')" icon="pi pi-home" @click="router.push('/home')" />
  </section>

</template>
