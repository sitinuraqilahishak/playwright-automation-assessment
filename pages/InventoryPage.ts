
import { Page, expect } from "@playwright/test";

export class InventoryPage{ 

    private page : Page;


    constructor(page : Page){
        this.page=page;
    }

async addProduct(addToCartButtonId : string){
    await this.page.locator(`#${addToCartButtonId}`).click();
}

//reusable method that can verify any cart badge number
async verifyCartBadge(count: string){
    await expect(this.page.locator(".shopping_cart_badge")).toHaveText(count);
}

async clickCart(){
    await this.page.locator(".shopping_cart_link").click();
}

async selectSortOption(option: string){
    await this.page.locator(".product_sort_container").selectOption(option);
}

async verifyPricesLowToHigh(){
    //finds all prices on the page
    const pricesText = await this.page.locator(".inventory_item_price").allTextContents();

    //remove $ bcs it's string to number
    const prices = pricesText.map(price => Number(price.replace("$",""))
);

//sort from lowest to highest number
const sortedPrices = [...prices].sort((a,b) => a-b);

//comparison
 expect(prices).toEqual(sortedPrices);
}

async verifyNamesSorted(order: "az" | "za"){
    const names = await this.page.locator(".inventory_item_name").allTextContents();

    const sortedNames = [...names].sort();

    if(order === "za"){
        sortedNames.reverse();
    }

 expect(names).toEqual(sortedNames);
}
}