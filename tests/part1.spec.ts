import { expect } from "@playwright/test";
import {test} from "../fixtures/pages";
import { users } from "../utils/users";

test("Part 1 - SauceDemo checkout flow", async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    completePage,
    overviewPage,
}) => {

    await loginPage.goto();

    await loginPage.login(
        users.standard.username,
        users.standard.password
    );

    await loginPage.verifyLoginSuccess();

    //go for inventory test
    await inventoryPage.addProduct(
        "add-to-cart-sauce-labs-bolt-t-shirt"
    );

    await inventoryPage.addProduct(
        "add-to-cart-sauce-labs-fleece-jacket"
    );

    await inventoryPage.addProduct(
        "add-to-cart-sauce-labs-onesie"
    );

    await inventoryPage.verifyCartBadge("3")

    await inventoryPage.clickCart();

    //test cart page
    await cartPage.verifyCartTitle();

    await cartPage.verifyProducts([
        "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Fleece Jacket",
        "Sauce Labs Onesie"
    ]);

    await cartPage.clickCheckout();

    //test checkout page
    await checkoutPage.verifyCheckoutTitle();

    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage();

    await checkoutPage.fillInformation(
        "Nura",
        "layla",
        "84600"
    );

    await checkoutPage.clickContinue();

    // Overview Page
    await overviewPage.verifyOverviewTitle();

    await overviewPage.verifyItemTotal("Item total: $73.97");

    await overviewPage.verifyTax("Tax: $5.92");

    await overviewPage.verifyTotal("Total: $79.89");

    await overviewPage.clickFinish();

    // Complete Page
    await completePage.verifyCompleteTitle();

    await completePage.verifySuccessMessage();
});


