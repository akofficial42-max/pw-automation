import { test } from '../fixtures/pagesFixtures';

test('Validate Login Flow',{tag:['@smoke']}, async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.clickOnLoginViaUsername();
    await loginPage.enterUserNameAndPassword();
    await loginPage.clickOnLoginButton();
    await loginPage.validateLoginSuccess();
});

