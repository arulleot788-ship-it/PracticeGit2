import { test, expect } from '../fixtures/pages.fixture';
import { users, products } from '../utils/test-data';

test.describe('Cart functionality @regression', () => {
  // beforeEach runs before EVERY test in this file — this is how real
  // frameworks avoid repeating the same 3 lines of login code 10 times.
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('adding a product updates the cart badge count', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    expect(await inventoryPage.getCartCount()).toBe(1);
  });

  test('adding multiple products updates the count correctly', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
    await inventoryPage.addProductToCart(products.boltTshirt);
    expect(await inventoryPage.getCartCount()).toBe(3);
  });

  test('removing a product decreases the cart count', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
    await inventoryPage.removeProductFromCart(products.backpack);
    expect(await inventoryPage.getCartCount()).toBe(1);
  });

  test('cart page shows the exact product that was added', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.bikeLight);
    await inventoryPage.goToCart();
    await cartPage.expectProductInCart(products.bikeLight);
    expect(await cartPage.getItemCount()).toBe(1);
  });

  test('products can be sorted from low to high price', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getAllProductPrices();
    const sortedCopy = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedCopy);
  });
});
