const { test, expect } = require("../../fixtures/base.fixture");
const dropdownData = require("../../test-data/dropdownData");

test.beforeEach(async ({ dropdownPage }) => {
  await dropdownPage.open();
});

test("should select option 1 from dropdown @regression @dropdown", async ({
  dropdownPage,
}) => {
  await expect(dropdownPage.pageTitle).toContainText("Dropdown List");

  await dropdownPage.selectOption(dropdownData.option1);

  await expect(dropdownPage.dropdown).toHaveValue(dropdownData.option1);
});

test("should select option 2 from dropdown @regression @dropdown", async ({
  dropdownPage,
}) => {
  await dropdownPage.selectOption(dropdownData.option2);

  await expect(dropdownPage.dropdown).toHaveValue(dropdownData.option2);
});
