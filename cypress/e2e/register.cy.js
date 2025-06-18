
import RegisterPage from '../pages/RegisterPage';
import LoginPage from '../pages/LoginPage';

describe('Demo Web Shop Register Tests', () => {
  beforeEach(() => {
    RegisterPage.visit();
  });

//   it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
//     const email = `autester${Date.now()}@gmail.com`;

//     RegisterPage.selectGender('male');
//     RegisterPage.enterFirstName('Auto');
//     RegisterPage.enterLastName('Tester');
//     RegisterPage.enterEmail(email);
//     RegisterPage.enterPassword('Tester@123');
//     RegisterPage.enterConfirmPassword('Tester@123');
//     RegisterPage.clickRegister();
//     RegisterPage.verifyRegistrationSuccess();
//   });

//    it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty', () => {
    
//     RegisterPage.clickRegister();
//     RegisterPage.verifyRegistrationfailed();
//   });

//    it('TC_REGISTER_003 -Verify that registration fails if passwords do not match.', () => {
//     const email = `autester${Date.now()}@gmail.com`;

//     RegisterPage.selectGender('male');
//     RegisterPage.enterFirstName('Auto');
//     RegisterPage.enterLastName('Tester');
//     RegisterPage.enterEmail(email);
//     RegisterPage.enterPassword('Tester@123');
//     RegisterPage.enterConfirmPassword('Tester123');
//     RegisterPage.clickRegister();
//     RegisterPage. verifyPasswordMissmatch();
//   });
});

import loginPage from '../pages/LoginPage';
import registerPage from '../pages/RegisterPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });

    it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.',()=>{
        registerPage.clickRegister();
        registerPage.selectGender('male').click();
        registerPage.enterFirstName().type('John');
        registerPage.enterLastName().type('Snow');
        registerPage.enterEmail().type(users.username);
        registerPage.enterPassword().type('Password');
        registerPage.enterConfirmPassword().type('Password')
        registerPage.clickRegisterButton();
        registerPage.errorMessage().should('be.visible');
    });

      it('TC_REGISTER_010 - Availability of Registration Page from Login Page.',()=>{
      loginPage.clickloginbutton();
       cy.get('.new-wrapper > .buttons > .button-1').should('be.visible');
        RegisterPage.clickRegisterBtn();
        cy.url().should('include', 'https://demowebshop.tricentis.com/register');
    });

});

