class DashboardPage {
 
    static method1() {
 
    }
 
    static method2() {
 
    }
 
    static verifyLogoVisible() {
        cy.get("[class='header-logo']").should('be.visible');
    }
 
    static verifyTitleIsVisible() {
        cy.get("[alt='Tricentis Demo Web Shop']").should('be.visible');
    }
 
}
 
export default DashboardPage;