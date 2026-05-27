class ProductPage {


  constructor(page) {
    this.page = page;
    // Locator for product name
    this.productName = page.locator('[data-test="inventory-item-name"]');
    // Locator for the specific product's add-to-cart button
    this.addBikeLightButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    // Cart icon
    this.cartIcon = page.locator('.shopping_cart_link');
    // Cart item rows
    this.cartItem = page.locator('.cart_item');
  }

  productAddButton(productId) {
    return this.page.locator(`[data-test="add-to-cart-${productId}"]`);
  }

  async addBikeLightToCart() {
    await this.addBikeLightButton.click();
  }

  async addProductToCart(productId) {
    await this.productAddButton(productId).click();
  }

  async isAddToCartButtonVisible(productId) {
    return (await this.productAddButton(productId).count()) > 0;
  }

  async getCartItemCount() {
    return await this.cartItem.count();
  }

  async gotoCart() {
    await this.cartIcon.click();
  }
}

module.exports = {ProductPage};
