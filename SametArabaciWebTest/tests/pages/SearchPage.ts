import { Page } from '@playwright/test';

export class SearchPage {
  constructor(private page: Page) {}

  async gotoSearchResult(queryEncodedUrl: string) {
    await this.page.goto(queryEncodedUrl);
  }

  async applyFilters() {
    await this.page.locator('label').filter({ hasText: /^Erkek$/ }).click();
    await this.page.locator('label').filter({ hasText: 'Beyaz' }).click();
    await this.page.locator('label').filter({ hasText: /^42$/ }).click();

    await this.page.getByRole('textbox', { name: 'En az' }).fill('3000');
    await this.page.getByRole('textbox', { name: 'En çok' }).fill('5000');
    await this.page.getByRole('button', { name: 'Filtrele' }).click();
  }

  async openFirstProductPopup() {
    const popupPromise = this.page.waitForEvent('popup');
    await this.page.locator('#i0').getByRole('link').first().click();
    return await popupPromise;
  }
}