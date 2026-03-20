
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
const request = require('supertest');
const app = require('../index');
describe('API Tests', () => {
  test('GET /health should return status ok', async () => {
const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
