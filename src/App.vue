<script setup>
/**
 * @summary Root application component.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import Layout from './shared/presentation/layout.component.vue'
import StoreEpisodes from './shows/presentation/store-episodes.component.vue'
</script>

<template>
  <layout>
    <section class="home" aria-label="Store Episodes home view">
      <h1>{{ $t('app.title') }}</h1>
      <p>{{ $t('app.subtitle') }}</p>

      <store-episodes />
    </section>
  </layout>
</template>

<style scoped>
.home {
  max-width: 980px;
  margin: 0 auto;
}

.home h1 {
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
  color: #ffffff;
}

.home p {
  margin-bottom: 1.5rem;
  color: #d1d5db;
  font-size: 1.1rem;
}
</style>