import users from "../fixtures/test_data/users.json";

describe("This is test suite for Home Page", () => {

    beforeEach("Runs before every test", () => {
        cy.visit("https://demowebshop.tricentis.com/");
    })

    it("TC_HOMEPAGE_01: Access Home Page", () => {
        cy.get(".header-logo > a > img").should("be.visible");        
    }); 

    it.only("TC_LOGIN_01: Login using valid credentials", () => {
        cy.get(".header-logo > a > img").should("be.visible");        
        cy.get('.ico-login').click();
        cy.get('#Email').type(users.username);
        cy.get('#Password').type(users.password);
        cy.get('form > .buttons > .button-1').click();
        cy.get('.header-links > ul > :nth-child(1) > .account').contains(users.username);

    }); 

});