import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.dismissAds();
  }

  async dismissAds(): Promise<void> {
    const adSelectors = ['#fixedban', '#close-fixedban', '.fc-dialog-overlay', '.fc-consent-root'];

    for (const selector of adSelectors) {
      const element = this.page.locator(selector).first();
      if (await element.isVisible().catch(() => false)) {
        await element.evaluate((node) => node.remove()).catch(() => undefined);
      }
    }

    await this.page.evaluate(() => {
      document.querySelectorAll('iframe[id^="google_ads"], iframe[src*="doubleclick"]').forEach((frame) => {
        frame.remove();
      });
    });
  }

  protected async clickAndWait(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }
}