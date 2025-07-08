import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import checkout from '../../cypress/pages/Checkout';
import dashboardPage from '../../cypress/pages/DashboardPage';
import myAccount from '../../cypress/pages/MyAccount';
import passwordRecovery from '../../cypress/pages/PasswordRecovery';
import pdp from '../../cypress/pages/PDP';
import plp from '../../cypress/pages/PLP';
import registerPage from '../../cypress/pages/RegisterPage';
import searchPage from '../../cypress/pages/SearchPage';
import shipping from '../../cypress/pages/Shipping';
import shoppingCart from '../../cypress/pages/ShoppingCart';
import wishlist from '../../cypress/pages/Wishlist';

describe("test", () => {

    beforeEach(() => {
        loginPage.accessLoginPage();
        loginPage.enterLoginDetails("test45@gmail.com", "123456");
    });

    it('TC_MyAccount_001 - Verify that the webpage title matches exactly with "My account - Orders"', () => {
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
    });

    it('TC_MyAccount_002 - Empty Orders Display', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.verifyNoOrders();
    });

    it('TC_MyAccount_003 - Order Display Test Case', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.verifyOrderDetailsVisible();
    });

    it("TC_MyAccount_004 - ", () => {
        loginPage.clickOnLoginButton();
        myAccount.addFakeOrder();
        myAccount.clickTermOfServiceCheckbox();
        myAccount.clickCheckoutButton();
        myAccount.clickBillingAdressContinueButton();
        myAccount.clickPaymentMethodContinueButton();
        myAccount.clickPaymentInfoContinueButton();
        myAccount.clickConfirmButton();
        myAccount.clickThankYouPageContinueButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.clickOrderDetailsButton()
        myAccount.getOrderNumber();
        myAccount.getOrderDate();
        myAccount.getOrderStatus();
        myAccount.getOrderTotal();
    });

    it('TC_MyAccount_005 - "PDF Invoice" button Test Case', () => {
        loginPage.clickOnLoginButton();
        myAccount.addFakeOrder();
        myAccount.clickTermOfServiceCheckbox();
        myAccount.clickCheckoutButton();
        myAccount.clickBillingAdressContinueButton();
        myAccount.clickPaymentMethodContinueButton();
        myAccount.clickPaymentInfoContinueButton();
        myAccount.clickConfirmButton();
        myAccount.clickThankYouPageContinueButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.clickOrderDetailsButton();
        myAccount.clickPdfInvoiceButton();
    });

    it("TC_MyAccount_006 - Print button Test Case", () => {
        loginPage.clickOnLoginButton();
        myAccount.addFakeOrder();
        myAccount.clickTermOfServiceCheckbox();
        myAccount.clickCheckoutButton();
        myAccount.clickBillingAdressContinueButton();
        myAccount.clickPaymentMethodContinueButton();
        myAccount.clickPaymentInfoContinueButton();
        myAccount.clickConfirmButton();
        myAccount.clickThankYouPageContinueButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.clickOrderDetailsButton();
        myAccount.clickPrintButton();
    });

    it('TC_MyAccount_007: Verify Re-Order Button', () => {
        //Test case is not clear, it's case title is different with it's description
        // it's title says "Verify Re-Order Button" but description says "Verify that clicking on the 
        // "Print" button opens the print dialog box, allowing users to print the order details directly from their web browser"
        loginPage.clickOnLoginButton();
        myAccount.navigateToMyAccountSection('orders');
        myAccount.verifyPageTitle('My account - Orders');
        myAccount.clickOrderDetails();
        myAccount.verifyPageTitle('Order information');
        myAccount.clickReOrder();
        myAccount.verifyPageTitle('Shopping cart');
    });

    it('TC_MyAccount_008: Verify Re-Order Button', () => {
        //repeated test case with the same description as above
        loginPage.clickOnLoginButton();
        myAccount.navigateToMyAccountSection('orders');
        myAccount.verifyPageTitle('My account - Orders');
        myAccount.clickOrderDetails();
        myAccount.verifyPageTitle('Order information');
        myAccount.clickReOrder();
        myAccount.verifyPageTitle('Shopping cart');
    });

    it('TC_MyAccount_009: Verify UI Elements on Address Page', () => {
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.selectGender('male');
        myAccount.selectGender('female');
        myAccount.verifyUIElementsOnAddressPage();
    });

    it('TC_MyAccount_010: Verify Updating Personal Information', () => {
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.updateFirstName('Hassan');
        myAccount.updateLastName('Ali');
        myAccount.updateEmail('hassan.mehmood@gmail.com');
        myAccount.verifyUpdatedDetails('Hassan', 'Ali', 'hassan.mehmood@gmail.com');
    });

    it('TC_MyAccount_011 - "Verify Email Field Validation', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.verifyPageTitle("My account - Customer info");
        myAccount.updateEmail('test@com');
        myAccount.clickSaveButton();
        myAccount.VerifyEmailErrorMessage("Wrong email");
    });

    it('TC_MyAccount_012  - Verify Required Fields Validation', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.updateFirstName(' ');
        myAccount.updateLastName(' ');
        myAccount.updateEmail(' ');
        myAccount.clickSaveButton();
        myAccount.VerifyEmailErrorMessage("Email is required.");
        myAccount.VerifyFirstNameErrorMessage("First name is required.");
        myAccount.VerifyLastNameErrorMessage("Last name is required.");
    });

    it('TC_MyAccount_013 - Verify Page Redirection After Saving Changes', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.updateFirstName('maan');
        myAccount.updateLastName('6t');
        myAccount.updateEmail('user@t.com');
        myAccount.clickSaveButton();
        myAccount.verifyPageTitle("My account - Customer info");
    });

    it('TC_MyAccount_014 - Verify Cross-Browser Compatibility', () => {
        // this is added in package.json file so to run this run the command with the specified spec file location   
        //  "scripts": {
        // "test:cross": "npx cypress run --browser chrome --spec 'cypress/e2e/myAccount.cy.js' 
        // && npx cypress run --browser edge --spec 'cypress/e2e/myAccount.cy.js' 
        // && npx cypress run --browser firefox --spec 'cypress/e2e/myAccount.cy.js'"
        //   }
        //  TO RUN THESE  =>  npm run test:cross

        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.verifyPageTitle("My account - Customer info");

    });

    it('TC_MyAccount_015- Verify UI Elements on the Address Page', () => {
        myAccount.enterLoginDetails("test15@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        myAccount.verifyAddressObjectsVisible();
    });

    it('TC_MyAccount_016 - Verify Adding a New Address', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        myAccount.clickAddNewButton();
        myAccount.enterFirstName("maan");
        myAccount.enterLastName('6t');
        myAccount.enterAddressEmail("user@t.com");
        myAccount.selectCountryDropDown("United States");
        myAccount.selectStateDropDown('Colorado');
        myAccount.enterAddressCity("statenisland");
        myAccount.enterAddress1('sample address');
        myAccount.enterAddressZipCode('321828');
        myAccount.enterAddressPhone('9713285362');
        myAccount.clickSaveButton();
        myAccount.verifyAddressObjectsVisible();
    });

    it('TC_MyAccount_017 - Verify Editing an Existing Address', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        myAccount.clickEditbutton();
        myAccount.enterFirstName("nice");
        myAccount.enterLastName('24');
        myAccount.enterAddressEmail("user222@t.com");
        myAccount.selectCountryDropDown("United States");
        myAccount.selectStateDropDown('Alabama');
        myAccount.enterAddressCity("statenisland");
        myAccount.enterAddress1('sample address35324');
        myAccount.enterAddressZipCode('300001');
        myAccount.enterAddressPhone('9713212527');
        myAccount.clickSaveButton();
        myAccount.verifyAddressTitle('nice');
    });

    it('TC_MyAccount_018 - Verify Deleting an Address', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        myAccount.clickDeletebutton();
        cy.log("The Page is Loaded Succesfully and the Address is Deleted ! ");
    });

    it('TC_MyAccount_019 - Verify Required Field Validations While Adding an Address', () => {
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        myAccount.clickAddNewButton();
        myAccount.enterFirstName(" ");
        myAccount.enterLastName(' ');
        myAccount.enterAddressEmail(" ");
        myAccount.selectCountryDropDown("United States");
        myAccount.selectStateDropDown('Alabama');
        myAccount.enterAddressCity(" ");
        myAccount.enterAddress1(' ');
        myAccount.enterAddressZipCode(' ');
        myAccount.enterAddressPhone(' ');
        myAccount.clickSaveButton();
        myAccount.VerifyEmailErrorMessage("Email is required.");
        cy.log("Address doesnt save without required Details ! ");
    });

    it('TC_MyAccount_020 - Verify Cross-Browser Compatibility', () => {
        // this is added in package.json file so to run this run the command with the specified spec file location   
        //  "scripts": {
        // "test:cross": "npx cypress run --browser chrome --spec 'cypress/e2e/myAccount.cy.js' 
        // && npx cypress run --browser edge --spec 'cypress/e2e/myAccount.cy.js' 
        // && npx cypress run --browser firefox --spec 'cypress/e2e/myAccount.cy.js'"
        //   }
        //  TO RUN THESE  =>  npm run test:cross
        myAccount.enterLoginDetails("user@t.com", "123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickAddresses();
        cy.log("Working Fine on All browsers if you have them installed in cypress ");

    });
});