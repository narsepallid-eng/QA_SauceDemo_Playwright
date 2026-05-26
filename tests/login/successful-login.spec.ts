// spec: tests/login.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Successful Login', () => {
  test('Login with standard_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    
    // Verify login page is displayed
    expect(page).toHaveTitle('Swag Labs');
    expect(page).toHaveURL('https://www.saucedemo.com/');
    
    // Verify login form elements are visible
    const usernameField = page.locator('input[name="user-name"]');
    const passwordField = page.locator('input[name="password"]');
    const loginButton = page.locator('input[type="submit"]');
    
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    
    // 2. Enter 'standard_user' in the Username field
    await usernameField.fill('standard_user');
    await expect(usernameField).toHaveValue('standard_user');
    
    // 3. Enter 'secret_sauce' in the Password field
    await passwordField.fill('secret_sauce');
    // Password field should have the value (masked display is CSS, value is still there)
    await expect(passwordField).toHaveValue('secret_sauce');
    
    // 4. Click the Login button
    await loginButton.click();
    
    // 5. Verify page redirects to https://www.saucedemo.com/inventory.html
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // 6. Verify products page is displayed
    await expect(page).toHaveTitle('Swag Labs');
    const productsContainer = page.locator('[data-test="inventory-container"]');
    await expect(productsContainer).toBeVisible();
  });

  test.only('Verify landing on products page after successful login', async ({ page }) => {
    // Re-login for this test (starting fresh)
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[name="user-name"]').fill('standard_user');
    await page.locator('input[name="password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();
    
    // 1. Verify the page URL is https://www.saucedemo.com/inventory.html
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // 2. Verify the page title is 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');
    
    // 3. Verify products are displayed on the page
    const productItems = page.locator('[data-test="inventory-item"]');
    await expect(productItems).toHaveCount(6);
    
    // 4. Verify at least one specific product is visible (e.g., Sauce Labs Backpack)
    const backpackProduct = page.locator('[data-test="item-4-title-link"]');
    await expect(backpackProduct).toBeVisible();
    
    // Verify other products are also visible
    const bikeLightProduct = page.locator('[data-test="item-0-title-link"]');
    const boltTShirtProduct = page.locator('[data-test="item-1-title-link"]');
    
    await expect(bikeLightProduct).toBeVisible();
    await expect(boltTShirtProduct).toBeVisible();
    
    // Verify product details are visible (name, description, price, Add to cart button)
    const addToCartButtons = page.locator('[data-test="inventory-item"]').locator('button:has-text("Add to cart")');
    await expect(addToCartButtons).toHaveCount(6);
    
    // Verify prices are displayed
    const prices = page.locator('[data-test="inventory-item-price"]');
    await expect(prices.first()).toBeVisible();
  });

  test('Verify logout option is visible when logged in', async ({ page }) => {
    // Re-login for this test (starting fresh)
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[name="user-name"]').fill('standard_user');
    await page.locator('input[name="password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();
    
    // 1. Click the menu button (Open Menu) in the top-left corner
    const menuButton = page.locator('#react-burger-menu-btn');
    await menuButton.click();
    
    // 2. Verify side menu opens
    const sideMenu = page.locator('#menu');
    await expect(sideMenu).toBeVisible();
    
    // 3. Verify Logout link is visible in the menu
    const logoutLink = page.locator('#logout_sidebar_link');
    await expect(logoutLink).toBeVisible();
    
    // 4. Verify other menu items are present: All Items, About, Reset App State
    const allItemsLink = page.locator('#inventory_sidebar_link');
    const aboutLink = page.locator('#about_sidebar_link');
    const resetAppStateLink = page.locator('#reset_sidebar_link');
    
    await expect(allItemsLink).toBeVisible();
    await expect(aboutLink).toBeVisible();
    await expect(resetAppStateLink).toBeVisible();
    
    // 5. Close the menu by clicking the Close Menu button
    const closeMenuButton = page.locator('#react-burger-cross-btn');
    await closeMenuButton.click();
    
    // Verify menu is closed
    await expect(sideMenu).not.toBeVisible();
  });
});
