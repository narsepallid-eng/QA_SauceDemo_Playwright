class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator('.cart_item');
    this.title = page.locator('.title');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async hasCartItemWithName(itemName) {
    return (await this.cartItems.filter({ hasText: itemName }).count()) > 0;
  }
}

module.exports = {CartPage};
