import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
 await page.goto('https://tai-shop.razvanvancea.ro/');
});

test('place order test @debug', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Email Address' }).fill('admin@admin.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'ADD TO CART' }).nth(1).click();
  await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
  await page.getByRole('textbox', { name: 'Phone Number *' }).fill('0720000000');
  await page.getByRole('textbox', { name: 'Street Address *' }).fill('asd');
  await page.getByRole('textbox', { name: 'City *' }).fill('bucuresti');
  await page.locator('#countries_dropdown_menu').selectOption('Barbados');
  await page.getByRole('radio', { name: 'Online Payment' }).check();
  await expect(page.locator('#shippingForm')).toContainText('Apply');
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.getByRole('textbox', { name: 'Cardholder Name *' }).fill('john  doe');
  await page.getByRole('textbox', { name: 'Card Number *' }).fill('1231 2312 3123 2323');
  await page.getByRole('textbox', { name: 'Expiry Date *' }).fill('12/30');
  await page.getByRole('textbox', { name: 'CVV *' }).fill('123');
  await page.getByText('Back Complete Payment').click();
  await page.getByRole('button', { name: 'Complete Payment' }).click();
  await expect(page.getByRole('heading', { name: 'Order Confirmed!' })).toBeVisible();
});