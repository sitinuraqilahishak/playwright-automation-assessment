import { Page, expect } from "@playwright/test";

export class CompletePage{ 

    private page : Page;


    constructor(page : Page){
        this.page=page;
    }

    async verifyCompleteTitle(){
        await expect(this.page.locator(".title")).toHaveText("Checkout: Complete!");
    }

    async verifySuccessMessage(){
        await expect(this.page.locator(".complete-header")).toHaveText("Thank you for your order!");
    }

}