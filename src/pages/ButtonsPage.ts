import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ButtonsPage extends BasePage {
  readonly doubleClickButton: Locator;
  readonly rightClickButton: Locator;
  readonly clickMeButton: Locator;
  readonly outputText: Locator;

  constructor(page: Page) {
    super(page);
    this.doubleClickButton = page.locator('#doubleClickBtn');
    this.rightClickButton = page.locator('#rightClickBtn');
    this.clickMeButton = page.locator('button', { hasText: 'Click Me' }).last();
    this.outputText = page.locator('#doubleClickMessage, #rightClickMessage, #dynamicClickMessage');
  }

  async open(): Promise<void> {
    await this.goto('/buttons');
  }

  async doubleClick(): Promise<void> {
    await this.doubleClickButton.dblclick();
  }

  async rightClick(): Promise<void> {
    await this.rightClickButton.click({ button: 'right' });
  }

  async singleClick(): Promise<void> {
    await this.clickAndWait(this.clickMeButton);
  }
}