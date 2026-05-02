/**
 * @summary Assembler for transforming episode resources into Episode entities.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { Episode } from '../domain/model/episode.entity'
import { EpisodeResource } from './episode.resource'

/**
 * @summary Provides methods to transform TVMaze episode resources into domain entities.
 */
export class EpisodeAssembler {
    /**
     * @summary Converts a raw API resource into an Episode entity.
     * @param {Object} resource Raw episode resource from TVMaze API.
     * @returns {Episode} Episode domain entity.
     */
    static toEntityFromResource(resource) {
        const episodeResource = new EpisodeResource(resource)

        return new Episode({
            id: episodeResource.id,
            name: episodeResource.name,
            season: episodeResource.season,
            number: episodeResource.number,
            summary: episodeResource.summary,
            url: episodeResource.url,
            ratingAverage: episodeResource.ratingAverage,
            imageUrl: episodeResource.imageMediumUrl
        })
    }

    /**
     * @summary Converts an API response array into Episode entities.
     * @param {Array} response Episode resources from the API response.
     * @returns {Episode[]} Episode entity collection.
     */
    static toEntitiesFromResponse(response) {
        return response.map((resource) => this.toEntityFromResource(resource))
    }
}