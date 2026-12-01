
const { test, expect } = require('@playwright/test');
const fs = require('fs');

const testdatapath = 'testdata/data.json';
const testData = JSON.parse(fs.readFileSync(testdatapath, 'utf8'));

for (const user of testData) {
  test(`Login with user ${user.username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', user.username);
    await page.fill('#password', user.password);
    await page.click('#login-button');

    if (user.expectedOutcome === 'successful login') {

      
      await expect(page).toHaveURL(
        'https://www.saucedemo.com/inventory.html'
      );

      await expect(
        page.getByText('Products', { exact: true })
      ).toBeVisible();

    } else {
      await expect(
        page.locator("//h3[contains(text(),'Epic sadface: Username and password do not match any user in this service')]")
      ).toBeVisible();

    }
  });
}
