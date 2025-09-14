class LoginPage {
  elements = {
    emailInput: () => cy.get('[data-testid=email]'),
    passwordInput: () => cy.get('[data-testid=senha]'),
    loginBtn: () => cy.get('[data-testid=entrar]'),
    alertMessage: () => cy.get('.alert')
  }

  login(email, senha) {
    this.elements.emailInput().type(email);
    this.elements.passwordInput().type(senha);
    this.elements.loginBtn().click();
  }
}

export default new LoginPage();
