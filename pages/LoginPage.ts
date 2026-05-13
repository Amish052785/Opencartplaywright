import { Page, expect, Locator } from '@playwright/test'

export class LoginPage {

    private readonly page: Page;

    //Locators
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly txtMyAccount: Locator;

    private readonly errMessage: Locator;


    //Constructor
    constructor(page: Page) {

        this.page = page;

        this.txtEmail = page.locator('#input-email');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('input[type="submit"]');

        this.txtMyAccount = page.getByText('My Account');
        this.errMessage = page.locator('.alert.alert-danger.alert-dismissible');
    }

    //Actions

    //Enter "Email address"
    async enterEmail(email: string) {

        try {
            await this.txtEmail.fill(email);
        } catch (error) {
            console.log('Error occured while entering "Email Address":', `${error}`);
            throw error;
        }
    }

    //Enter "Password"
    async enterPassword(pwd: string) {

        try {
            await this.txtPassword.fill(pwd);
        } catch (error) {
            console.log('Error occured while entering "Email Password":', `${error}`);
            throw error;
        }
    }

    //Click "Login" Button
    async clickLoginButton() {

        try {
            await this.btnLogin.click();
        } catch (error) {
            console.log('Error occured while clicking "Login" Button:', `${error}`);
            throw error;
        }
    }

    //Error Message on invalid Login
    async getErrorMessage():Promise<null | string>{
        return (this.errMessage.textContent());
    }
}
