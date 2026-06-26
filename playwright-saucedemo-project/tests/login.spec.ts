import { test, expect } from '../fixtures/pages.fixture';
import { users } from '../utils/test-data';

/**
 * Login is almost always the FIRST thing automated in any project,
 * because every other test depends on being logged in successfully.
 */
test.describe('Login functionality @smoke', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('valid user can log in successfully', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees a clear error message', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectErrorToContain('Sorry, this user has been locked out');
  });

  test('wrong password shows an error and does not log in', async ({ loginPage, page }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    await loginPage.expectErrorToContain('Username and password do not match');
    // Negative assertion: make sure we are still on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('empty credentials show a required-field error', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.expectErrorToContain('Username is required');
  });
});
