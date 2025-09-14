import HomePage from '../pages/HomePage';

describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/home');
  });

  it('Deve exibir corretamente os elementos principais da Home', () => {
    HomePage.elements.headerTitle().should('contain.text', 'Login');
    HomePage.elements.navMenu().should('be.visible');
    HomePage.elements.btnCadastrar().should('be.visible').and('contain.text', 'Cadastre-se');
  });
});
