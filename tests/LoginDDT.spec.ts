//Data Driven Login Test using JSON and CSV

import {expect, test} from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { MyAccountPage } from '../pages/MyAccountPage'
import { DataProvider} from '../utils/dataProvider'
import { TestConfig } from '../test.config'

//Load JSON test data
const jsonPath="testdata/logindata.json";
const jsonTestData = DataProvider.getTestDataFromJSON(jsonPath);

for(let data of jsonTestData)
{

    test(`Login Test with JSON Data:${data.testName}`, async({page})=>{

        //retrieve JSON Data
        console.log(data);
        console.log(data.email, data.password);

        //navigate to URL
        const config = new TestConfig();
        const URL = config.appUrl;
        await page.goto(URL);

        //click on Login 
        const homePage = new HomePage(page);
        homePage.clickMyAccount();
        homePage.clickLogin();

        //Login
        const loginPage = new LoginPage(page);
        await loginPage.enterEmail(data.email);
        await loginPage.enterPassword(data.password);
        loginPage.clickLoginButton();

        //verify "My Account" page is displayed if login successful else Error message displayed

        if(data.expected.toLowerCase()==='success')
        {
            const myAccountPage = new MyAccountPage(page);
            const isLoggedIn = await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();
        }
        else
        {
            const errMsg = await loginPage.getErrorMessage();
            expect(errMsg).toBe(' Warning: No match for E-Mail Address and/or Password.')
        }
    })
}