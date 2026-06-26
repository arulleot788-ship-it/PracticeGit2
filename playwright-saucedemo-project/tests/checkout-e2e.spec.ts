import { test, expect } from '../fixtures/pages.fixture';
import { users, products, checkoutInfo } from '../utils/test-data';

/**
 * This is the kind of test that represents real business value:
 * a full user journey from login to order confirmation, exactly
 * how a real customer would use the site. These "happy path" E2E
 * tests are usually the FIRST ones automated in any project, and
 * the ones that run on every single build before a release.
 */
test.describe('End-to-end checkout journey @regression @e2e', () => {
  test('user can log in, add products, and complete checkout', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // Step 1: Login
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();

    // Step 2: Add products to cart
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
    expect(await inventoryPage.getCartCount()).toBe(2);

    // Step 3: Go to cart and verify items
    await inventoryPage.goToCart();
    await cartPage.expectProductInCart(products.backpack);
    await cartPage.expectProductInCart(products.bikeLight);
    expect(await cartPage.getItemCount()).toBe(2);

    // Step 4: Proceed to checkout
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo(
      checkoutInfo.valid.firstName,
      checkoutInfo.valid.lastName,
      checkoutInfo.valid.zip
    );

    // Step 5: Verify the price summary makes sense (sanity check, not just "is visible")
    const total = await checkoutPage.getTotalPrice();
    expect(total).toBeGreaterThan(0);

    // Step 6: Finish the order
    await checkoutPage.finishOrder();

    // Step 7: Confirm the order completed successfully
    await checkoutPage.expectOrderComplete();
  });
});
