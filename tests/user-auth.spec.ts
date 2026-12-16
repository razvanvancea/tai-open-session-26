import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('should be able to login', async ({ page }) => {
  await page.goto('https://tai-shop.razvanvancea.ro/');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('admin@admin.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//    await page.pause();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('#logout')).toContainText('Log Out');
  await expect(page.getByRole('heading', { name: 'SHOPPING CART' })).toBeVisible();
});

test('register test', async ({ page }) => {
  await page.goto('https://tai-shop.razvanvancea.ro/');
  const myRandomEmail = faker.internet.email();

  await page.locator('div').filter({ hasText: 'Welcome back Sign in to your' }).nth(4).click();
  await page.getByRole('link', { name: 'Create account' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('qwe');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('qwe');
  await page.getByRole('textbox', { name: 'Phone number' }).click();
  await page.getByRole('textbox', { name: 'Phone number' }).fill('07252302323');
  await page.getByLabel('Country').selectOption('Bahamas');
  await page.getByRole('textbox', { name: 'Email address *' }).click();
  await page.getByRole('textbox', { name: 'Email address *' }).fill(myRandomEmail);
  console.log(myRandomEmail);
  await page.getByRole('textbox', { name: 'Password *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('admin123');
  await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page.locator('#message')).toContainText('Success!');
});