// javascript simples do site

// alerta de boas vindas na home
function boasVindas() {
    alert("Bem-vindo a Pugs Burguer! Confira nosso cardapio.");
}

// mostra horario de funcionamento
function mostrarHorario() {
    alert("Funcionamos de segunda a domingo, das 11h as 23h.");
}

// validacao simples do formulario de contato
function validarFormulario() {
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var telefone = document.getElementById("telefone").value;
    var mensagem = document.getElementById("mensagem").value;
    var assunto = document.getElementById("assunto").value;
    var erro = document.getElementById("msg-erro");

    if (nome == "" || email == "" || telefone == "" || mensagem == "") {
        erro.innerHTML = "Por favor, preencha todos os campos.";
        return false;
    }

    if (assunto == "") {
        erro.innerHTML = "Selecione o tipo de contato.";
        return false;
    }

    // se passou na validacao
    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
    erro.innerHTML = "";
    return true;
}
