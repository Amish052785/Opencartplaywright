import {test, expect} from '@playwright/test'

import { LoginPage } from '../pages/LoginPage'
import { LogoutPage } from '../pages/LogoutPage'
import { TestConfig } from '../test.config'
import { HomePage } from '../pages/HomePage'
import { MyAccountPage } from '../pages/MyAccountPage'


test('Logout Feature @master @regression @sanity', async({page})=>{


    let config: TestConfig;
    config = new TestConfig();
    await page.goto(config.appUrl);

    let homePage: HomePage;
    homePage = new HomePage(page);
    await homePage.clickMyAccount();
    await homePage.clickLogin();

    let loginPage: LoginPage;
    loginPage = new LoginPage(page);
    await loginPage.enterEmail(config.email);
    await loginPage.enterPassword(config.password);
    await loginPage.clickLoginButton();

    //await homePage.clickMyAccount();

    let myAccountPage = new MyAccountPage(page);
    let logoutPage:LogoutPage;

    logoutPage = await myAccountPage.clickLogout();
    
    //logoutPage = new LogoutPage(page);

    await logoutPage.isContinueButtonVisible();
    await logoutPage.clickContinue();

})