
import { Page, Locator, expect } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly signupLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.usernameInput = page.locator('#sign-username');
    this.passwordInput = page.locator('#sign-password');
    this.signupButton = page.getByRole('button', {
      name: 'Sign up',
      exact: true,
    });
  }

  async open() {
    await this.page.goto('https://www.demoblaze.com/');
    await this.signupLink.click();
    await expect(this.usernameInput).toBeVisible();
  }

  async signup(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signupButton.click();
  }
}
