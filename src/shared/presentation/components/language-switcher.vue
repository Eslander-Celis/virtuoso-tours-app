<script setup>
/**
 * Language selector component.
 *
 * @summary Allows users to switch between English and Spanish.
 * @author Student Developer
 *
 *
 */
import { useI18n } from 'vue-i18n';

const { locale, availableLocales } = useI18n();

</script>

<template>
  <pv-select-button v-model="locale" :options="availableLocales" aria-label="Language selector">
    <template #option="slotProps">
      <span>{{ slotProps.option.toUpperCase() }}</span>
    </template>
  </pv-select-button>
</template>
