import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';

class AddToCart{

  static  verifyItemTotalCalculation() {
    cy.get('.product-unit-price').invoke('text').then((priceText) => {
        const price = Number(priceText.trim());

        cy.get('input.qty-input').invoke('val').then((qtyValue) => {
        const quantity = Number(qtyValue);
        const expectedTotal = price * quantity;

        cy.get('.product-subtotal').invoke('text').then((totalText) => {
            const actualTotal = Number(totalText.trim());
            expect(actualTotal).to.equal(expectedTotal);
        });
        });
    });
}


}

export default AddToCart;