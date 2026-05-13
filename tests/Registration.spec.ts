/*

Steps:
1) navigate to the URL
2) go to "My Account" and click "Registration"
3) fill in registration details with random Data
4) agree to Privacy Policy ans submit the Form
5) validate the confirmation message

*/

import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { RegistrationPage } from '../pages/RegistrationPage'
import { randomDataUtil } from '../utils/randomDataGenerator'
import { TestConfig } from '../test.config'
import { beforeEach } from 'node:test'

let homePage: HomePage;
let registrationPage: RegistrationPage;

test.beforeEach(async ({ page }) => {
    //Navigate to URL
    const config = new TestConfig();
    await page.goto(config.appUrl);

    homePage = new HomePage(page);
    registrationPage = new RegistrationPage(page);
})


test.afterEach(async ({ page }) => {
    await page.close();
})

test('Registration Feature @master @regression @sanity', async () => {

    //Go To "My Account" and Click on "Register"
    await homePage.clickMyAccount();
    await homePage.clickRegister();

    //Fill Registration Details
    await registrationPage.setFirstName(randomDataUtil.getFirstName());
    await registrationPage.setLastName(randomDataUtil.getLastName());
    await registrationPage.setEmail(randomDataUtil.getEmail());
    await registrationPage.setPhone(randomDataUtil.getPhone());

    const pwd = randomDataUtil.getPassword();
    await registrationPage.setPassword(pwd);
    await registrationPage.setConfirmPassword(pwd);

    await registrationPage.setPolicy();
    await registrationPage.clickContinue();

    //Validate the Confirmation message
    const confirmationMessage = await registrationPage.getConfirmationMsg();
    expect(confirmationMessage).toContain('Your Account Has Been Created!');

})