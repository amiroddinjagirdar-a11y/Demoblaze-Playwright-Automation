
import { Page, Locator, expect } from '@playwright/test';

export class PlaceOrderPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly placeOrderButton: Locator;
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('#cartur');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.confirmationMessage = page.locator('.sweet-alert h2');
  }

  async openCart() {
    await this.page.goto('https://www.demoblaze.com/cart.html');
    await expect(this.placeOrderButton).toBeVisible();
  }

  async placeOrder() {
    await this.placeOrderButton.click();

    await this.nameInput.fill('Test User');
    await this.countryInput.fill('India');
    await this.cityInput.fill('Bengaluru');
    await this.cardInput.fill('4111111111111111');
    await this.monthInput.fill('October');
    await this.yearInput.fill('2027');

    await this.purchaseButton.click();
    await expect(this.confirmationMessage).toContainText('Thank you for your purchase!');
  }
}