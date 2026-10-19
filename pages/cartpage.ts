
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly samsungGalaxyS6: Locator;
  readonly addToCartButton: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.samsungGalaxyS6 = page.getByRole('link', {
      name: 'Samsung galaxy s6',
    });
    this.addToCartButton = page.getByRole('link', {
      name: 'Add to cart',
    });
      this.cartLink = page.locator('#cartur');
  }

  async openProduct() {
    await this.page.goto('https://www.demoblaze.com/');
    await this.samsungGalaxyS6.click();
    await expect(this.addToCartButton).toBeVisible();
  }

  async addProductToCart() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCartButton.click();

    const dialog = await dialogPromise;
    console.log('Cart alert:', dialog.message());
    await dialog.accept();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
