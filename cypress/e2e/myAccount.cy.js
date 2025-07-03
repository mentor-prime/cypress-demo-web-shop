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
        loginPage.enterLoginDetails("test45@gmail.com","123456");
    });

    it('TC_MyAccount_001 - Verify that the webpage title matches exactly with "My account - Orders"', () => {
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
    });

    it('TC_MyAccount_002 - Empty Orders Display',()=>{
        myAccount.enterLoginDetails("user@t.com","123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.verifyNoOrders(); 
    });

    it('TC_MyAccount_003 - Order Display Test Case',()=>{
        myAccount.enterLoginDetails("user@t.com","123456");
        loginPage.clickOnLoginButton();
        myAccount.clickUserName();
        myAccount.clickOrders();
        myAccount.verifyOrderDetailsVisible();
    });

});