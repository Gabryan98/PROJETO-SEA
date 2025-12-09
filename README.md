# DOCUMENTAÇÃO DA AUTOMAÇÃO

## 1. Contexto Geral

I. Como parte do desafio de Analista de Testes, foi criada uma pequena suíte de testes automatizados utilizando Cypress para validar:  
- O fluxo de cadastro de funcionário na aplicação.  

II. Também foram validados alguns pontos de design e layout da tela de Funcionários, comparando com o protótipo.

III. Ambos os testes foram desenvolvidos apontando para o ambiente:  
🔗 https://analista-teste.seatecnologia.com.br/

---

## 2. Tecnologias Utilizadas

I. **Linguagem:** JavaScript  
II. **Framework de automação:** Cypress (E2E Testing)  
III. **Navegador utilizado nos testes:** Chrome (via Cypress)  
IV. **Ferramentas de apoio:**
- DevTools do Chrome (para inspecionar seletores, fontes e cores)  
- Protótipo no Figma (como referência visual de design)

---

## 3. Metodologia de Testes

I. Foram aplicadas as seguintes abordagens:

### • Teste Funcional (Caixa-Preta)
Valida o comportamento da tela a partir da visão do usuário, sem conhecimento da implementação interna.

### • Teste de Fluxo Principal (“happy path”)
O script de cadastro prioriza o fluxo de criação bem-sucedida de um funcionário, preenchendo todos os campos obrigatórios com dados válidos.

### • Teste de Interface / Design (UI)
O segundo script realiza validações básicas de:
- Fonte utilizada em elementos importantes  
- Cores de botões principais  
- Presença dos itens-chave da tela (botões e seções)

### • Teste Automatizado de Regressão
Os testes garantem que futuras alterações no sistema não quebrem comportamentos já validados.

---

## 4. Automação 1 – Cadastro de Funcionário

- **Arquivo:** `cadastro-funcionario.cy.js`  
- **Cenário:** *Deve cadastrar um funcionário com sucesso*

### 4.1 Objetivo
Garantir que o usuário consiga cadastrar um novo funcionário com sucesso, preenchendo os campos principais na tela de cadastro.

---

### 4.2 Fluxo Validado (Passo a Passo)

#### I. Acessar a aplicação
```js
cy.visit('https://analista-teste.seatecnologia.com.br/');
```
## II. Abrir a tela de cadastro
Clique no botão **“Adicionar Funcionário”** na tela de listagem.

---

## III. Preencher os dados do funcionário

- **Nome:** Funcionário Teste Automatizado  
- **CPF:** 12345678909  
- **RG:** 1234567  
- **Sexo:** marca a opção **"Masculino"** clicando na label  
- **Data de nascimento:** 2001-01-01  

---

## IV. Selecionar o Cargo
- Abrir o dropdown  
- Escolher a opção **“Cargo 02”**

---

## V. Informar dados de EPI
Marcar a opção **“O trabalhador não usa EPI”** (checkbox)

---

## VI. Salvar o cadastro
Clicar no botão **“Salvar”**

---

## VII. Validação do resultado
- O teste garante que o fluxo executa sem erro e retorna à tela de listagem  
- Pode ser estendido para validar se o nome cadastrado aparece na lista (linha comentada no final do teste)

---

## 4.3 Tipo de Teste

- **Funcional / Fluxo principal (happy path)**  
- Focado no comportamento esperado com dados válidos  
- Serve como um primeiro **teste de fumaça (smoke)** do módulo de cadastro  

---

# 5. Automação 2 – Validação de Design – Tela de Funcionários

- **Arquivo:** `validacao-design.cy.js`  
- **Cenário:** *Valida fonte, cores e presença dos itens principais*

---

## 5.1 Objetivo

Validar aspectos básicos da interface, verificando se:

- A fonte utilizada no título segue o padrão esperado  
- As cores dos botões importantes seguem o design  
- Todos os elementos principais estão presentes, conforme protótipo  

---

## 5.2 Itens Validados

### A) Fonte
- Elemento validado: título **“Funcionário(s)”**  
- O teste verifica se o `font-family` contém **“ubuntu”**, garantindo consistência com o design  

---

### B) Cores

#### I. Botão “Adicionar Funcionário”
- Deve exibir **fundo branco:** `rgb(255, 255, 255)`

#### II. Botão “Próximo passo”
- Deve exibir **fundo azul:** `rgb(79, 161, 193)`

Essas validações ajudam a manter consistência visual nos elementos da jornada do usuário.

---

### C) Presença dos Itens Principais

#### I. Área de ações/filtros
- Botão **“Adicionar Funcionário”**  
- Botão **“Ver apenas ativos”**  
- Botão **“Limpar filtros”**

#### II. Lista de Funcionários
- Verifica que ao menos um funcionário existe (registro **“Sea Teste”**)

#### III. Seção de conclusão da etapa
- Valida exibição do texto **“A etapa está concluída?”**  
- Valida presença do botão **“Próximo passo”**

---

## 5.3 Tipo de Teste

### I. Teste de Interface / Design (UI)
Focado em:

- Consistência de fonte  
- Cores dos elementos principais  
- Presença dos componentes essenciais  

Este teste **não valida regras de negócio**, mas garante que a interface esteja visualmente correta e alinhada ao protótipo.

---

# 6. Como Executar os Testes

## I. Clonar ou abrir o projeto no VS Code

## II. Garantir que as dependências estejam instaladas:
```bash
npm install
```
## III. No terminal, executar:
```bash
npx cypress open
```
## IV. Selecionar o modo *E2E Testing* e o navegador (Chrome)

Após abrir o painel do Cypress:

1. Escolha o modo **E2E Testing**  
2. Selecione o navegador **Chrome** para executar os testes  

---

## V. Rodar os arquivos

Execute os seguintes arquivos de teste individualmente dentro do Cypress:

- `cadastro-funcionario.cy.js`  
- `validacao-design.cy.js`
