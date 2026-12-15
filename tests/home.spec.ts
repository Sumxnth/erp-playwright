import{test,expect} from '@playwright/test'
test('already logged in', async ({ page }) => {
 await page.goto('/app');
   await expect(page).not.toHaveURL(/login/);

})