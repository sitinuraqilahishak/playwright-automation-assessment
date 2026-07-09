import { Page, expect } from "@playwright/test";

export class CheckoutPage{ 

    private page : Page;


    constructor(page : Page){
        this.page=page;
    }

async verifyCheckoutTitle(){
    await expect(this.page.locator(".title")).toHaveText("Checkout: Your Information");
}

async clickContinue(){
    await this.page.locator("#continue").click();
}

async verifyErrorMessage(){
    await expect(this.page.locator('[data-test="error"]')).toHaveText("Error: First Name is required");
}

//postal not use number bcs there's no calculation
async fillInformation(firstName: string , lastName: string, postalCode: string){
    await this.page.locator("#first-name").fill(firstName);

    await this.page.locator("#last-name").fill(lastName);

    await this.page.locator("#postal-code").fill(postalCode);

}
}