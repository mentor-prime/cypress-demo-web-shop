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
    static loginMenu(){
        cy.get('.ico-login').click();
    }


    static rememberMe(){
    cy.get('#RememberMe').check();
    }

   

    static getErrorMessage() {
        return cy.get('.message-error');
    }
// static CheckSaveValue(){
// cy.window().then((win) => {
//     console.log('localStorage:', win.localStorage);
// });
// }

    

}

export default LoginPage;