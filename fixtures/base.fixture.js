const base = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");
const SecureAreaPage = require("../pages/SecureAreaPage");
const DropdownPage = require("../pages/DropdownPage");

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  secureAreaPage: async ({ page }, use) => {
    const secureAreaPage = new SecureAreaPage(page);
    await use(secureAreaPage);
  },

  dropdownPage: async ({ page }, use) => {
    const dropdownPage = new DropdownPage(page);
    await use(dropdownPage);
  },
});

module.exports = {
  test,
  expect: base.expect,
};
