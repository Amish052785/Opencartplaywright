# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginDDT.spec.ts >> Login Test with JSON Data:Invalid login
- Location: tests\LoginDDT.spec.ts:17:9

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('input-password')
    2 × waiting for" https://naveenautomationlabs.com/opencart/index.php?route=account/login" navigation to finish...
      - navigated to "https://naveenautomationlabs.com/opencart/index.php?route=account/login"

```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test'
  2  | 
  3  | export class LoginPage {
  4  | 
  5  |     private readonly page: Page;
  6  | 
  7  |     //Locators
  8  |     private readonly txtEmail: Locator;
  9  |     private readonly txtPassword: Locator;
  10 |     private readonly btnLogin: Locator;
  11 |     private readonly txtMyAccount: Locator;
  12 | 
  13 |     private readonly errMessage: Locator;
  14 | 
  15 | 
  16 |     //Constructor
  17 |     constructor(page: Page) {
  18 | 
  19 |         this.page = page;
  20 | 
  21 |         this.txtEmail = page.locator('#input-email');
  22 |         this.txtPassword = page.locator('input-password');
  23 |         this.btnLogin = page.locator('input[type="submit"]');
  24 | 
  25 |         this.txtMyAccount = page.getByText('My Account');
  26 |         this.errMessage = page.locator('div.alert.alert-danger.alert-dismissible');
  27 |     }
  28 | 
  29 |     //Actions
  30 | 
  31 |     //Enter "Email address"
  32 |     async enterEmail(email: string) {
  33 | 
  34 |         try {
  35 |             await this.txtEmail.fill(email);
  36 |         } catch (error) {
  37 |             console.log('Error occured while entering "Email Address":', `${error}`);
  38 |             throw error;
  39 |         }
  40 |     }
  41 | 
  42 |     //Enter "Password"
  43 |     async enterPassword(pwd: string) {
  44 | 
  45 |         try {
> 46 |             await this.txtPassword.fill(pwd);
     |                                    ^ Error: locator.fill: Test ended.
  47 |         } catch (error) {
  48 |             console.log('Error occured while entering "Email Password":', `${error}`);
  49 |             throw error;
  50 |         }
  51 |     }
  52 | 
  53 |     //Click "Login" Button
  54 |     async clickLoginButton() {
  55 | 
  56 |         try {
  57 |             await this.btnLogin.click();
  58 |         } catch (error) {
  59 |             console.log('Error occured while clicking "Login" Button:', `${error}`);
  60 |             throw error;
  61 |         }
  62 |     }
  63 | 
  64 |     //Error Message on invalid Login
  65 |     async getErrorMessage(){
  66 |         return (await this.errMessage.textContent());
  67 |     }
  68 | }
  69 | 
```