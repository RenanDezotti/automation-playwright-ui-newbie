class DropdownPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator("h3");
    this.dropdown = page.locator("#dropdown");
  }

  async open() {
    await this.page.goto("/dropdown");
  }

  async selectOption(value) {
    await this.dropdown.selectOption(value);
  }
}

module.exports = DropdownPage;
