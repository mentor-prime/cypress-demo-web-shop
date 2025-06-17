class LoginPage {

    static visit() {
        cy.visit('https://demowebshop.tricentis.com/login');
    }

    static enterEmail(email) {
        cy.get('#Email').clear().type(email);
    }

    static enterPassword(password) {
        cy.get('#Password').clear().type(password);
    }

    static clickLogin() {
        cy.get('input.button-1.login-button').click();
    }

    static getErrorMessage() {
        return cy.get('.message-error');
    }

    static loginToDashboard(){
        LoginPage.enterEmail("autester78@gmail.com");
        LoginPage.enterPassword("Tester@123");
        LoginPage.clickLogin();
    }
}

export default LoginPage;