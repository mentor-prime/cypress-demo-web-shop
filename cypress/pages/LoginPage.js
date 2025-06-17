class LoginPage {
static forgetpassword="a[href='/passwordrecovery']"
    static visit() {
        cy.visit('https://demowebshop.tricentis.com/login');
    }
  
    static visitPasswordRecoveryPage() {
        cy.visit('https://demowebshop.tricentis.com/passwordrecovery');
    }
  
    static clickloginbutton() {
        cy.get('.ico-login').click();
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
  
    static loginMenu(){
        cy.get('.ico-login').click();
    }

    static rememberMe(){
        cy.get('#RememberMe').check();
    }

    static getErrorMessage() {
        return cy.get('.message-error');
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
  
    static logout() {
        cy.get('.ico-logout').should('be.visible');
        cy.get('.ico-logout').click();
        cy.url().should('contain', 'https://demowebshop.tricentis.com/');
        cy.get('.ico-login').should('be.visible');
    }
  
    static clickForgetPassword() {
        cy.get(this.forgetpassword).should('be.visible').click();    
    }  
 
    static clickForgetPassword2() {
        cy.get('a[href="/passwordrecovery"]').click();
    }

    static RecoverButton(){
        cy.get('.button-1.password-recovery-button').click();
    }

    static MessageonForgetPass(){
        return cy.get('.result');
    }
}

export default LoginPage;