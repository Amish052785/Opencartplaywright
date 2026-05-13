# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logout.spec.ts >> Logout Feature @master @regression @sanity
- Location: tests\Logout.spec.ts:10:5

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByText('Continue')

```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test'
  2  | import { HomePage } from './HomePage';
  3  | 
  4  | export class LogoutPage {
  5  | 
  6  |     private page:Page;
  7  | 
  8  |     //Locators
  9  |     private readonly btnContinue:Locator;
  10 | 
  11 | 
  12 | 
  13 |     //Constructor
  14 |     constructor(page:Page){
  15 |         this.page=page;
  16 | 
  17 |         this.btnContinue = page.getByText('Continue');
  18 | 
  19 |         //page.getByRole('link', { name: 'Logout' })
  20 |     }
  21 | 
  22 |     //Action Methods
  23 | 
  24 |     //Verify if the Continue Button is visible
  25 |     //Returns True if Button is Visible else Returns False
  26 |     async isContinueButtonVisible(): Promise<boolean>{
  27 |        return await this.btnContinue.isVisible();
  28 |     }
  29 | 
  30 |     //Click Continue Button
  31 |     //Returns Instance of HomePage
  32 |     async clickContinue():Promise<HomePage>{
> 33 |             await this.btnContinue.click();
     |                                    ^ Error: locator.click: Test ended.
  34 |             return new HomePage(this.page);
  35 |     }
  36 | }
  37 | 
```