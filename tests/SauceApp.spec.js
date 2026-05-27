const {test, expect} = require ('@playwright/test');
const {POManager} = require ('../pageobject/POManager');



test('Add Product to cart page', async ({page}) => {
        const pomanage=new POManager(page);
        const loginPage = pomanage.getLoginPage();
        const productPage =pomanage.getProductSelectionPage();
        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauce');
        await expect(page).toHaveTitle('Swag Labs');
        await productPage.addBikeLightToCart();
        await productPage.gotoCart();
        //Assertion: cart should contain the product
        const cartItem=page.locator('.cart_item');
        await expect(cartItem).toContainText('Sauce Labs Bike Light');
    }
)

test('Complete checkout flow', async ({page}) => {
        const pomanage = new POManager(page);
        const loginPage = pomanage.getLoginPage();
        const productPage = pomanage.getProductSelectionPage();
        const cartPage = pomanage.getCartPage();
        const checkoutPage = pomanage.getCheckoutPage();

        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauce');
        await productPage.addBikeLightToCart();
        await productPage.gotoCart();

        await expect(cartPage.title).toHaveText('Your Cart');
        await expect(cartPage.cartItems).toHaveCount(1);
        await expect(cartPage.cartItems.first()).toContainText('Sauce Labs Bike Light');

        await cartPage.checkout();

        await checkoutPage.startCheckout('Jane', 'Doe', '90210');
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
        await expect(checkoutPage.summaryTotal).toContainText('Total');

        await checkoutPage.finishCheckout();
        await expect(checkoutPage.orderCompleteHeader).toHaveText('Thank you for your order!');
        await expect(checkoutPage.orderCompleteText).toContainText('Your order has been dispatched');
    }
)

test('Checkout form shows validation errors for missing fields', async ({page}) => {
        const pomanage = new POManager(page);
        const loginPage = pomanage.getLoginPage();
        const productPage = pomanage.getProductSelectionPage();
        const cartPage = pomanage.getCartPage();
        const checkoutPage = pomanage.getCheckoutPage();

        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauce');
        await productPage.addBikeLightToCart();
        await productPage.gotoCart();
        await cartPage.checkout();

        await checkoutPage.startCheckout('', 'Doe', '90210');
        await expect(checkoutPage.checkoutError).toHaveText('Error: First Name is required');

        await checkoutPage.startCheckout('Jane', '', '90210');
        await expect(checkoutPage.checkoutError).toHaveText('Error: Last Name is required');

        await checkoutPage.startCheckout('Jane', 'Doe', '');
        await expect(checkoutPage.checkoutError).toHaveText('Error: Postal Code is required');
    }
)

test('Verify invalid product interactions do not add products', async ({page}) => {
        const pomanage = new POManager(page);
        const loginPage = pomanage.getLoginPage();
        const productPage = pomanage.getProductSelectionPage();

        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauce');

        const invalidProductId = 'sauce-labs-nonexistent-item';
        const buttonExists = await productPage.isAddToCartButtonVisible(invalidProductId);
        await expect(buttonExists).toBeFalsy();

        // No products should be present in the cart before any valid add-to-cart action
        await expect(await productPage.getCartItemCount()).toBe(0);
    }
)
test('Login with Invalid Credentails', async({page}) =>
{
        const pomanage=new POManager(page);
        const loginPage = pomanage.getLoginPage();
        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauc');
        const warningMessage = await loginPage.getErrorMessage();
        console.log(warningMessage);
         await expect(loginPage.errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
  );

}

)



