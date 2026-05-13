import { Page, expect, Locator } from '@playwright/test'
import { HomePage } from './HomePage';

export class LogoutPage {

    private page:Page;

    //Locators
    private readonly btnContinue:Locator;



    //Constructor
    constructor(page:Page){
        this.page=page;

        this.btnContinue = page.getByText('Continue');

        //page.getByRole('link', { name: 'Logout' })
    }

    //Action Methods

    //Verify if the Continue Button is visible
    //Returns True if Button is Visible else Returns False
    async isContinueButtonVisible(): Promise<boolean>{
       return await this.btnContinue.isVisible();
    }

    //Click Continue Button
    //Returns Instance of HomePage
    async clickContinue():Promise<HomePage>{
            await this.btnContinue.click();
            return new HomePage(this.page);
    }
}
