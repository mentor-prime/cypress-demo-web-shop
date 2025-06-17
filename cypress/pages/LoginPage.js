class LoginPage {

    static visit() {
        cy.visit('https://demowebshop.tricentis.com/login');
    }
    static visitPasswordRecoveryPage() {

         cy.visit('https://demowebshop.tricentis.com/passwordrecovery');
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

    static ForgotPassword(){
        return cy.get('.forgot-password').click();
    }

    static clickrecoverPassword(){

        return cy.get('input[name="send-email"]').click();
    }
}

export default LoginPage;