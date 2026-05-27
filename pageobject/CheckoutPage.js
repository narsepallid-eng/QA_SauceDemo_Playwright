class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.checkoutError = page.locator('[data-test="error"]');
    this.orderCompleteHeader = page.locator('.complete-header');
    this.orderCompleteText = page.locator('.complete-text');
    this.summaryTotal = page.locator('.summary_total_label');
  }

  async startCheckout(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async getErrorMessage() {
    return await this.checkoutError.textContent();
  }
}

module.exports = {CheckoutPage};
