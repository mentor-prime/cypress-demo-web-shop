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

    static clickForgetPassword() {
        cy.get('a[href="/passwordrecovery"]').click();
    }

    static RecoverButton(){
        cy.get('.button-1.password-recovery-button').click();
    }

    static errorMessageonForgetPass(){
        return cy.get('.result');
    }
}

export default LoginPage;