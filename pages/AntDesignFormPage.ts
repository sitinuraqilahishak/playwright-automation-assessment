import { Page, expect } from "@playwright/test";

export class AntDesignFormPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto("https://ant-design-form-test.harith-610.workers.dev");
    }

    async fillReference(reference: string) {
    await this.page.locator("#references").fill(reference);
    }
    
    async fillCustomerSO(customerSO: string) {
    await this.page.locator("#customerSo").fill(customerSO);
    }

    async fillCustRefs(custRefs: string) {
    await this.page.locator("#custRefs").fill(custRefs);
    }

    async fillCommodity(commodity: string) {
    await this.page.locator("#commodity").fill(commodity);
    }   

    async fillBookingInformationTextFields() {
    await this.fillReference("REF001");
    await this.fillCustomerSO("SO001");
    await this.fillCustRefs("CUSTREF001");
    await this.fillCommodity("General Cargo");
}

async selectTruckType() {
    await this.page.locator(".ant-select-selector").last().click();
    await this.page.getByText("20-Footer").click();
}

async clickNext() {
    await this.page.getByRole("button", { name: "Next" }).click();
}
async selectJobTypeFTL() {
    await this.page.getByText("LTL").first().click();
    await this.page.keyboard.press("ArrowDown");
    await this.page.keyboard.press("Enter");
}

async selectTripOrderFormatSameStart() {
    await this.page.locator(".ant-select-selector").nth(1).click();
    await this.page.getByText("Same Start", { exact: true }).click();
}

async wait(seconds: number) {
    await this.page.waitForTimeout(seconds);
} 

async fillJobInformationOtherFields() {
    await this.page.locator("#remarks").fill("Test remarks");
    await this.page.locator("#uom").fill("KG");
    await this.page.locator("#quantity").fill("10");
    await this.page.locator("#tripRemarks").fill("Trip remarks test");
}

async selectFromCompany() {
    await this.page.getByRole("combobox", { name: "* From Company :" }).click();
    await this.page.getByRole("combobox", { name: "* From Company :" }).fill("metro frei");
    await this.page.getByText("- Metro Freight").nth(1).click();
}

async selectFromAddress() {
    await this.page.getByRole("combobox", { name: "* From Address :" }).click();
    await this.page.getByRole("combobox", { name: "* From Address :" }).fill("customer");
    await this.page.getByText("Customer Warehouse A").nth(1).click();
}

async selectToAddress() {
    await this.page.getByRole("combobox", { name: "* To Address :" }).click();
    await this.page.getByRole("combobox", { name: "* To Address :" }).fill("pnmb");
    await this.page.getByText("PNMB Logistics Sdn. Bhd.").nth(1).click();
}

async selectToCompany() {
    await this.page.getByRole("combobox", { name: "* To Company :" }).click();
    await this.page.getByRole("combobox", { name: "* To Company :" }).fill("0006");
    await this.page.getByText("- Distribution Partners").nth(1).click();
}

async verifySummaryPage() {
    await expect(this.page.getByText("Confirmation")).toBeVisible();
    await expect(this.page.getByText("Metro Freight")).toBeVisible();
    await expect(this.page.getByText("Customer Warehouse A")).toBeVisible();
    await expect(this.page.getByText("0006 - Distribution Partners")).toBeVisible();
    await expect(this.page.getByText("PNMB Logistics Sdn. Bhd.")).toBeVisible();
}

async clickSubmit() {
    await this.page.getByRole("button", { name: "Submit" }).click();
}

async verifySuccessPage() {
    await expect(this.page.getByText("Success")).toBeVisible();
}
}