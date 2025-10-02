// src/routes/ideaRoutes.js
import express from 'express';
import { getIdeas, postIdea, upvote } from '../controllers/ideaController.js';

const router = express.Router();

router.get('/ideas', getIdeas);
router.post('/ideas', postIdea);
router.post('/ideas/:id/upvote', upvote);

export default router;
