
import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';

test('User should add a product to cart', async ({ page }) => {
  const cartPage = new CartPage(page);

  await cartPage.openProduct();
  await cartPage.addProductToCart();
  await cartPage.openCart();

  await expect(
    page.getByRole('cell', { name: 'Samsung galaxy s6' })
  ).toBeVisible();
});
