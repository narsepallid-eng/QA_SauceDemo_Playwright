# Swag Labs Login Test Plan

## Application Overview

The Swag Labs (saucedemo.com) application is an e-commerce test site with login functionality. This test plan covers comprehensive automated testing of the login feature, including successful authentication, error handling, and post-login verification. The application provides multiple test user accounts with different behaviors to test various scenarios.

## Test Scenarios

### 1. Login Seed Setup

**Seed:** `tests/seed.spec.ts`

### 2. Successful Login Scenarios

**Seed:** `tests/seed.spec.ts`

#### 2.1. Login with standard_user account

**File:** `tests/login/successful-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: Username field is visible and empty
    - expect: Password field is visible and empty
    - expect: Login button is visible and enabled
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the entered password (masked)
  4. Click the Login button
    - expect: Page redirects to https://www.saucedemo.com/inventory.html
    - expect: Products page is displayed
    - expect: User is successfully logged in

#### 2.2. Verify user lands on products page after successful login

**File:** `tests/login/products-page-verification.spec.ts`

**Steps:**
  1. Login with standard_user and secret_sauce credentials
    - expect: Successfully redirected to inventory page
  2. Verify the page URL is https://www.saucedemo.com/inventory.html
    - expect: Page URL matches the products/inventory page URL
  3. Verify the page title is 'Swag Labs'
    - expect: Page title displays correctly
  4. Verify products are displayed on the page
    - expect: Products list is visible
    - expect: At least one product is displayed
    - expect: Products include: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, etc.
  5. Verify product details are visible (name, description, price, Add to cart button)
    - expect: Each product shows name, description, and price
    - expect: Add to cart button is visible for each product

#### 2.3. Verify user is logged in by checking logout option

**File:** `tests/login/logout-verification.spec.ts`

**Steps:**
  1. Login with standard_user and secret_sauce credentials
    - expect: Successfully logged in and on products page
  2. Click the menu button (Open Menu) in the top-left corner
    - expect: Side menu opens
    - expect: Menu shows navigation options
  3. Verify Logout link is visible in the menu
    - expect: Logout link is displayed in the menu
    - expect: Logout link is clickable
  4. Verify other menu items are present: All Items, About, Reset App State
    - expect: All Items link is visible and marked as active
    - expect: About link is visible
    - expect: Reset App State link is visible
  5. Close the menu
    - expect: Menu closes successfully

### 3. Login Error Handling

**Seed:** `tests/seed.spec.ts`

#### 3.1. Login with locked_out_user shows appropriate error

**File:** `tests/login/locked-out-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'locked_out_user' in the Username field
    - expect: Username field contains 'locked_out_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page remains on login page (https://www.saucedemo.com/)
    - expect: Error message is displayed: 'Epic sadface: Sorry, this user has been locked out.'
  5. Verify error message is clearly visible with error icon
    - expect: Error message is displayed in a visible container
    - expect: Error icon is shown next to the message
    - expect: Username and password fields retain the entered values
  6. Click the close button (X) on the error message
    - expect: Error message is dismissed

#### 3.2. Login with invalid credentials shows mismatch error

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter an invalid username (e.g., 'invalid_user') in the Username field
    - expect: Username field contains the entered text
  3. Enter an incorrect password (e.g., 'wrong_password') in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page remains on login page (https://www.saucedemo.com/)
    - expect: Error message is displayed: 'Epic sadface: Username and password do not match any user in this service'
  5. Verify the error message format and visibility
    - expect: Error message is clearly visible
    - expect: Error message includes the full text about username/password mismatch
    - expect: Username and password fields retain the entered values
    - expect: Close button is available for the error message

#### 3.3. Login with blank username shows validation error

**File:** `tests/login/blank-username.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Leave the Username field empty
    - expect: Username field is empty
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page remains on login page
    - expect: Error message or validation message is displayed

#### 3.4. Login with blank password shows validation error

**File:** `tests/login/blank-password.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Leave the Password field empty
    - expect: Password field is empty
  4. Click the Login button
    - expect: Page remains on login page
    - expect: Error message or validation message is displayed

#### 3.5. Login with blank username and password shows validation error

**File:** `tests/login/blank-credentials.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Leave both Username and Password fields empty
    - expect: Username field is empty
    - expect: Password field is empty
  3. Click the Login button
    - expect: Page remains on login page
    - expect: Error message or validation message is displayed

### 4. Login with Special Test Users

**Seed:** `tests/seed.spec.ts`

#### 4.1. Login with problem_user account

**File:** `tests/login/problem-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'problem_user' in the Username field
    - expect: Username field contains 'problem_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page redirects to https://www.saucedemo.com/inventory.html
    - expect: User is successfully logged in
    - expect: Products page is displayed (this user may have intentional display issues)

#### 4.2. Login with performance_glitch_user account

**File:** `tests/login/performance-glitch-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'performance_glitch_user' in the Username field
    - expect: Username field contains 'performance_glitch_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page redirects to https://www.saucedemo.com/inventory.html
    - expect: User is successfully logged in
    - expect: Products page is displayed (note: this user may have slower page load times)

#### 4.3. Login with error_user account

**File:** `tests/login/error-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'error_user' in the Username field
    - expect: Username field contains 'error_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page redirects to https://www.saucedemo.com/inventory.html
    - expect: User is successfully logged in
    - expect: Products page is displayed (this user may show HTTP error messages)

#### 4.4. Login with visual_user account

**File:** `tests/login/visual-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'visual_user' in the Username field
    - expect: Username field contains 'visual_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the password
  4. Click the Login button
    - expect: Page redirects to https://www.saucedemo.com/inventory.html
    - expect: User is successfully logged in
    - expect: Products page is displayed (this user may have visual differences in the UI)

### 5. Login Session Management

**Seed:** `tests/seed.spec.ts`

#### 5.1. Logout from products page returns to login page

**File:** `tests/login/logout-functionality.spec.ts`

**Steps:**
  1. Login with standard_user and secret_sauce credentials
    - expect: Successfully logged in on products page
  2. Click the menu button (Open Menu) in the top-left corner
    - expect: Side menu opens
  3. Click the Logout link
    - expect: Page redirects to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: User session is ended
  4. Verify login form is empty after logout
    - expect: Username field is empty
    - expect: Password field is empty
    - expect: No error message is displayed

#### 5.2. Verify session persistence - navigating directly to inventory without login redirects to login

**File:** `tests/login/session-persistence.spec.ts`

**Steps:**
  1. Navigate directly to https://www.saucedemo.com/inventory.html without logging in
    - expect: Page redirects to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: User cannot access inventory page without authentication

#### 5.3. Verify logout clears session - cannot access inventory after logout

**File:** `tests/login/logout-clears-session.spec.ts`

**Steps:**
  1. Login with standard_user and secret_sauce credentials
    - expect: Successfully logged in on products page
  2. Open menu and click Logout
    - expect: User is logged out and redirected to login page
  3. Try to navigate directly to https://www.saucedemo.com/inventory.html
    - expect: Page redirects back to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: Session has been cleared

### 6. Login UI and Form Behavior

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify login form UI elements and layout

**File:** `tests/login/ui-elements.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: Swag Labs logo/title is visible at the top
  2. Verify Username field is visible with placeholder text
    - expect: Username field is visible
    - expect: Username field has placeholder text 'Username'
    - expect: Field is an input element
  3. Verify Password field is visible with placeholder text
    - expect: Password field is visible
    - expect: Password field has placeholder text 'Password'
    - expect: Password field is a masked input (type='password')
  4. Verify Login button is visible and properly styled
    - expect: Login button is visible
    - expect: Login button displays 'Login' text
    - expect: Button is clickable and enabled
  5. Verify information section shows accepted usernames and password
    - expect: Accepted usernames section is visible with heading
    - expect: All 6 test usernames are listed: standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user
    - expect: Password information section displays 'secret_sauce'

#### 6.2. Verify password field masks input

**File:** `tests/login/password-masking.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Click on the Password field
    - expect: Password field is focused
  3. Type 'secret_sauce' in the Password field
    - expect: Password field shows masked characters (bullets or dots)
    - expect: Actual password text is not visible

#### 6.3. Verify form fields maintain values after failed login attempt

**File:** `tests/login/form-value-retention.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'invalid_user' in Username field
    - expect: Username field contains 'invalid_user'
  3. Enter 'wrong_password' in Password field
    - expect: Password field contains the entered password
  4. Click Login button
    - expect: Error message is displayed
  5. Verify that the Username and Password fields still contain the entered values
    - expect: Username field still shows 'invalid_user'
    - expect: Password field still contains the entered password values
    - expect: User doesn't need to re-enter credentials to retry

#### 6.4. Verify error message can be dismissed

**File:** `tests/login/dismiss-error.spec.ts`

**Steps:**
  1. Navigate to login page and attempt login with invalid credentials
    - expect: Error message is displayed with close button
  2. Locate and click the close button (X icon) on the error message
    - expect: Error message is dismissed/hidden
    - expect: Form is ready for another login attempt
