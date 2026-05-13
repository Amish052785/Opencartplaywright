import { Page, expect, Locator } from '@playwright/test'
import { LogoutPage } from './LogoutPage';

export class MyAccountPage {

    private readonly page:Page;

    //Locators
    private readonly msgHeading: Locator;
    private readonly lnkLogout: Locator;


    //Constructor
    constructor(page:Page){
        this.page = page;

        //this.msgHeading = page.locator('h2:has-text("My Account")'); 
        this.msgHeading = page.getByRole('link', { name: 'Account',  exact: true })     
        this.lnkLogout = page.getByRole('link', { name: 'Logout' });
    }

    //Action Methods

    //Validate My Account Page is displayed
    async isMyAccountPageExists():Promise<boolean>{
        try{
            const isVisible = await this.msgHeading.isVisible();
            return isVisible;
        } catch (error){
            console.log(`Error on My Account page visibility: ${error}`)
            return false;
        }
    }

    //Click on Logout link
    async clickLogout():Promise<any>{
        try{
            await this.lnkLogout.click();
            return new LogoutPage(this.page);
        } catch (error){

            console.log(`Error while Logout ${error}`)
            return false;
        }
    }
}