import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type PagesFixtures = { 
  
    loginPage: LoginPage;
};

export const test = base.extend<PagesFixtures>({
 

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});

export const expect = test.expect;//why is this line needed?
// It allows us to use 'expect' in our test files with the same configuration as the base test.
