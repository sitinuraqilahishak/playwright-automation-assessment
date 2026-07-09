import { test as base } from "@playwright/test";

import {LoginPage} from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { OverviewPage } from "../pages/OverviewPage";
import { CompletePage } from "../pages/CompletePage";
import { AntDesignFormPage } from "../pages/AntDesignFormPage";

//tell ts what PO fixture will provide & exist
    type Pages = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    overviewPage: OverviewPage;
    completePage: CompletePage;
    //forpart3
    antDesignFormPage: AntDesignFormPage;
};

//creates reusable PO
export const test = base.extend<Pages>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({page}, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({page}, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({page}, use) =>{
        await use(new CheckoutPage(page));
    },

    completePage: async ({page}, use) =>{
        await use(new CompletePage(page));
    },

    overviewPage: async ({page}, use) =>{
        await use(new OverviewPage(page));
    },

    //for part 3
    antDesignFormPage: async ({ page }, use) => {
    await use(new AntDesignFormPage(page));
},
});




