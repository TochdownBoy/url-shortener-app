import { Router } from "express";
import urlControllers from "../controllers/urlControllers.js";

const router = new Router();

router.post('/url', urlControllers.makeShorter);
router.post('/url/:id', urlControllers.retrieveUrl);
router.put('/url/:id', urlControllers.updateUrl);
router.delete('/url/:id', urlControllers.deleteUrl);
router.get('/url/:id/stats', urlControllers.getStats);

export default router;