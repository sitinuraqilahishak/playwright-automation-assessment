import { Page, expect } from "@playwright/test";

export class CartPage{ 

    private page : Page;


    constructor(page : Page){
        this.page=page;
    }


async verifyCartTitle(){
    await expect(this.page.locator(".title")).toHaveText("Your Cart");
}

//productName bcs we see name of the product not id
async verifyProducts(productNames: string[]){
    await expect(this.page.locator(".inventory_item_name")).toContainText(productNames);
}

async clickCheckout(){
    await this.page.locator("#checkout").click();
}
}