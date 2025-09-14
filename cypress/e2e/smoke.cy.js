// 🔥 Smoke Test Suite - Executa os testes essenciais em ordem

describe('Smoke Test Suite', () => {
  
  // 1️⃣ Testes da Home Page
  context('Home Page', () => {
    require('./home.cy.js');
  });

  // 2️⃣ Testes de Login
  context('Login', () => {
    require('./login.cy.js');
  });

  // 3️⃣ Testes de Cadastro de Usuário
  context('Cadastro de Usuário', () => {
    require('./cadastro.cy.js');
  });

});

