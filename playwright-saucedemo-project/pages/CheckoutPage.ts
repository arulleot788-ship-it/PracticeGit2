import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * SauceDemo's checkout is a 3-step wizard:
 *  Step 1: enter name/zip  -> Step 2: review order -> Step 3: confirmation
 * Modeling all three steps in one Page Object is a common, practical choice
 * when the steps are tightly coupled and share the same URL pattern.
 */
export class CheckoutPage extends BasePage {
  // Step 1 - information form
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly zipCodeInput: Locator;
  readonly continueButton: Locator;

  // Step 2 - overview
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  // Step 3 - confirmation
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.zipCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');

    this.itemTotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');

    this.completeHeader = page.locator('.complete-header');
  }

  async fillShippingInfo(firstName: string, lastName: string, zip: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zip);
    await this.continueButton.click();
  }

  async getTotalPrice(): Promise<number> {
    const text = await this.totalLabel.textContent(); // e.g. "Total: $32.39"
    return parseFloat(text?.split('$')[1] ?? '0');
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async expectOrderComplete() {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
