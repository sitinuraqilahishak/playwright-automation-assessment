import { test } from "../fixtures/pages";

test("Part 3 - Ant Design form flow", async ({ antDesignFormPage }) => {
    await antDesignFormPage.goto();

    await antDesignFormPage.fillBookingInformationTextFields();

    await antDesignFormPage.selectTruckType();

    await antDesignFormPage.clickNext();

    await antDesignFormPage.selectJobTypeFTL();

    await antDesignFormPage.fillJobInformationOtherFields();

    // Requirement 3: leave company/address blank
    await antDesignFormPage.clickNext();

    await antDesignFormPage.wait(1000);

    // Requirement 4: fill company/address
    await antDesignFormPage.selectFromCompany();
    await antDesignFormPage.selectFromAddress();
    await antDesignFormPage.selectToCompany();
    await antDesignFormPage.selectToAddress();

    await antDesignFormPage.clickNext();

    await antDesignFormPage.wait(1000);

    await antDesignFormPage.verifySummaryPage();

await antDesignFormPage.clickSubmit();

await antDesignFormPage.verifySuccessPage();
});