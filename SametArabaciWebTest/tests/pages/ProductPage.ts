import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async addToCart() {
    await this.page.locator('[data-test-id="addToCart"]').click({ force: true });
    await this.page.waitForTimeout(800);
  }

  async goToCart() {
    await this.page.getByRole('link', { name: 'Sepetim' }).click();
  }
}