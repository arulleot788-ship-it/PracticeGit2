import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the products/inventory page — shown right after login.
 * This is where users browse items and add them to the cart.
 */
export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
  }

  // Builds the "Add to cart" button locator for a specific product name.
  // Real apps rarely give every button a unique static ID — you usually
  // have to build a locator dynamically from text on the page.
  private addToCartButtonFor(productName: string): Locator {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: productName })
      .locator('button');
  }

  async addProductToCart(productName: string) {
    await this.addToCartButtonFor(productName).click();
  }

  async removeProductFromCart(productName: string) {
    await this.addToCartButtonFor(productName).click(); // becomes "Remove" after adding
  }

  async getCartCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    return Number(await this.cartBadge.textContent());
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async expectLoaded() {
    await expect(this.pageTitle).toHaveText('Products');
  }

  async getAllProductNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((p) => parseFloat(p.replace('$', '')));
  }
}
