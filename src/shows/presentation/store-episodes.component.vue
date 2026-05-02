<script setup>
/**
 * @summary Store Episodes component for displaying TVMaze episode cards.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { onMounted } from 'vue'
import { useEpisodeStore } from '../application/episode.store'
import EpisodeCard from './episode-card.component.vue'

defineOptions({
  name: 'store-episodes'
})

const {
  episodes,
  loading,
  error,
  fetchEpisodes
} = useEpisodeStore()

onMounted(() => {
  fetchEpisodes()
})
</script>

<template>
  <section class="store-episodes" aria-label="Store Episodes">
    <p v-if="loading" class="store-episodes__state">
      {{ $t('states.loading') }}
    </p>

    <p v-else-if="error" class="store-episodes__state store-episodes__state--error">
      {{ $t('states.error') }}
    </p>

    <p v-else-if="episodes.length === 0" class="store-episodes__state">
      {{ $t('states.empty') }}
    </p>

    <section v-else class="store-episodes__grid" aria-label="Episode cards">
      <episode-card
          v-for="episode in episodes"
          :key="episode.id"
          :episode="episode"
      />
    </section>
  </section>
</template>

<style scoped>
.store-episodes {
  margin-top: 2rem;
}

.store-episodes__state {
  padding: 1rem;
  text-align: center;
  color: #ffffff;
}

.store-episodes__state--error {
  color: #ff6b6b;
}

.store-episodes__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .store-episodes__grid {
    grid-template-columns: 1fr;
  }
}
</style>