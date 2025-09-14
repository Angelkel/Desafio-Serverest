import CadastroPage from '../pages/CadastroPage';

describe('Cadastro de usuário', () => {
  beforeEach(() => {
    cy.visit('/cadastrarusuarios');
  });

  it('Deve cadastrar novo usuário administrador com sucesso', () => {
    const timestamp = Date.now();
    CadastroPage.cadastrarUsuario(`Teste QA Angélica ${timestamp}`, `teste${timestamp}@qa.com`, '123456');

    cy.get('.alert').should('be.visible').and('contain.text', 'Cadastro realizado com sucesso');
  });
});
