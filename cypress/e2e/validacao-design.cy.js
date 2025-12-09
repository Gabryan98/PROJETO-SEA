describe('Validação de Design - Tela de Funcionários', () => {

    it('Valida fonte, cores e presença dos itens principais', () => {

        // 1. Acessa a aplicação
        cy.visit('https://analista-teste.seatecnologia.com.br');

        //  A) Verifica a fonte
        cy.contains('Funcionário(s)')
            .should('be.visible')
            .and(($el) => {
                const fontFamily = $el.css('font-family');
                expect(fontFamily.toLowerCase()).to.include('ubuntu');
            });

        //  B) Verifica as Cores
        cy.contains('Adicionar Funcionário', { matchCase: false })
            .should('be.visible')
            .and(($el) => {
                const bgColor = $el.css('background-color');
                expect(bgColor).to.equal('rgb(255, 255, 255)');
            });

        cy.contains('Próximo passo', { matchCase: false })
            .should('be.visible')
            .and(($el) => {
                const bgColor = $el.css('background-color');
                expect(bgColor).to.equal('rgb(79, 161, 193)');
            });

        //  C) Verifica Itens Presentes
        cy.contains('Adicionar Funcionário').should('be.visible');
        cy.contains('Ver apenas ativos').should('be.visible');
        cy.contains('Limpar filtros').should('be.visible');

        cy.contains('Sea Teste').should('exist');

        cy.contains('A etapa está concluída?').should('be.visible');
        cy.contains('Próximo passo').should('be.visible');

        cy.contains('Adicionar Funcionário')
            .should('be.visible');

        cy.contains('Sea Teste').should('be.visible');

        // D) Verifica se a etapa foi concluída
        cy.contains('A etapa está concluída?')
            .should('be.visible');
    });
});
