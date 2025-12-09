describe('Cadastro de Funcionário', () => {
  it('Deve cadastrar um funcionário com sucesso', () => {

    // 1. Abre a aplicação
    cy.visit('https://analista-teste.seatecnologia.com.br/');

    // 2. Clica no botão "Adicionar Funcionário"
    cy.contains('Adicionar Funcionário', { matchCase: false }).click();

    // 3. Preenche o campo Nome
    cy.get("[name='name']").type('Nomealeatorio');

    // 4. Preenche o CPF
    cy.get("[name='cpf']").type('12345678909');

    // 5. Preenche o RG
    cy.get("[name='rg']").type('1234567');

    // 6. Seleciona o sexo usando a label
    cy.contains('label', 'Masculino').click();

    // 7. Preenche a data de nascimento
    cy.get("[name='birthDay']").type('2001-01-01');

    // 8.1 Abre o dropdown do Cargo
    cy.contains('label', 'Cargo').parent().find('.ant-select-selector').click();

    // 8.2 Clica na opção "Cargo 02" no menu aberto
    cy.contains('.ant-select-item-option-content', 'Cargo 02').click();

    // 9. Marca "O trabalhador não usa EPI"
    cy.get("[type='checkbox']").check();

    // 10. Clica no botão "Salvar"
    cy.contains("Salvar", { matchCase: false }).click();

    // 11. Valida que voltou para a lista e que o funcionário aparece
    cy.get('div').contains('Nomealeatorio').should('exist');
  });
});


