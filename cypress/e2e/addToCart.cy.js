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
import checkoutData from '../../cypress/fixtures/test_data/checkoutData.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import usersData from '../../cypress/fixtures/test_data/users.json';
import AddToCart from '../../cypress/pages/AddToCart';


describe("test", () => {
    beforeEach(() => {
        loginPage.accessApplication();
    });
    it("TC_AddToCart_001 - Add multiple products to cart", () => {
        // Access Login Page
        loginPage.accessLoginPage();
        // Login
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        checkout.searchTextBox('Smartphone');
        searchPage.clickSearchButton();
        checkout.clickOnProductName();
        checkout.clickOnAddtoCart();

        checkout.searchTextBox('14.1-inch Laptop');
        searchPage.clickSearchButton();
        checkout.clickOnProduct2();
        checkout.clickOnAddtoCart2();

        checkout.gotoShoppingCart();
        wishlist.removeProductByIndex(0);
        shoppingCart.clickUpdateShoppingCartButton();
        AddToCart.verifyItemTotalCalculation();

});
});







