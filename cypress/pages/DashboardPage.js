import LoginPage from "./LoginPage";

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
    
    static logoTitleClickAble(){
        cy.get("[alt='Tricentis Demo Web Shop']").click();
        cy.get("[class='header-logo']").click();
    }
    static getFooterLink(){
        cy.get(".customer-service > ul > :nth-child(2) > a").should('be.visible');
        cy.get('.customer-service > ul > :nth-child(3) > a').should('be.visible');
       

  }
    static footerLinkText(text){
       
        cy.get(".customer-service > ul > :nth-child(2) > a").click();
        cy.get('.customer-service > ul > :nth-child(3) > a').click();
       
  }

     static visibleManufacturers(){
        cy.get('.block-manufacturer-navigation > .listbox > .list > .inactive > a').should('be.visible');
    }

    static clickManufacturers(){
        cy.get('.block-manufacturer-navigation > .listbox > .list > .inactive > a').click();
    }

    static visiblePopularTags(){
        LoginPage.loginToDashboard();
        cy.get('.tags > ul > :nth-child(1) > a').should('be.visible');
        
    }

    static clickVisibleTags(){
        cy.get('.tags > ul > :nth-child(1) > a').click();
    }
}
 
export default DashboardPage;