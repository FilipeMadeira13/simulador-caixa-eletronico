const usuario = JSON.parse(sessionStorage.getItem('usuarioLogado'));
let id = 0;

document.getElementById('nome-usuario').textContent = usuario.nome;

function consultarSaldo() {
    let saldoExibido = document.getElementById('saldo-exibido');

    saldoExibido.textContent = `R$ ${usuario.saldo}`
}

function depositar() {
    let valorDeposito = Number(document.getElementById('valor-deposito').value);

    if (verificarTransacaoNegativa(valorDeposito)) {
        alert('O valor da transação não pode ser negativo.');
        document.getElementById('valor-deposito').value = '';
        return;
    }

    if (valorDeposito) {
        usuario.saldo += valorDeposito;
        alert(`Depósito de R$ ${valorDeposito},00 realizado com sucesso!`);
        registrarHistorico('Depósito', `R$ ${valorDeposito},00`);
        document.getElementById('valor-deposito').value = '';
    } else {
        alert('Digite um valor para depositar!');
    }
}

function sacar() {
    // Criar lógica das cédulas disponíveis
    const cedulas = [200, 100, 50, 20, 10, 5, 2];
    const resultado = {};

    let valorSaque = Number(document.getElementById('valor-saque').value);

    if (verificarTransacaoNegativa(valorSaque)) {
        alert('O valor da transação não pode ser negativo.');
        document.getElementById('valor-saque').value = '';
        return;
    }

    let restante = valorSaque;


    if (!valorSaque) {
        alert('Digite um valor para sacar!');
        return;
    }

    if (valorSaque <= usuario.saldo) {
        for (const cedula of cedulas) {
            if (restante <= 0) break;

            const quantidade = Math.floor(restante / cedula);

            if (quantidade > 0) {
                resultado[cedula] = quantidade;
                restante -= cedula * quantidade;
            }
        }

        if (restante > 0) {
            alert(`Não é possível sacar R$ ${valorSaque},00 com as cédulas disponíveis.`);
            return;
        }

        usuario.saldo -= valorSaque;
        alert(`Saque de R$ ${valorSaque},00 realizado com sucesso!`);
        registrarHistorico('Saque', `R$ ${valorSaque},00`);
        document.getElementById('valor-saque').value = '';
    } else {
        alert('Saldo Insuficiente!');
    }
}

function registrarHistorico(tipoTransacao, valor) {
    let historico = document.getElementById('corpo-historico');
    let historicoVazio = document.getElementById('historico-vazio');
    let saldoAtual = `R$ ${usuario.saldo},00`
    id++;

    if (historico.contains(historicoVazio)) {
        historico.innerHTML = inserirLinhaDoHistorico(id, tipoTransacao, valor, saldoAtual);
    } else {
        historico.innerHTML += inserirLinhaDoHistorico(id, tipoTransacao, valor, saldoAtual);
    }
}

function verificarTransacaoNegativa(transacao) {
    return transacao < 0;
}

function inserirLinhaDoHistorico(id, tipoTransacao, valor, saldoAtual) {
    return `<tr>
            <td>${id}</td>
            <td>${tipoTransacao}</td>
            <td>${valor}</td>
            <td>${saldoAtual}</td>
            </tr>`
}

function sair() {
    window.location.href = 'index.html'
}