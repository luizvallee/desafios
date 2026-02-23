function validar() {
        // CAPTAR AS VARIÁVEIS
        const senha = document.getElementById('senha').value;
        const confirma = document.getElementById('senha2').value;
        const msg = document.getElementById('mensagem');

        // SE NÃO HOUVER ELEMENTO DE MENSAGEM, SAI
        if (!msg) return;

        // VALIDAÇÕES SIMPLES
        if (senha.length < 8) {
                msg.innerText = "Senha fraca: use pelo menos 8 caracteres.";
                msg.style.color = "red";
        } else if (senha !== confirma) {
                msg.innerText = "As senhas não coincidem. Verifique e tente novamente.";
                msg.style.color = "orange";
        } else {
                msg.innerText = "Cadastro realizado com sucesso.";
                msg.style.color = "green";
        }
}