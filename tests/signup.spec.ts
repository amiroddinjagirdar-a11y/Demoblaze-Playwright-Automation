
import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test('Signup modal should display username and password fields', async ({ page }) => {
  const signupPage = new SignupPage(page);

  await signupPage.open();

  await expect(signupPage.usernameInput).toBeVisible();
  await expect(signupPage.passwordInput).toBeVisible();
  await expect(signupPage.signupButton).toBeVisible();
});
