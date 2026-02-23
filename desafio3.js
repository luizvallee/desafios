function validarBouncer(){
    // CAPTAR AS VARIÁVEIS
    const nome = document.getElementById('nome').value;
    const idadeRaw = document.getElementById('idade').value;
    const idade = idadeRaw === '' ? NaN : Number(idadeRaw);
    const msg = document.getElementById('mensagem-bouncer');

    if (!msg) return;

    // REGRA: bloquear (erro) se o nome estiver vazio OU se a idade for negativa
    if (!nome.trim()){
        msg.innerText = 'Erro: o nome não pode ficar vazio.';
        msg.style.color = 'red';
        return;
    }

    if (Number.isNaN(idade)){
        msg.innerText = 'Erro: digite uma idade válida.';
        msg.style.color = 'red';
        return;
    }

    if (idade < 0){
        msg.innerText = 'Erro: idade negativa não é permitida.';
        msg.style.color = 'red';
        return;
    }

    // Se passou por todas as verificações, libera acesso
    msg.innerText = 'Acesso liberado. Tudo certo!';
    msg.style.color = 'green';
}
