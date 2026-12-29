const request = require("supertest");
const app = require("./app");

describe("API Health Check", () => {
  test("GET /api/health returns 200 and status ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
