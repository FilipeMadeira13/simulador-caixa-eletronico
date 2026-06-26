# Simulador Caixa Eletrônico

Simulador de caixa eletrônico (ATM) desenvolvido com HTML, CSS e JavaScript puro. O projeto tem fins educacionais e pratica lógica de programação com operações bancárias reais.

## Funcionalidades

- **Cadastro e Login** — cria conta com nome e senha, valida duplicatas e autentica o usuário via `sessionStorage`
- **Consultar Saldo** — exibe o saldo atual da conta
- **Saque** — calcula automaticamente as notas a serem dispensadas usando um algoritmo guloso com as cédulas disponíveis (R$ 200, 100, 50, 20, 10, 5 e 2). Valida saldo suficiente e rejeita valores impossíveis de compor com as cédulas disponíveis
- **Depósito** — adiciona valores ao saldo da conta
- **Extrato** — histórico de todas as transações com ID, tipo, valor e saldo resultante

## Estrutura do Projeto

```
simulador-caixa-eletronico/
├── index.html          # Tela de login e cadastro
├── conta.html          # Painel de operações da conta
├── css/
│   ├── style.css       # Estilos da tela de login
│   └── conta.css       # Estilos do painel da conta
└── js/
    ├── app.js          # Autenticação e cadastro
    └── pagina-inicial.js  # Operações bancárias
```

## Como Usar

1. Abra o arquivo `index.html` no navegador
2. Cadastre uma nova conta informando nome de usuário e senha
3. Faça login com as credenciais criadas
4. Na tela da conta, utilize as opções disponíveis: consultar saldo, sacar, depositar ou ver extrato

> Os dados são armazenados em memória e na `sessionStorage` do navegador. Ao fechar ou recarregar a página, os dados são perdidos.

## Tecnologias

- HTML5
- CSS3 (Flexbox, gradientes, efeitos hover)
- JavaScript (ES6+, sem dependências externas)
