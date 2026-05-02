/**
 * @summary Episode resource representation from TVMaze API.
 * @author u20241c998 - Jennifer Riveros Vera
 */

/**
 * @summary Represents the raw episode resource received from the API.
 */
export class EpisodeResource {
    /**
     * @summary Creates an EpisodeResource instance.
     * @param {Object} resource Raw episode data from TVMaze API.
     */
    constructor(resource = {}) {
        this.id = resource.id
        this.url = resource.url
        this.name = resource.name
        this.season = resource.season
        this.number = resource.number
        this.summary = resource.summary
        this.rating = resource.rating
        this.image = resource.image
    }

    /**
     * @summary Gets the average rating from the TVMaze resource.
     * @returns {number|string} Average rating or empty value.
     */
    get ratingAverage() {
        return this.rating?.average || ''
    }

    /**
     * @summary Gets the medium image URL from the TVMaze resource.
     * @returns {string} Medium image URL or empty value.
     */
    get imageMediumUrl() {
        return this.image?.medium || ''
    }
}