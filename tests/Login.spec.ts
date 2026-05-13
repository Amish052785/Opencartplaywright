import { expect, test } from '@playwright/test'

import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { TestConfig } from '../test.config'
import { MyAccountPage } from '../pages/MyAccountPage'

let loginPage: LoginPage;
let homePage: HomePage;
let myAccountPage: MyAccountPage;
let config: TestConfig;

test.beforeEach(async ({ page }) => {

    //get URL, email & password from test.config file
    config = new TestConfig();

    //Navigate to URL
    await page.goto(config.appUrl);

    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
})

test.afterEach(async ({ page }) => {
    await page.close();
})

test("Login Feature @master @regression @sanity", async () => {

    //Go to "My Account" and Click "Login"    
    await homePage.clickMyAccount();
    await homePage.clickLogin();

    //Enter Email address & Passrord and click Login Button
    await loginPage.enterEmail(config.email);
    await loginPage.enterPassword(config.password);
    await loginPage.clickLoginButton();

    //Validate "My Account" page displayed after successful Login
    const isLoggedIn = await myAccountPage.isMyAccountPageExists()
    expect(isLoggedIn).toBeTruthy();
})