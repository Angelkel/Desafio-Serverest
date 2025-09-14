import LoginPage from '../pages/LoginPage';

describe('Login', () => {
  let user = {};

  before(() => {
    // Cria um usuário válido via API antes dos testes
    const timestamp = Date.now();
    user = {
      nome: `Usuário Teste ${timestamp}`,
      email: `usuario${timestamp}@teste.com`,
      password: '123456',
      administrador: 'true'
    };

    cy.request('POST', 'https://serverest.dev/usuarios', {
      nome: user.nome,
      email: user.email,
      password: user.password,
      administrador: user.administrador
    }).then((response) => {
      expect(response.status).to.eq(201);
    });
  });

  beforeEach(() => {
    cy.visit('/login');
  });

  it('Deve realizar login com credenciais válidas', () => {
    // Faz o login usando o Page Object
    LoginPage.login(user.email, user.password);

    // Valida que a URL foi redirecionada para a página Home
    cy.url().should('eq', 'https://front.serverest.dev/admin/home');

    // Valida que o botão de reset está visível (não existe logout na interface)
    cy.get('[data-testid="logout"]')
      .should('be.visible')
      .and('contain.text', 'Logout');
  });
});



