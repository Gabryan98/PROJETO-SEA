// validacao-design.cy.js

describe('Validação de Design - Tela de Funcionários', () => {

    it('Valida fonte, cores e presença dos itens principais', () => {

        // 1. Acessa a aplicação
        cy.visit('https://analista-teste.seatecnologia.com.br');

        // ---------------------------
        //  A) FONTE
        // ---------------------------
        // Exemplo: validar fonte aplicada ao título "Funcionário(s)"
        // ATENÇÃO: ajuste o seletor e o valor da fonte após inspecionar no DevTools
        cy.contains('Funcionário(s)')
            .should('be.visible')
            .and(($el) => {
                const fontFamily = $el.css('font-family');
                // Exemplo: valor real "Ubuntu, sans-serif"
                // Transformamos pra minúsculo e comparamos só o "ubuntu"
                expect(fontFamily.toLowerCase()).to.include('ubuntu');
            });
        // ---------------------------
        //  B) CORES
        // ---------------------------
        // Exemplo 1: cor do botão "Adicionar Funcionário"
        cy.contains('Adicionar Funcionário', { matchCase: false })
            .should('be.visible')
            .and(($el) => {
                const bgColor = $el.css('background-color');
                expect(bgColor).to.equal('rgb(255, 255, 255)');
            });

        // Exemplo 2: cor do botão "Próximo passo"
        cy.contains('Próximo passo', { matchCase: false })
            .should('be.visible')
            .and(($el) => {
                const bgColor = $el.css('background-color');
                // Substitua pela cor correta do protótipo
                expect(bgColor).to.equal('rgb(79, 161, 193)');
            });

        // ---------------------------
        //  C) ITENS PRESENTES
        // ---------------------------

        // 1) Área de ações e filtros da listagem
        cy.contains('Adicionar Funcionário').should('be.visible');
        cy.contains('Ver apenas ativos', { matchCase: false }).should('be.visible');
        cy.contains('Limpar filtros', { matchCase: false }).should('be.visible');

        // 2) Lista de funcionários (ao menos 1 item)
        cy.contains('Sea Teste').should('exist'); // ou um seletor de card se preferir

        // 3) Seção "A etapa está concluída?"
        cy.contains('A etapa está concluída?', { matchCase: false }).should('be.visible');
        cy.contains('Próximo passo', { matchCase: false }).should('be.visible');


        // 4) Botão "Adicionar Funcionário"
        cy.contains('Adicionar Funcionário', { matchCase: false })
            .should('be.visible');

        // 5) Lista de funcionários deve exibir pelo menos um funcionário
        // Aqui uso "Sea Teste", que é um registro que já vem na base do desafio
        cy.contains('Sea Teste').should('be.visible');


        // 6) Seção "A etapa está concluída?" (toggle + texto)
        cy.contains('A etapa está concluída?', { matchCase: false })
            .should('be.visible');
    });
});
