<script setup>
/**
 * @summary Language switcher component for changing the application locale.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const languageOptions = [
  { label: 'EN', value: 'en' },
  { label: 'ES', value: 'es' }
]

const selectedLanguage = computed({
  get: () => locale.value,
  set: (value) => {
    locale.value = value
  }
})
</script>

<template>
  <section class="language-switcher" :aria-label="$t('app.language')">
    <pv-select-button
        v-model="selectedLanguage"
        :options="languageOptions"
        option-label="label"
        option-value="value"
        aria-label="Language selector"
    />
  </section>
</template>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
}
</style>