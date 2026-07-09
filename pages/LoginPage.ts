import { Page, expect } from "@playwright/test";

export class LoginPage {

    //stores the PW Page  object so every method inside LP 
    //can interact w same browser
    private page: Page;

    //constructor is the one who receives from browser
    constructor(page: Page){
        this.page = page;
    }

    async goto(){
        //use  baseURL'/' from playwright.config.ts
        await this.page.goto("/");
    }

    async login(username: string, password: string){

        //do general so that not only one username can login
        await this.page.locator("#user-name").fill(username);

        await this.page.locator("#password").fill(password);

        await this.page.locator("#login-button").click();

    }

    //use this.page bcs at the beginning already state as this.page(stored data inside )
    async verifyLoginSuccess() {
        await expect(this.page.locator(".title")).toHaveText("Products");

    }

    //part 2 assesment 
    async verifyLoginError(expectedMessage: string){
        //error message for both username
        await expect(this.page.locator('[data-test="error"]')).toHaveText(expectedMessage);
    }

}