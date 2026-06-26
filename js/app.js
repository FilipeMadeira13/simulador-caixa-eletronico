const usuarios = [];

function fazerLogin() {
    const nomeDigitado = document.getElementById('nome').value;
    const senhaDigitada = document.getElementById('senha').value;

    const usuario = usuarios.find(u => u.nome === nomeDigitado);

    if (!usuario) {
        alert('Acesso Negado');
        return;
    }

    if (usuario.senha === senhaDigitada) {
        sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
        window.location.href = 'conta.html';
    } else {
        alert('Acesso Negado');
    }
}

function cadastrarUsuario() {
    const valorNome = document.getElementById('novo-nome').value;
    const valorSenha = document.getElementById('nova-senha').value;

    const jaExiste = usuarios.some(u => u.nome === valorNome);

    if (jaExiste) {
        alert('Usuário já cadastrado!');
        return;
    }

    usuarios.push({ nome: valorNome, senha: valorSenha, saldo: 0 });
    alert('Usuário cadastrado com sucesso!');
}


