import { Page, Locator, expect } from '@playwright/test';
import HomePage from './HomePage';

export class LoginPage {
    readonly page: Page;
    readonly navegateToLoginPageLocator: Locator;
    readonly loginViaUn: Locator;
    readonly unLocator: Locator;
    readonly pwLocator: Locator;
    readonly loginBtnLocator: Locator;
    readonly homePagePopupLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.navegateToLoginPageLocator = page.getByRole('button', { name: 'Login' });
        this.loginViaUn = page.getByLabel('Login via Username');
        this.unLocator = page.getByRole('textbox', { name: 'username' });
        this.pwLocator = page.getByRole('textbox', { name: 'password' });
        this.loginBtnLocator = page.locator(`//button[@type='submit']`);
        this.homePagePopupLocator = page.getByText(`We've Updated Our Terms & Privacy Policy`);
    }


    async navigateToLoginPage() {
        await this.page.goto('/');
        await this.page.waitForLoadState();
        await this.navegateToLoginPageLocator.click();
        await this.page.waitForLoadState();
    }



    async clickOnLoginViaUsername() {
        await this.loginViaUn.check();
    }
    async enterUserNameAndPassword() {
        await this.unLocator.fill('shalan@gmail.com');
        await this.pwLocator.fill('Shalan@1976');
    }

    async clickOnLoginButton() {

        await this.loginBtnLocator
            .click()
            .catch((error) => {
                console.log(`Login Error: ${error}`);
                throw error;
            });

        await this.page.waitForLoadState();

    }

    async validateLoginSuccess() {
        await expect(this.homePagePopupLocator).toBeVisible();
    }
}