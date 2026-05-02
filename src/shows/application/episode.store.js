/**
 * @summary Episode store for managing Store Episodes state.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { ref } from 'vue'
import { EpisodesApiService } from '../infrastructure/episodes-api.service'
import { EpisodeAssembler } from '../infrastructure/episode.assembler'

/**
 * @summary Provides reactive state and actions for episodes.
 * @returns {Object} Episode state and behavior.
 */
export function useEpisodeStore() {
    const episodes = ref([])
    const loading = ref(false)
    const error = ref(null)

    const episodesApiService = new EpisodesApiService()

    /**
     * @summary Fetches episodes and updates the reactive state.
     * @returns {Promise<void>} Promise without return value.
     */
    const fetchEpisodes = async () => {
        loading.value = true
        error.value = null

        try {
            const response = await episodesApiService.getEpisodes()
            episodes.value = EpisodeAssembler.toEntitiesFromResponse(response.data)
        } catch (exception) {
            error.value = exception
        } finally {
            loading.value = false
        }
    }

    return {
        episodes,
        loading,
        error,
        fetchEpisodes
    }
}