<script setup>
/**
 * @summary Main shared layout with toolbar, language switcher and footer.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { ref } from 'vue'
import LanguageSwitcher from './language-switcher.component.vue'
import FooterContent from './footer-content.component.vue'

const logoUrl = ref('https://img.logo.dev/movistar.com.pe?size=64&format=png')
const fallbackLogoUrl = '/favicon.ico'

/**
 * @summary Replaces the external logo with a fallback logo when loading fails.
 * @returns {void}
 */
function handleLogoError() {
  logoUrl.value = fallbackLogoUrl
}
</script>

<template>
  <section class="layout" aria-label="Movistar TV Maze application layout">
    <pv-toolbar class="layout__toolbar" aria-label="Main toolbar">
      <template #start>
        <section class="layout__brand" aria-label="Application brand">
          <img
              class="layout__logo"
              :src="logoUrl"
              alt="Movistar logo"
              @error="handleLogoError"
          >
          <span class="layout__brand-name">{{ $t('app.brand') }}</span>
        </section>
      </template>

      <template #end>
        <language-switcher />
      </template>
    </pv-toolbar>

    <main class="layout__main" aria-label="Main content">
      <slot />
    </main>

    <footer-content />
  </section>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout__toolbar {
  border-radius: 0;
  border: none;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #ffffff;
}

.layout__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.layout__logo {
  width: 42px;
  height: 42px;
  object-fit: contain;
}

.layout__brand-name {
  font-size: 1.25rem;
  font-weight: 700;
}

.layout__main {
  flex: 1;
  width: 100%;
  padding: 2rem;
}

@media (max-width: 768px) {
  .layout__toolbar {
    padding: 0.75rem 1rem;
  }

  .layout__brand-name {
    font-size: 1rem;
  }

  .layout__main {
    padding: 1.25rem;
  }
}
</style>