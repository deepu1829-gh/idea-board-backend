// src/controllers/ideaController.js
import { getAllIdeas, createIdea, upvoteIdea } from '../models/ideaModel.js';
import { broadcastIdeas } from '../websocket.js';

export async function getIdeas(req, res, next) {
  try {
    const ideas = await getAllIdeas();
    res.json(ideas);
  } catch (err) {
    next(err);
  }
}

export async function postIdea(req, res, next) {
  try {
    const { text } = req.body;
    if (!text || text.length > 280) return res.status(400).json({ error: 'Invalid idea text' });
    const idea = await createIdea(text);
    res.status(201).json(idea);
    // Broadcast updated ideas list
    const ideas = await getAllIdeas();
    broadcastIdeas(ideas);
  } catch (err) {
    next(err);
  }
}

export async function upvote(req, res, next) {
  try {
    const { id } = req.params;
    const idea = await upvoteIdea(id);
    if (!idea) return res.status(404).json({ error: 'Idea not found' });
    res.json(idea);
    // Broadcast updated ideas list
    const ideas = await getAllIdeas();
    broadcastIdeas(ideas);
  } catch (err) {
    next(err);
  }
}
