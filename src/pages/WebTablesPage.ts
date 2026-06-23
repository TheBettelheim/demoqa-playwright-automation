import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface TableRecord {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
  salary: string;
  department: string;
}

export class WebTablesPage extends BasePage {
  readonly addButton: Locator;
  readonly searchBox: Locator;
  readonly submitButton: Locator;
  readonly tableRows: Locator;
  readonly modal: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchBox = page.getByPlaceholder('Type to search');
    this.submitButton = page.locator('#submit');
    this.tableRows = page.locator('tbody tr');
    this.modal = page.locator('.modal-content');
  }

  async open(): Promise<void> {
    await this.goto('/webtables');
  }

  async addRecord(record: TableRecord): Promise<void> {
    await this.clickAndWait(this.addButton);
    await this.modal.waitFor({ state: 'visible' });

    await this.page.locator('#firstName').fill(record.firstName);
    await this.page.locator('#lastName').fill(record.lastName);
    await this.page.locator('#userEmail').fill(record.email);
    await this.page.locator('#age').fill(record.age);
    await this.page.locator('#salary').fill(record.salary);
    await this.page.locator('#department').fill(record.department);

    await this.clickAndWait(this.submitButton);
    await this.modal.waitFor({ state: 'hidden' });
  }

  async search(query: string): Promise<void> {
    await this.searchBox.fill(query);
  }

  rowByEmail(email: string): Locator {
    return this.page.locator('tbody tr', { hasText: email });
  }
}