
import { test } from '@playwright/test';
import { PlaceOrderPage } from '../pages/PlaceOrderPage';

test('User should place an order successfully', async ({ page }) => {
  const orderPage = new PlaceOrderPage(page);

  await orderPage.openCart();
  await orderPage.placeOrder();
});
