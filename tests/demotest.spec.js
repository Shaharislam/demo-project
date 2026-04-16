const { test, expect } = require('@playwright/test');

test('Click Sign In and verify login form', async ({ page }) => {

  // Step 1: Go to website
  await page.goto('https://qabrains.com/');

  // Step 2: Click "Sign In" button/text
  //await page.getByText('Sign In').click();
  //await page.getByRole('button', { name: 'Sign In' }).click();
  await page.locator('//*[@id="navbar-nav"]/div[2]/button').click();
// Optional wait after Sign In click (if UI is slow)
  await page.waitForTimeout(1000);
  // Step 3: Assertion (verify Sign In page/content is visible)
  await expect(page.locator('h4.form-caption')).toHaveText('Sign In');

  // Optional extra assertion (description text check)
  await expect(page.locator('p.form-desc')).toContainText(
    'Join to create, share and engage'
  );
// Step 4: Scroll to bottom (where Sign up is located)
  await page.mouse.wheel(0, 1000);

  // Alternative better method:
  // await page.locator('text=Sign up').scrollIntoViewIfNeeded();

  // Step 5: Click "Sign up"
  await page.getByRole('link', { name: 'Sign up' }).click();
    // Step 6: Wait for navigation
  //await page.waitForLoadState('networkidle');

  // Step 7: Assertion for Sign up page
  await expect(page).toHaveURL(/signup/);
  await expect(page.locator('h4.form-caption')).toHaveText('Sign Up');
  await expect(page.locator('p.form-desc')).toContainText(
  'Join to create, share and engage'
);
});