function validarDesconto(){
    // CAPTAR AS VARIÁVEIS
    const idade = Number(document.getElementById('idade').value);
    const estudante = document.getElementById('estudante').checked;
    const msg = document.getElementById('mensagem-desconto');

    if (!msg) return;

    // REGRAS: desconto se > 60 anos OU for estudante
    if (idade > 60 || estudante) {
        msg.innerText = "Parabéns — você tem direito ao desconto!";
        msg.style.color = "green";
    } else {
        msg.innerText = "Sem desconto — não atende aos requisitos.";
        msg.style.color = "red";
    }
}
