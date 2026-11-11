
/* =====================================
   1. EVENTOS
===================================== */

// Capturando os elementos do formulário
const formulario = document.querySelector("#formulario");

const nome = document.querySelector("#nome");
const cpf = document.querySelector("#cpf");
const cep = document.querySelector("#cep");
const email = document.querySelector("#email");
const estado = document.querySelector("#estado");


// Evento oninput: reagindo à digitação do CPF
cpf.addEventListener("input", () => {

    let valor = cpf.value;

    // Remove tudo que não for número
    valor = valor.replace(/\D/g, "");

    // Limita a 11 números
    valor = valor.slice(0, 11);

    cpf.value = valor;

});


// Evento oninput: reagindo à digitação do CEP
cep.addEventListener("input", () => {

    let valor = cep.value;

    valor = valor.replace(/\D/g, "");

    valor = valor.slice(0, 8);

    cep.value = valor;

});


// Evento onchange: verificando o estado selecionado
estado.addEventListener("change", () => {

    const estadoSelecionado = estado.value;

    if (estadoSelecionado !== "") {
        alert(`Estado selecionado: ${estadoSelecionado}`);
    }

});


/* =====================================
   2. MÉTODOS DE STRING
===================================== */

function analisarNome() {

    const nomeDigitado = nome.value;

    // length: quantidade de caracteres
    const quantidade = nomeDigitado.length;

    // slice: recorta os primeiros caracteres
    const primeiraParte = nomeDigitado.slice(0, 4);

    console.log("Nome:", nomeDigitado);
    console.log("Quantidade de caracteres:", quantidade);
    console.log("Primeiros quatro caracteres:", primeiraParte);

}


/* =====================================
   3. CONTROLE DE FLUXO
===================================== */

// Função para validar o cadastro
function validarCadastro() {

    const nomeDigitado = nome.value.trim();
    const cpfDigitado = cpf.value.replace(/\D/g, "");

    // Verifica se o nome possui pelo menos 3 caracteres
    if (nomeDigitado.length < 3) {

        alert("Digite seu nome completo!");

        return false;

    }

    // Verifica a quantidade de números do CPF
    if (cpfDigitado.length !== 11) {

        alert("O CPF deve possuir 11 números!");

        return false;

    }

    // Verifica se o e-mail foi preenchido
    if (email.value.trim() === "") {

        alert("Informe seu e-mail!");

        return false;

    }

    return true;

}


/* =====================================
   4. PERCORRENDO ELEMENTOS COM forEach
===================================== */

function verificarCampos() {

    const campos = document.querySelectorAll(
        "input[required], select[required]"
    );

    campos.forEach((campo) => {

        if (campo.value.trim() === "") {

            console.log("Campo não preenchido:", campo.name);

        } else {

            console.log("Campo preenchido:", campo.name);

        }

    });

}


/* =====================================
   5. OBJETOS E JSON
===================================== */

function criarObjetoCadastro() {

    // Criando um objeto com os dados
    const cadastro = {

        nome: nome.value,
        cpf: cpf.value,
        email: email.value,
        telefone: document.querySelector("#telefone").value,
        celular: document.querySelector("#celular").value,
        nascimento: document.querySelector("#nascimento").value,

        endereco: {
            cep: cep.value,
            rua: document.querySelector("#rua").value,
            numero: document.querySelector("#numero").value,
            bairro: document.querySelector("#bairro").value,
            cidade: document.querySelector("#cidade").value,
            estado: estado.value
        }

    };

    // Transformando objeto em texto JSON
    const textoJSON = JSON.stringify(cadastro);

    console.log("Dados em JSON:", textoJSON);

    // Transformando JSON novamente em objeto
    const objetoConvertido = JSON.parse(textoJSON);

    console.log("Objeto convertido:", objetoConvertido);

    // Template literal
    alert(`Cadastro realizado!

Nome: ${objetoConvertido.nome}
E-mail: ${objetoConvertido.email}
Cidade: ${objetoConvertido.endereco.cidade}`);

    return cadastro;

}


/* =====================================
   6. CHAMANDO UMA API COM FETCH
===================================== */

async function enviarAPI() {

    try {

        const resposta = await fetch(
            "https://postman-echo.com/post",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                // Enviando somente uma mensagem de demonstração
                body: JSON.stringify({
                    mensagem: "Novo cadastro recebido!"
                })

            }
        );

        // Verificando se a resposta foi bem-sucedida
        if (!resposta.ok) {

            throw new Error(`Erro ${resposta.status}`);

        }

        // Convertendo a resposta para JSON
        const resultado = await resposta.json();

        console.log("Resposta da API:", resultado.json);

        alert("Requisição enviada com sucesso!");

    } catch (erro) {

        console.log("Falha na requisição:", erro.message);

        alert("Não foi possível conectar à API.");

    }

}


/* =====================================
   7. EVENTO ONSUBMIT
===================================== */

formulario.addEventListener("submit", async (evento) => {

    // Cancela o comportamento padrão do formulário
    evento.preventDefault();

    // Verifica os campos obrigatórios
    verificarCampos();

    // Executa a validação
    if (!validarCadastro()) {

        return;

    }

    // Cria o objeto com os dados do cliente
    const cadastro = criarObjetoCadastro();

    console.log("Cadastro:", cadastro);

    // Faz a chamada à API
    await enviarAPI();

});
