import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.hepsiburada.com/');
  }

  async acceptCookies() {
    await this.page.getByRole('button', { name: 'Kabul et' }).click();
  }

  async focusSearch() {
    await this.page.locator('.initialComponent-hk7c_9tvgJ8ELzRuGJwC').click();
  }

  async search(query: string) {
    const input = this.page.locator('[data-test-id="search-bar-input"]');
    await input.fill(query);
    await input.press('Enter');
  }
}