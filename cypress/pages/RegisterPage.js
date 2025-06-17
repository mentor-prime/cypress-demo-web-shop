class RegisterPage{
    static clickRegister(){
        return cy.get('.ico-register').click();
    }

    static selectGender(gender = 'male'){
        const genderSelector = gender === 'male' ? '#gender-male' : '#gender-female';
        return cy.get(genderSelector);
    }

    static enterFirstName(){
        return cy.get('#FirstName').clear()
    }

    static enterLastName(){
        return cy.get('#LastName').clear();
    }

    static enterEmail(){
        return cy.get('#Email').clear();
    }

    static enterPassword(){
        return cy.get('#Password').clear();
    }

    static enterConfirmPassword(){
        return cy.get('#ConfirmPassword').clear();
    }

    static clickRegisterButton(){
        return cy.get('.button-1.register-next-step-button').click();
    }

    static errorMessage() {
    return cy.get('.validation-summary-errors li').should('contain', 'The specified email already exists');
}
}
export default RegisterPage;