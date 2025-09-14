class CadastroPage {
  elements = {
    nomeInput: () => cy.get('[data-testid=nome]'),
    emailInput: () => cy.get('[data-testid=email]'),
    passwordInput: () => cy.get('[data-testid=password]'),
    administradorSelect: () => cy.get('[data-testid=checkbox]'),
    cadastrarBtn: () => cy.get('[data-testid=cadastrar]')
  }

  cadastrarUsuario(nome, email, senha) {
    this.elements.nomeInput().type(nome);
    this.elements.emailInput().type(email);
    this.elements.passwordInput().type(senha);
    this.elements.administradorSelect().check();
    this.elements.cadastrarBtn().click();
  }
}

export default new CadastroPage();
