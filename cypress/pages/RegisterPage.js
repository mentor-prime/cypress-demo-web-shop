import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import registerData from '../../cypress/fixtures/test_data/register.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class RegisterPage {

    static accessRegisterPage() {
        cy.visit('/register');
    }

    static generateRandomemail() {
        const timestamp = Date.now();
        return `test_${timestamp}@gmail.com`;
    }

    static enterPassword() {
        cy.get(RegisterPageObjects.textbox_password).type(registerData.password);
        cy.get(RegisterPageObjects.textbox_confirm_password).type(registerData.confrimPassword);
    } 
}

export default RegisterPage;