<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <section class="page home-page" aria-labelledby="home-title">
    <h1 id="home-title" class="page-title">{{ t('home.title') }}</h1>
    <p class="home-copy">{{ t('home.content') }}</p>
  </section>
</template>

<style scoped>
.home-copy {
  max-width: 680px;
  margin: 0;
  color: #850707;
  font-size: 1.3rem;


}
</style>
