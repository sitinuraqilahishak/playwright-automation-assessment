import { expect } from "@playwright/test";
import { test } from "../fixtures/pages";
import { users } from "../utils/users";

test("Login with wrong password", async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.standard.username,
        "wrong_password"
    );

    await loginPage.verifyLoginError(
        "Epic sadface: Username and password do not match any user in this service"
    );
});

test("Login with empty password", async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.standard.username,
        ""
    );

    await loginPage.verifyLoginError(
        "Epic sadface: Password is required"
    );
});

test("Login with locked out user", async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.lockedOut.username,
        users.lockedOut.password
    );

    await loginPage.verifyLoginError(
        "Epic sadface: Sorry, this user has been locked out."
    );
});

test("Sort by price low to high", async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.performanceGlitch.username,
        users.performanceGlitch.password
    );

    await loginPage.verifyLoginSuccess();

    await inventoryPage.selectSortOption("lohi");

    await inventoryPage.verifyPricesLowToHigh();
});

test("Sort by name Z to A", async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.performanceGlitch.username,
        users.performanceGlitch.password
    );

    await loginPage.verifyLoginSuccess();

    await inventoryPage.selectSortOption("za");

    await inventoryPage.verifyNamesSorted("za");
});

test("Sort by name A to Z in less than 1 second", async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();

    await loginPage.login(
        users.performanceGlitch.username,
        users.performanceGlitch.password
    );

    await loginPage.verifyLoginSuccess();

    const startTime = performance.now();

    await inventoryPage.selectSortOption("az");

    const endTime = performance.now();

    expect(endTime - startTime).toBeLessThan(1000);

    await inventoryPage.verifyNamesSorted("az");
});