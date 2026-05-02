/**
 * @summary Episodes API service for retrieving TVMaze episode data.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import axios from 'axios'

const http = axios.create({
    baseURL: import.meta.env.VITE_TVMAZE_API_URL
})

/**
 * @summary Provides methods for accessing TVMaze episodes API.
 */
export class EpisodesApiService {
    /**
     * @summary Retrieves all episodes from show with ID 1.
     * @returns {Promise} Axios response with episode resources.
     */
    getEpisodes() {
        return http.get('/shows/1/episodes')
    }
}