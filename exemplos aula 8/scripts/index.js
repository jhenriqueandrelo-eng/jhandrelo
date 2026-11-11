
// =====================================
// HUNTER X HUNTER - SCRIPT.JS
// =====================================

// Selecionando os elementos do HTML
const formulario = document.querySelector("#formulario");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const idade = document.querySelector("#idade");
const personagem = document.querySelector("#personagem");
const motivo = document.querySelector("#motivo");


// =====================================
// 1. EVENTO INPUT
// =====================================

// Mostra a quantidade de caracteres digitados no nome
nome.addEventListener("input", function () {
    console.log("Nome digitado: " + nome.value);

    if (nome.value.length < 3) {
        nome.style.borderColor = "red";
    } else {
        nome.style.borderColor = "#78c850";
    }
});


// =====================================
// 2. EVENTO CHANGE
// =====================================

// Identifica o personagem escolhido
personagem.addEventListener("change", function () {
    alert(`Você escolheu ${personagem.value}!`);
});


// =====================================
// 3. FUNÇÃO PARA VALIDAR O CADASTRO
// =====================================

function validarCadastro() {

    if (nome.value.trim().length < 3) {
        alert("Digite um nome com pelo menos 3 caracteres!");
        nome.focus();
        return false;
    }

    if (email.value.trim() === "") {
        alert("Digite seu e-mail!");
        email.focus();
        return false;
    }

    if (idade.value < 1 || idade.value === "") {
        alert("Digite uma idade válida!");
        idade.focus();
        return false;
    }

    if (personagem.value === "") {
        alert("Escolha seu personagem favorito!");
        personagem.focus();
        return false;
    }

    return true;
}


// =====================================
// 4. CRIANDO UM OBJETO
// =====================================

function criarCadastro() {

    const cadastro = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        idade: Number(idade.value),
        personagemFavorito: personagem.value,
        motivo: motivo.value.trim()
    };

    return cadastro;
}


// =====================================
// 5. UTILIZANDO JSON
// =====================================

function converterJSON(cadastro) {

    // Transformando objeto em JSON
    const dadosJSON = JSON.stringify(cadastro);

    console.log("Dados em JSON:");
    console.log(dadosJSON);

    // Convertendo JSON novamente em objeto
    const objetoConvertido = JSON.parse(dadosJSON);

    return objetoConvertido;
}


// =====================================
// 6. ENVIANDO DADOS PARA UMA API
// =====================================

async function enviarCadastro(cadastro) {

    try {

        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(cadastro)
            }
        );

        if (!resposta.ok) {
            throw new Error("Erro ao enviar inscrição!");
        }

        const resultado = await resposta.json();

        console.log("Resposta da API:", resultado);

        alert(
            `Parabéns, ${cadastro.nome}!
Sua inscrição para o Exame Hunter foi enviada!`
        );

        formulario.reset();

    } catch (erro) {

        console.error("Erro:", erro);

        alert("Não foi possível enviar sua inscrição. Tente novamente.");

    }
}


// =====================================
// 7. EVENTO SUBMIT
// =====================================

formulario.addEventListener("submit", async function (evento) {

    // Impede o recarregamento da página
    evento.preventDefault();

    // Verifica os dados
    if (!validarCadastro()) {
        return;
    }

    // Cria o objeto
    const cadastro = criarCadastro();

    // Converte os dados
    const dados = converterJSON(cadastro);

    // Exibe os dados no console
    console.log("Cadastro realizado:");
    console.log(dados);

    // Envia para a API
    await enviarCadastro(dados);

});


// =====================================
// 8. FOREACH
// =====================================

const etapasHunter = [
    "Inscrição realizada",
    "Teste físico",
    "Teste de inteligência",
    "Avaliação final"
];

etapasHunter.forEach(function (etapa, indice) {

    console.log(`${indice + 1}ª etapa: ${etapa}`);

});
