import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';



test('Validate Login Flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.clickOnLoginViaUsername();
    await loginPage.enterUserNameAndPassword();
    await loginPage.clickOnLoginButton();
    await loginPage.validateLoginSuccess();
});

