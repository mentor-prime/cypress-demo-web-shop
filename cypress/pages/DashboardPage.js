class DashboardPage {

    static method1() {

    }

    static method2() {

    }
    
    static getEmailHeader() {
        return cy.get('.header-links');
    }

    static getLogoutLink() {
        return cy.get('.ico-logout');
    }
    
    static getShoppingCartCount() {
         return cy.get('.cart-qty'); 
    }

     static getWishlistCount() {
        return cy.get('.wishlist-qty'); 
     }
}

export default DashboardPage;