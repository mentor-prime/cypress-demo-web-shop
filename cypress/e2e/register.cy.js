
import RegisterPage from '../pages/RegisterPage';
import LoginPage from '../pages/LoginPage';

describe('Demo Web Shop Register Tests', () => {
  beforeEach(() => {
    RegisterPage.visit();
  });

  it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender('male');
    RegisterPage.enterFirstName('Auto');
    RegisterPage.enterLastName('Tester');
    RegisterPage.enterEmail(email);
    RegisterPage.enterPassword('Tester@123');
    RegisterPage.enterConfirmPassword('Tester@123');
    RegisterPage.clickRegister();
    RegisterPage.verifyRegistrationSuccess();
  });

  it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty', () => {

    RegisterPage.clickRegister();
    RegisterPage.verifyRegistrationfailed();
  });

  it('TC_REGISTER_003 -Verify that registration fails if passwords do not match.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender('male');
    RegisterPage.enterFirstName('Auto');
    RegisterPage.enterLastName('Tester');
    RegisterPage.enterEmail(email);
    RegisterPage.enterPassword('Tester@123');
    RegisterPage.enterConfirmPassword('Tester123');
    RegisterPage.clickRegister();
    RegisterPage.verifyPasswordMissmatch();
  });
});

import loginPage from '../pages/LoginPage';
import registerPage from '../pages/RegisterPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Login Tests', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.', () => {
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

  it('TC_REGISTER_010 - Availability of Registration Page from Login Page.', () => {
    loginPage.clickloginbutton();
    cy.get('.new-wrapper > .buttons > .button-1').should('be.visible');
    RegisterPage.clickRegisterBtn();
    cy.url().should('include', 'https://demowebshop.tricentis.com/register');
  });

  it('TC_REGISTER_011 - Verify Existence of Clickable Fields and Titles.', () => {
    cy.get('.ico-register').click();
    cy.get('h1').should('be.visible');
    cy.get('.page-body > :nth-child(2) > .title > strong').should('be.visible');
    cy.get(':nth-child(2) > .form-fields > :nth-child(1) > :nth-child(1)').should('be.visible');
    cy.get('#gender-female').check();
    cy.get(':nth-child(2) > .form-fields > :nth-child(2) > label').should('be.visible');
    cy.get('#FirstName').type('Hajra');
    cy.get('.form-fields > :nth-child(3) > label').should('be.visible');
    cy.get('#LastName').type('KB');
    cy.get(':nth-child(4) > label').should('be.visible');
    cy.get('#Email').type('HajraBakhs123@gamil.com');
    cy.get('.page-body > :nth-child(3) > .title > strong').should('be.visible');
    cy.get(':nth-child(3) > .form-fields > :nth-child(1) > label').should('be.visible');
    cy.get('#Password').type('Abc123@');
    cy.get(':nth-child(3) > .form-fields > :nth-child(2) > label').should('be.visible');
    cy.get('#ConfirmPassword').type('Abc123@');
    cy.get('#register-button').should('be.visible').and('not.be.disabled').click();

  });
  it('TC_REGISTER_012 - Verify Fields Are Empty by Default.', () => {
    cy.get('.ico-register').click();
    cy.get('#gender-female').should('not.be.checked');
    cy.get('#gender-male').should('not.be.checked');
    cy.get('#FirstName').should('have.value', '');
    cy.get('#LastName').should('have.value', '');
    cy.get('#Email').should('have.value', '');
    cy.get('#Password').should('have.value', '');
    cy.get('#ConfirmPassword').should('have.value', '');

  });
  it('TC_REGISTER_013 - Password Field Masking.', () => {
    cy.get('.ico-register').click();
    cy.get('#Password').type('Abc123@').should('have.attr', 'type', 'password');
    cy.get('#ConfirmPassword').type('Abc123@').should('have.attr', 'type', 'password');
  });

});

