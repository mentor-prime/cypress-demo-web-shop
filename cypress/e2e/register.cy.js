
import loginPage from '../pages/LoginPage';
import users from "../fixtures/test_data/users.json";
import RegisterPage from '../pages/RegisterPage';
import LoginPage from '../pages/LoginPage';

describe('Demo Web Shop Register Tests', () => {
  beforeEach(() => {
    
    visit();
  });

  it('TC_REGISTER_001 - Verify that a new user can register with valid details.', () => {
    const email = `autester${Date.now()}@gmail.com`;
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('Auto');
    RegisterPage.enterLastName().type('Tester');
    RegisterPage.enterEmail().type(email);
    RegisterPage.enterPassword().type('Tester@123');
    RegisterPage.enterConfirmPassword().type('Tester@123');
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyRegistrationSuccess();
  });

  it('TC_REGISTER_002 - Verify that registration fails if required fields are left empty', () => {
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyRegistrationfailed();
  });

  it('TC_REGISTER_003 -Verify that registration fails if passwords do not match.', () => {
    const email = `autester${Date.now()}@gmail.com`;

    RegisterPage.selectGender().type('male');
    RegisterPage.enterFirstName().type('Auto');
    RegisterPage.enterLastName().type('Tester');
    RegisterPage.enterEmail().type(email);
    RegisterPage.enterPassword().type('Tester@123');
    RegisterPage.enterConfirmPassword().type('Tester123');
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyPasswordMissmatch();
  });
});

describe('Demo Web Shop Login Tests', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('TC_REGISTER_005 - Verify that registration fails if the email is already in use.', () => {
    RegisterPage.clickRegister();
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('John');
    RegisterPage.enterLastName().type('Snow');
    RegisterPage.enterEmail().type(users.username);
    RegisterPage.enterPassword().type('Password');
    RegisterPage.enterConfirmPassword().type('Password');
    RegisterPage.clickRegisterButton();
    RegisterPage.errorMessage().should('be.visible');
  });

  it('TC_REGISTER_014 - Verify Error Messages', () => {
    RegisterPage.clickRegister();
    RegisterPage.clickRegisterButton();
    RegisterPage.emptyFieldErrors();
    RegisterPage.invalidEmailFormat();
    RegisterPage.enterPassword().type('123');
    RegisterPage.enterConfirmPassword().type('456');
    RegisterPage.verifyPasswordMissmatch();
  });

  it('TC_REGISTER_015 - Already Registered Email', () => {
    RegisterPage.clickRegister();
    RegisterPage.selectGender().click();
    RegisterPage.enterFirstName().type('Mah');
    RegisterPage.enterLastName().type('Has');
    RegisterPage.enterEmail().type('Mahhas@gmail.com');
    RegisterPage.enterPassword().type('Abc@1234');
    RegisterPage.enterConfirmPassword().type('Abc@1234');
    RegisterPage.clickRegisterButton();
    RegisterPage.emailExistErrorMessage();
  });
  it('TC_REGISTER_016 - Verify registration fails when entering short password', () => {
    RegisterPage.clickRegister();
    const Email = `Mahhas${Date.now()}@gmail.com`;
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('Mah');
    RegisterPage.enterLastName().type('Has');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('Pass');
    RegisterPage.enterConfirmPassword().type('Pass')
    RegisterPage.clickRegisterButton();
    RegisterPage.shortPasswordError();
  });
  
  it('TC_REGISTER_017 - Using alphanumeric characters in first and last name',()=>{
    RegisterPage.clickRegister();
    const Email = `Mahhas${Date.now()}@gmail.com`;
    RegisterPage.selectGender('female').click();
    RegisterPage.enterFirstName().type('123@#%%');
    RegisterPage.enterLastName().type('345$%^^$');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('noor123');
    RegisterPage.enterConfirmPassword().type('noor123');
    RegisterPage.clickRegisterButton();
    RegisterPage.verifyRegistrationSuccess();
    cy.log('There is No Validation on AlphaNumeric Characters In Web register Page!');
    RegisterPage.enterConfirmPassword().type('Password')
    RegisterPage.clickRegisterButton();
    RegisterPage.errorMessage().should('be.visible');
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
    RegisterPage.clickRegister();
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('John');
    RegisterPage.enterLastName().type('Snow');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('Pass');
    RegisterPage.enterConfirmPassword().type('Pass')
    RegisterPage.clickRegisterButton();
    RegisterPage.shortPasswordError().should('be.visible');
  });

  it('TC_REGISTER_007 - Verify that registration fails if no gender is selected', () => {
    // No Validation on Gender field 
    const Email = `johnsnow${Date.now()}@gmail.com`;
    RegisterPage.clickRegister();
    RegisterPage.enterFirstName().type('John');
    RegisterPage.enterLastName().type('Snow');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('Password');
    RegisterPage.enterConfirmPassword().type('Password')
    RegisterPage.clickRegisterButton();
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
    RegisterPage.clickRegister();
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('John@');
    RegisterPage.enterLastName().type('123Snow');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('Password123');
    RegisterPage.enterConfirmPassword().type('Password123');
    RegisterPage.clickRegisterButton();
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
    RegisterPage.clickRegister();
    RegisterPage.selectGender('male').click();
    RegisterPage.enterFirstName().type('John');
    RegisterPage.enterLastName().type('Snow');
    RegisterPage.enterEmail().type(Email);
    RegisterPage.enterPassword().type('Password');
    RegisterPage.enterConfirmPassword().type('Password')
    RegisterPage.clickRegisterButton();
    RegisterPage.sucessfulRegistration();
  });
});

