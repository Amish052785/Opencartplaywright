import { Page, expect, Locator } from '@playwright/test'

export class HomePage {

    private readonly page: Page;

    //Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearchBox: Locator;
    private readonly btnSearch: Locator;
    


    //Constructor
    constructor(page: Page) {
        this.page = page;

        this.lnkMyAccount = page.locator('.caret');
        this.lnkRegister = page.getByRole('link', { name: 'Register' });
        this.lnkLogin = page.getByRole('link', { name: 'Login' });
        this.txtSearchBox = page.getByPlaceholder('Search');
        this.btnSearch = page.getByRole('button');

    }

    //Action Methods

    //Check if HomePage exists
    async isHomePageExists() {
        let title: string = await this.page.title();

        if (title) {
            return true;
        }
        return false;
    }


    //Click "My Account" Link
    async clickMyAccount() {

        try {
            await this.lnkMyAccount.click();
        } catch (error) {
            console.log('Error occured while clicking "My Account":', `${error}`);
            throw error;
        }
    }

    //Click "Login" Link
    async clickLogin() {

        try {
            await this.lnkLogin.click();
        } catch (error) {
            console.log('Error occured while clicking "Logil":', `${error}`);
            throw error;
        }
    }


    //Click "Register" Link
    async clickRegister() {

        try {
            await this.lnkRegister.click();
        } catch (error) {
            console.log('Error occured while clicking "Register":', `${error}`);
            throw error;
        }
    }

    //Enter Product in the Search Box
    async enterProductName() {
        try {
            await this.txtSearchBox.clear();
            await this.txtSearchBox.fill("");
        } catch (error) {
            console.log('Error occured while entering product', `${error}`);
            throw error;
        }
    }

    //Click Search button
    async clickSearch() {
        try {
            await this.btnSearch.click();
        } catch (error) {
            console.log('Error occured while clicking "Search Button":', `${error}`);
            throw error;
        }
    }

}