const { test, expect } = require("../../fixtures/base.fixture");
const loginData = require("../../test-data/loginData");

test("should login successfully @smoke @login", async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password,
  );

  await expect(loginPage.message).toContainText(
    "You logged into a secure area!",
  );
});
