import urlServices from "../services/urlServices.js"

class UrlControllers {
    async makeShorter(req, res) {
        try {
            const url = await urlServices.create(req.body.url);
            res.json(url);
        } catch (e) {
            res.status(500).json(e);
        }
    }
    retrieveUrl(req, res) {}
    updateUrl(req, res) {}
    deleteUrl(req, res) {}
    getStats(req, res) {}
}

export default new UrlControllers();