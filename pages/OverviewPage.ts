import { Page, expect } from "@playwright/test";

export class OverviewPage{ 

    private page : Page;


    constructor(page : Page){
        this.page=page;
    }

    async verifyOverviewTitle(){
        await expect(this.page.locator(".title")).toHaveText("Checkout: Overview");
    }

    //use string bcs the hint is .toHaveText
    async verifyItemTotal(itemTotal: string){
        await expect(this.page.locator(".summary_subtotal_label")).toHaveText(itemTotal);
    }

    async verifyTax(tax: string){
        await expect(this.page.locator(".summary_tax_label")).toHaveText(tax);
    }

    async verifyTotal(total: string){
        await expect(this.page.locator(".summary_total_label")).toHaveText(total);
    }

    async clickFinish(){
        await this.page.locator("#finish").click();
    }
}