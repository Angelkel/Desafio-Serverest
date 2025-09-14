class HomePage {
  elements = {
    headerTitle: () => cy.get('h1'),
    navMenu: () => cy.get('form'), // Corrigido para o formulário de login
    btnCadastrar: () => cy.get('[data-testid=cadastrar]'),
  }
}

export default new HomePage();
