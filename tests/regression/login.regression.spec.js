const { test, expect } = require("../../fixtures/base.fixture");
const loginData = require("../../test-data/loginData");

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
});

test("should show error with invalid credentials @regression @login", async ({
  loginPage,
}) => {
  await loginPage.login(
    loginData.invalidUser.username,
    loginData.invalidUser.password,
  );

  await expect(loginPage.message).toContainText("Your username is invalid!");
});
