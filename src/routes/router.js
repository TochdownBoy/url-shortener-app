import { Router } from "express";
import urlControllers from "../controllers/urlControllers.js";

const router = new Router();

router.post('/shorten', urlControllers.makeShorter);
router.get('/shorten/:shortCode', urlControllers.retrieveUrl);
router.put('/shorten/:shortCode', urlControllers.updateUrl);
router.delete('/shorten/:shortCode', urlControllers.deleteUrl);
router.get('/shorten/:shortCode/stats', urlControllers.getStats);

export default router;