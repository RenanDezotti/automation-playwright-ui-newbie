const { test, expect } = require("../../fixtures/base.fixture");
const loginData = require("../../test-data/loginData");

test("should logout successfully @regression @login", async ({
  loginPage,
  secureAreaPage,
}) => {
  await loginPage.open();
  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password,
  );

  await secureAreaPage.clickLogout();

  await expect(loginPage.message).toContainText(
    "You logged out of the secure area!",
  );
});
