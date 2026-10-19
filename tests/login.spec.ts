
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login modal should display username and password fields', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('Invalid login should show an error alert', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  const dialogPromise = page.waitForEvent('dialog');

  await loginPage.login(
    'invalid_user_12345',
    'wrong_password_12345'
  );

  const dialog = await dialogPromise;

  console.log('Login error message:', dialog.message());

  await expect(dialog.message()).toContain('User does not exist');

  await dialog.accept();
});
