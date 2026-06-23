import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckBoxPage extends BasePage {
  readonly resultBox: Locator;
  readonly tree: Locator;

  constructor(page: Page) {
    super(page);
    this.resultBox = page.locator('#result');
    this.tree = page.getByRole('tree');
  }

  async open(): Promise<void> {
    await this.goto('/checkbox');
  }

  treeItem(label: string): Locator {
    return this.tree.getByRole('treeitem').filter({ hasText: label }).first();
  }

  async expandTreeItem(label: string): Promise<void> {
    const item = this.treeItem(label);
    await item.waitFor({ state: 'visible' });

    const isExpanded = await item.getAttribute('aria-expanded');
    if (isExpanded === 'true') {
      return;
    }

    const switcher = item.locator('.rc-tree-switcher');
    if (await switcher.isVisible().catch(() => false)) {
      await switcher.click();
      await item.waitFor({ state: 'attached' });
    }
  }

  async selectTreeItem(label: string): Promise<void> {
    const item = this.treeItem(label);
    await item.locator('.rc-tree-checkbox').click();
  }

  async selectCheckboxes(labels: string[]): Promise<void> {
    for (const label of labels) {
      await this.selectTreeItem(label);
    }
  }
}