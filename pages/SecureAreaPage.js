class SecureAreaPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator("h2");
    this.logoutButton = page.getByRole("link", { name: "Logout" });
    this.message = page.locator("#flash");
  }

  async clickLogout() {
    await this.logoutButton.click();
  }
}

module.exports = SecureAreaPage;
