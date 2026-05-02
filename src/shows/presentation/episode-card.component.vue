<script setup>
/**
 * @summary Episode card component for displaying TVMaze episode information.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { computed } from 'vue'

defineOptions({
  name: 'episode-card'
})

const props = defineProps({
  episode: {
    type: Object,
    required: true
  }
})

const placeholderImage = 'https://placehold.co/800x450?text=TV+Episode'

const episodeImageUrl = computed(() => {
  return props.episode.imageUrl || placeholderImage
})

/**
 * @summary Replaces a broken episode image with a placeholder.
 * @param {Event} event Image error event.
 * @returns {void}
 */
function handleImageError(event) {
  event.target.src = placeholderImage
}

/**
 * @summary Opens the episode official URL in a new browser tab.
 * @returns {void}
 */
function openMoreInformation() {
  if (!props.episode.hasUrl) return
  window.open(props.episode.url, '_blank', 'noopener,noreferrer')
}

/**
 * @summary Shares the episode URL using Web Share API or copies it to clipboard.
 * @returns {Promise<void>} Promise without return value.
 */
async function shareInformation() {
  if (!props.episode.hasUrl) return

  const shareData = {
    title: props.episode.name,
    text: props.episode.summaryText,
    url: props.episode.url
  }

  if (navigator.share) {
    await navigator.share(shareData)
    return
  }

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(props.episode.url)
  }
}
</script>

<template>
  <pv-card class="episode-card" :aria-label="episode.name">
    <template #header>
      <img
          class="episode-card__image"
          :src="episodeImageUrl"
          :alt="$t('episode.image')"
          @error="handleImageError"
      >
    </template>

    <template #title>
      {{ episode.name }}
    </template>

    <template #subtitle>
      {{ episode.episodeLabel }}
    </template>

    <template #content>
      <section class="episode-card__content" aria-label="Episode details">
        <p><strong>{{ $t('episode.id') }}:</strong> {{ episode.id }}</p>
        <p><strong>{{ $t('episode.season') }}:</strong> {{ episode.season }}</p>
        <p><strong>{{ $t('episode.number') }}:</strong> {{ episode.number }}</p>
        <p><strong>{{ $t('episode.ratingAverage') }}:</strong> {{ episode.ratingAverage || 'N/A' }}</p>
        <p><strong>{{ $t('episode.url') }}:</strong> {{ episode.url }}</p>
        <p><strong>{{ $t('episode.summary') }}:</strong> {{ episode.summaryText }}</p>
      </section>
    </template>

    <template #footer>
      <section class="episode-card__footer" aria-label="Episode actions">
        <pv-button
            :label="$t('episode.moreInformation')"
            icon="pi pi-external-link"
            :disabled="!episode.hasUrl"
            aria-label="Open episode official website"
            @click="openMoreInformation"
        />

        <pv-button
            :label="$t('episode.shareInformation')"
            icon="pi pi-share-alt"
            severity="secondary"
            :disabled="!episode.hasUrl"
            aria-label="Share episode information"
            @click="shareInformation"
        />
      </section>
    </template>
  </pv-card>
</template>

<style scoped>
.episode-card {
  height: 100%;
  overflow: hidden;
}

.episode-card__image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  background-color: #1f1f1f;
}

.episode-card__content {
  display: grid;
  gap: 0.25rem;
}

.episode-card__content p {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.35;
}

.episode-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

@media (max-width: 768px) {
  .episode-card__footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>