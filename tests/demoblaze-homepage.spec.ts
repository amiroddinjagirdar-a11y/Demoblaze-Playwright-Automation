
import { test, expect } from '@playwright/test';

test('Demoblaze homepage should load successfully', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');

  await expect(page).toHaveTitle(/STORE/i);

  await expect(
    page.getByRole('link', { name: 'Home' })
  ).toBeVisible();

  await expect(
    page.getByRole('link', { name: 'Cart' })
  ).toBeVisible();

  await expect(
    page.getByRole('link', { name: 'Log in' })
  ).toBeVisible();
});
