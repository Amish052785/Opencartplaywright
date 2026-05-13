import { Page, expect, Locator } from '@playwright/test'

export class RegistrationPage {

    //Locators
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtPhone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPolity: Locator;
    private readonly btnContinue: Locator;
    private readonly msgConfirmation: Locator;


    //Constructor
    constructor(page: Page) {
        this.txtFirstName = page.locator("#input-firstname");
        this.txtLastName = page.locator("#input-lastname");
        this.txtEmail = page.locator("#input-email");
        this.txtPhone = page.locator("#input-telephone");
        this.txtPassword = page.locator("#input-password");
        this.txtConfirmPassword = page.locator("#input-confirm");
        this.chkPolity = page.locator("input[value='1'][name='agree']");
        this.btnContinue = page.locator("input[value='Continue']");
        this.msgConfirmation = page.locator('h1:has-text("Your Account Has Been Created!")')
    }


    //Action Methods

    //Sets First name
    async setFirstName(fname: string): Promise<void> {
        await this.txtFirstName.fill(fname);
    }

    //Sets Last name
    async setLastName(lname: string): Promise<void> {
        await this.txtLastName.fill(lname);
    }

    //Sets Email name
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    //Sets Phone
    async setPhone(phone: string): Promise<void> {
        await this.txtPhone.fill(phone);
    }

    //Sets Password
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    //Sets Confirm Password
    async setConfirmPassword(password: string): Promise<void> {
        await this.txtConfirmPassword.fill(password);
    }

    //Sets Policy
    async setPolicy(): Promise<void> {
        await this.chkPolity.check();
    }

    //Click Continue
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }

    //Validate Confirmation Message

    async getConfirmationMsg(): Promise<string> {
        return await this.msgConfirmation.textContent() ?? '';
    }



    //Complete Registration

    async completeRegistration(userData: {

        firstName: string;
        lastname: string;
        email: string;
        phone: string;
        password: string;
    }): Promise <void> {

        await this.setFirstName(userData.firstName);
        await this.setLastName(userData.lastname);
        await this.setEmail(userData.email);
        await this.setPhone(userData.phone);
        await this.setPassword(userData.password);
        await this.setConfirmPassword(userData.password)
        await this.setPolicy();

    }
}