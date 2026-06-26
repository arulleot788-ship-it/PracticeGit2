import { Page } from '@playwright/test';

/**
 * BasePage holds logic that is common to EVERY page in the app
 * (waiting helpers, generic navigation, shared utilities).
 * Every other Page Object extends this class instead of repeating code.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async waitForUrl(urlPart: string) {
    await this.page.waitForURL(`**/${urlPart}`);
  }
}
