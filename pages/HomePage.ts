
import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly monitorsCategory: Locator;
  readonly samsungGalaxyS6: Locator;

  constructor(page: Page) {
    this.page = page;
    this.phonesCategory = page.getByText('Phones', { exact: true });
    this.laptopsCategory = page.getByText('Laptops', { exact: true });
    this.monitorsCategory = page.getByText('Monitors', { exact: true });
    this.samsungGalaxyS6 = page.getByRole('link', {
      name: 'Samsung galaxy s6',
    });
  }

  async open() {
    await this.page.goto('https://www.demoblaze.com/');
  }

  async verifyCategories() {
    await expect(this.phonesCategory).toBeVisible();
    await expect(this.laptopsCategory).toBeVisible();
    await expect(this.monitorsCategory).toBeVisible();
  }

  async openSamsungGalaxyS6() {
    await expect(this.samsungGalaxyS6).toBeVisible();
    await this.samsungGalaxyS6.click();
  }
}
