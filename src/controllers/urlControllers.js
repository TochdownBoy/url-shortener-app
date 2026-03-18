import urlServices from "../services/urlServices.js"

class UrlControllers {
    async makeShorter(req, res) {
        try {

            if (!req.body.url) {
                return res.status(400).json("URL is required");
            }

            const url = await urlServices.create(req.body.url);
            res.json(url);

        } catch (e) {
            console.log(e);
            res.status(500).json(e.message);
        }
    }

    async retrieveUrl(req, res) {
        try {
            const { shortCode } = req.params;

            const url = await urlServices.getByShortCode(shortCode);

            if (!url) {
                return res.status(404).json("Not found");
            }

            await urlServices.incrementAccesCount(shortCode);

            return res.redirect(url.originalUrl);
        } catch (e) {
            console.log(e);
            res.status(500).json(e);
        }
    }

    async updateUrl(req, res) {
        try {
            const { shortCode } = req.params;
            const { url } = req.body;

            const updatedUrl = await urlServices.updateUrl(shortCode, url);

            if (!updatedUrl) {
                return res.status(404).json("Not found");
            }

            res.status(200).json(updatedUrl);

        } catch (e) {
            console.log(e);
            res.status(500).json(e.message);
        }
    }

    async deleteUrl(req, res) {
        try {
            const { shortCode } = req.params;
            const deletedUrl = await urlServices.deleteUrl(shortCode);

            if (!deletedUrl) {
                return res.status(404).json("Not found");
            }

            res.status(200).json(deletedUrl);
        } catch (e) {
            console.log(e);
            res.status(500).json(e);
        }
    }

    async getStats(req, res) {
        try {
            const { shortCode } = req.params;
            const stats = await urlServices.getStats(shortCode);
            if (!stats) {
                return res.status(404).json("Not found");
            }
            res.status(200).json(stats);
        } catch (e) {
            console.log(e);
            res.status(500).json(e);
        }
    }
}

export default new UrlControllers();