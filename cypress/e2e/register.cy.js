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

});
