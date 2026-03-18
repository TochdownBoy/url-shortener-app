import Url from '../db/url.js';
import { nanoid } from 'nanoid';

class UrlServices {
    async create(url) {

        const createdUrl = await Url.create({
            shortCode: shortenUrl(),
            originalUrl: url,
            accessCount: 0,
        });

        return createdUrl;
    }

    async updateUrl(shortCode, url) {
        return await Url.findOneAndUpdate(
            { shortCode },
            { originalUrl: url },
            { new: true }
        );
    }


    async incrementAccesCount(shortCode) {
        await Url.findOneAndUpdate(
            { shortCode },
            { $inc: { accessCount: 1 } } //to increment variable directly in mongodb
        );
    }

    async getByShortCode(shortCode) {
        return Url.findOne({ shortCode });
    }

    async deleteUrl(shortCode) {
        return await Url.findOneAndDelete(
            { shortCode },
            { new: true }
        );
    }

    async getStats(shortCode) {
        return await Url.findOne(
            { shortCode },
        )
    }
}

function shortenUrl() {
    return nanoid(6);
}

export default new UrlServices();