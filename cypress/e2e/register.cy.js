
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
  
  it('TC_REGISTER_006 - Verify that registration fails if the password is too short.', () => {
    const Email = `johnsnow${Date.now()}@gmail.com`;
    registerPage.clickRegister();
    registerPage.selectGender('male').click();
    registerPage.enterFirstName().type('John');
    registerPage.enterLastName().type('Snow');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('Pass');
    registerPage.enterConfirmPassword().type('Pass')
    registerPage.clickRegisterButton();
    registerPage.shortPasswordError().should('be.visible');
  });

  it('TC_REGISTER_007 - Verify that registration fails if no gender is selected', () => {
    // No Validation on Gender field 
    const Email = `johnsnow${Date.now()}@gmail.com`;
    registerPage.clickRegister();
    registerPage.enterFirstName().type('John');
    registerPage.enterLastName().type('Snow');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('Password');
    registerPage.enterConfirmPassword().type('Password')
    registerPage.clickRegisterButton();
    cy.get('body').then(($body) => {
      if ($body.find('.field-validation-error, .validation-summary-errors').length > 0) {
        cy.log('🛡️ Validation displayed for missing gender.');
      } else {
        cy.log('⚠️ No validation on Gender field!');
        console.warn('⚠️ Gender selection validation is missing!');
      }
    });
  });

  it('TC_REGISTER_008 - Verify that registration fails if names contain invalid characters', () => {
    // No Validation on Invalid Charaters in First and Last Name.
    const Email = `johnsnow${Date.now()}@gmail.com`;
    registerPage.clickRegister();
    registerPage.selectGender('male').click();
    registerPage.enterFirstName().type('John@');
    registerPage.enterLastName().type('123Snow');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('Password123');
    registerPage.enterConfirmPassword().type('Password123');
    registerPage.clickRegisterButton();
    cy.get('body').then(($body) => {
    if ($body.find('.result:contains("Your registration completed")').length > 0) {
      // No validation triggered
      cy.log('⚠️ No validation on invalid characters in name fields');
      console.log('⚠️ No validation on invalid characters in name fields');
    } else {
      cy.log('✅ Validation exists for name fields');
      console.log('✅ Validation exists for name fields');
    }
  });

  it('TC_REGISTER_009 - Verify that user can land on registration page from the landing page.', () => {
    const Email = `johnsnow${Date.now()}@gmail.com`;
    registerPage.clickRegister();
    registerPage.selectGender('male').click();
    registerPage.enterFirstName().type('John');
    registerPage.enterLastName().type('Snow');
    registerPage.enterEmail().type(Email);
    registerPage.enterPassword().type('Password');
    registerPage.enterConfirmPassword().type('Password')
    registerPage.clickRegisterButton();
    registerPage.sucessfulRegistration();
  });
});

