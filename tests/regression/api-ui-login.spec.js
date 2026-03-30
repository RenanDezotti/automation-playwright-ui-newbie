const { test, expect } = require("../../fixtures/base.fixture");
const { loginViaAPI } = require("../../utils/apiHelper");

test("should access secure area using API login @api @login", async ({
  page,
  request,
}) => {
  // Step 1: login via API
  const token = await loginViaAPI(request);

  // Step 2: set token in browser (localStorage example)
  await page.goto("https://the-internet.herokuapp.com");

  await page.evaluate((token) => {
    localStorage.setItem("authToken", token);
  }, token);

  // Step 3: go to secure page
  await page.goto("https://the-internet.herokuapp.com/secure");

  // Step 4: validate access
  await expect(page.locator("h2")).toContainText("Secure Area");
});
