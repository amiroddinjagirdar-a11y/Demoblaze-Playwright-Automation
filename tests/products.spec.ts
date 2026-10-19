
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Demoblaze product categories should be visible', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.verifyCategories();
});

test('User should be able to open a product', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.openSamsungGalaxyS6();

  await expect(
    page.getByRole('heading', {
      name: 'Samsung galaxy s6',
      exact: true,
    })
  ).toBeVisible();
});
