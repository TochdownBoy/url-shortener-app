import Url from "../db/url.js";
import { nanoid } from "nanoid";

class UrlServices {
    async create(url) {
        const shorterUrl = shortenUrl();
        const createdUrl = await Url.create({
            shortCode: shorterUrl,
            originalUrl: url
        });

        return createdUrl;
    }
}

function shortenUrl() {
    return nanoid(6);
}

export default new UrlServices();