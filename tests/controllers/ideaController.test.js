// tests/ideaController.test.js
import express from 'express';
import request from 'supertest';
import * as ideaModel from '../../src/models/ideaModel.js';
import * as ideaController from '../../src/controllers/ideaController.js';

jest.mock('../../src/models/ideaModel.js');

const app = express();
app.use(express.json());
app.get('/ideas', ideaController.getIdeas);
app.post('/ideas', ideaController.postIdea);
app.post('/ideas/:id/upvote', ideaController.upvote);

describe('ideaController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET /ideas returns ideas', async () => {
    ideaModel.getAllIdeas.mockResolvedValue([{ id: 1, text: 'Test', upvotes: 2 }]);
    const res = await request(app).get('/ideas');
    expect(res.body[0].text).toBe('Test');
  });

  test('POST /ideas creates idea', async () => {
    ideaModel.createIdea.mockResolvedValue({ id: 2, text: 'New', upvotes: 0 });
    ideaModel.getAllIdeas.mockResolvedValue([{ id: 2, text: 'New', upvotes: 0 }]);
    const res = await request(app).post('/ideas').send({ text: 'New' });
    expect(res.body.text).toBe('New');
  });

  test('POST /ideas/:id/upvote upvotes idea', async () => {
    ideaModel.upvoteIdea.mockResolvedValue({ id: 1, text: 'Test', upvotes: 3 });
    ideaModel.getAllIdeas.mockResolvedValue([{ id: 1, text: 'Test', upvotes: 3 }]);
    const res = await request(app).post('/ideas/1/upvote');
    expect(res.body.upvotes).toBe(3);
  });

  test('POST /ideas with invalid text returns 400', async () => {
    const res = await request(app).post('/ideas').send({ text: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid idea text');
  });

  test('POST /ideas with too long text returns 400', async () => {
    const longText = 'a'.repeat(281);
    const res = await request(app).post('/ideas').send({ text: longText });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid idea text');
  });

  test('POST /ideas/:id/upvote for missing idea returns 404', async () => {
    ideaModel.upvoteIdea.mockResolvedValue(null);
    const res = await request(app).post('/ideas/999/upvote');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Idea not found');
  });

  test('GET /ideas handles errors', async () => {
    ideaModel.getAllIdeas.mockRejectedValue(new Error('DB error'));
    const res = await request(app).get('/ideas');
    expect(res.status).toBe(500);
  });

  test('POST /ideas handles errors', async () => {
    ideaModel.createIdea.mockRejectedValue(new Error('DB error'));
    const res = await request(app).post('/ideas').send({ text: 'Test' });
    expect(res.status).toBe(500);
  });

  test('POST /ideas/:id/upvote handles errors', async () => {
    ideaModel.upvoteIdea.mockRejectedValue(new Error('DB error'));
    const res = await request(app).post('/ideas/1/upvote');
    expect(res.status).toBe(500);
  });
});
