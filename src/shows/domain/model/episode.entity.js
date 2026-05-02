/**
 * @summary Episode domain entity.
 * @author u20241c998 - Jennifer Riveros Vera
 */

/**
 * @summary Represents a TV episode in the domain layer.
 */
export class Episode {
    /**
     * @summary Creates a new Episode instance.
     * @param {Object} params Episode initialization data.
     */
    constructor({
                    id = '',
                    name = '',
                    season = '',
                    number = '',
                    summary = '',
                    url = '',
                    ratingAverage = '',
                    imageUrl = ''
                }) {
        this.id = id
        this.name = name
        this.season = season
        this.number = number
        this.summary = summary
        this.url = url
        this.ratingAverage = ratingAverage
        this.imageUrl = imageUrl
    }

    /**
     * @summary Gets the episode summary without HTML tags.
     * @returns {string} Clean summary text.
     */
    get summaryText() {
        return this.summary
            ? this.summary.replace(/<[^>]*>/g, '')
            : ''
    }

    /**
     * @summary Indicates whether the episode has an official URL.
     * @returns {boolean} True when the episode has a URL.
     */
    get hasUrl() {
        return Boolean(this.url)
    }

    /**
     * @summary Gets a friendly episode label.
     * @returns {string} Episode label.
     */
    get episodeLabel() {
        return `S${this.season} E${this.number}`
    }
}