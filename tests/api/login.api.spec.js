const { test, expect } = require("@playwright/test");

test("should login successfully via API @api", async ({ request }) => {
  const response = await request.post("https://reqres.in/api/login", {
    data: {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.token).toBeDefined();
});

test("should fail login without password", async ({ request }) => {
  const response = await request.post("https://reqres.in/api/login", {
    data: {
      email: "eve.holt@reqres.in",
    },
  });

  expect(response.status()).toBe(403);

  const body = await response.json();

  expect(body.error).toContain("Missing password");
});
