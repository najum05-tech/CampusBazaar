import express from 'express';
import { getLandingContent, getLandingStats } from '../Controller/publicController.js';

const router = express.Router();

router.get('/Public/Landing', getLandingContent);
router.get('/Public/Stats', getLandingStats);

export default router;
