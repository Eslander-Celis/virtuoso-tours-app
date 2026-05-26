
<script setup>
import { useI18n } from 'vue-i18n';
import LanguageSwitcher from './language-switcher.vue';
import {LogoDevApi} from "../../infrastructure/logo-dev-api.js";


const { t } = useI18n();
const logoApi = new LogoDevApi();

const logoUrl = logoApi.getUrlToLogo('https://virtuoso.com');

</script>


<template>
  <pv-toast />
  <pv-confirm-dialog />
  <header class="app-header" aria-label="Main toolbar">
    <pv-toolbar class="toolbar">
      <template #start>
        <div class="brand">
          <img class="brand-logo" :src="logoUrl" alt=""/>
          <strong>{{ t('toolbar.tagline') }}</strong>
        </div>
      </template>

      <template #center>
        <nav class="nav-options" aria-label="Primary navigation">
          <router-link to="/home">{{ t('toolbar.home') }}</router-link>
          <router-link to="/planning/tours">{{ t('toolbar.tours') }}</router-link>
        </nav>
      </template>

      <template #end>
        <language-switcher />
      </template>
    </pv-toolbar>
  </header>

  <main class="main-content">
    <router-view />
  </main>
</template>

<style scoped>
.app-header {
  position: absolute;
  left: 0;
  top:0;
  width:100%;
}

.toolbar {
  border: 0;
  border-radius: 0;
  background: #8f5826;
  color: #eaaaaa;
  padding: 0.5rem 1rem;
}

.brand,
.nav-options {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.brand-logo {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #ffffff;
  object-fit: contain;
}

.nav-options a {
  border-radius: 6px;
  padding: 0.45rem 0.75rem;
  color: #ffffff;
}

.nav-options a.router-link-active {
  background: #c9a45f;
  color: #15120d;
  font-weight: 700;
}

@media (max-width: 860px) {
  .toolbar :deep(.p-toolbar-group-start),
  .toolbar :deep(.p-toolbar-group-center),
  .toolbar :deep(.p-toolbar-group-end) {
    width: 100%;
    justify-content: center;
  }

  .toolbar {
    gap: 0.75rem;
  }

  .brand {
    justify-content: center;
    text-align: center;
  }
}
</style>
