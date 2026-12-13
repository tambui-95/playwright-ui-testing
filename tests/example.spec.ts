import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
test.beforeEach('has title', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');
});
test('User-visible locators', async({page}) => {
 await page.getByRole('button',{name:'Sign in'}).first().click()
 await page.getByRole('textbox',{name:'Email'}).first().fill('tam_bui@datahouse.com')
 await page.getByLabel('Email').first().fill('tam_bui+1@datahouse.com')
});