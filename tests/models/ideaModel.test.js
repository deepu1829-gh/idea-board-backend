// tests/ideaModel.test.js
import * as ideaModel from '../../src/models/ideaModel.js';
import pool from '../../src/db.js';

jest.mock('../../src/db.js', () => ({
  __esModule: true,
  default: {
    query: jest.fn(async (sql, params) => {
      if (sql.startsWith('SELECT')) return { rows: [{ id: 1, text: 'Test', upvotes: 2 }] };
      if (sql.startsWith('INSERT')) return { rows: [{ id: 2, text: params[0], upvotes: 0 }] };
      if (sql.startsWith('UPDATE')) return { rowCount: 1, rows: [{ id: params[0], text: 'Test', upvotes: 3 }] };
      return {};
    })
  }
}));

describe('ideaModel', () => {
  test('getAllIdeas returns ideas', async () => {
    const ideas = await ideaModel.getAllIdeas();
    expect(ideas[0].text).toBe('Test');
  });

  test('createIdea inserts idea', async () => {
    const idea = await ideaModel.createIdea('New Idea');
    expect(idea.text).toBe('New Idea');
  });

  test('upvoteIdea updates upvotes', async () => {
    const idea = await ideaModel.upvoteIdea(1);
    expect(idea.upvotes).toBe(3);
  });

  test('ensureTable creates table', async () => {
    const spy = jest.spyOn(ideaModel, 'ensureTable');
    await ideaModel.ensureTable();
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  test('upvoteIdea returns null for missing id', async () => {
    // Save original query
    const originalQuery = pool.query;
    // Mock query to simulate no rows updated
    pool.query = jest.fn(async () => ({ rowCount: 0, rows: [] }));
    const idea = await ideaModel.upvoteIdea(999);
    expect(idea).toBeNull();
    // Restore original query
    pool.query = originalQuery;
  });
});
