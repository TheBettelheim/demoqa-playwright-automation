import { test, expect } from '@playwright/test';
import { WebTablesPage } from '../src/pages/WebTablesPage';
import { tableRecord } from '../src/fixtures/testData';

test.describe('Web Tables', () => {
  test('should add a new record to the table', async ({ page }) => {
    const webTablesPage = new WebTablesPage(page);

    await webTablesPage.open();
    await webTablesPage.addRecord(tableRecord);

    const row = webTablesPage.rowByEmail(tableRecord.email);
    await expect(row).toBeVisible();
    await expect(row).toContainText(tableRecord.firstName);
    await expect(row).toContainText(tableRecord.lastName);
    await expect(row).toContainText(tableRecord.department);
  });

  test('should filter table rows by search query', async ({ page }) => {
    const webTablesPage = new WebTablesPage(page);

    await webTablesPage.open();
    await webTablesPage.search('Cierra');

    await expect(webTablesPage.tableRows).toHaveCount(1);
    await expect(webTablesPage.tableRows.first()).toContainText('Cierra');
    await expect(webTablesPage.tableRows.first()).toContainText('Vega');
  });
});