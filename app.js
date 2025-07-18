let listaDeNumerosSorteados = [];
let numerolimite = 10; // Limite de número aleatório
let numeroSecreto;
let tentativas = 1; // Número de tentativas
let limiteDeTentativas = 5; // Limite padrão de tentativas (para o modo fácil)
let modoSelecionado = ""; // Armazena o modo de jogo selecionado

function exibirTextoNaTela(tag, texto) {
    // Cria variável para exibir texto no HTML
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial() {
    // Exibe texto no HTML
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha um número de 1 a 10');
}

// Função para habilitar/desabilitar seletor de dificuldade e botão iniciar
function atualizarControlesDeDificuldade(habilitar) {
    const seletor = document.getElementById('dificuldade');
    const botaoIniciar = document.getElementById('iniciarJogo');
    if (habilitar) {
        seletor.removeAttribute('disabled');
        botaoIniciar.removeAttribute('disabled');
    } else {
        seletor.setAttribute('disabled', 1);
        botaoIniciar.setAttribute('disabled', 1);
    }
}


// Função para iniciar o jogo com a dificuldade escolhida
function iniciarJogo() {
    modoSelecionado = document.getElementById("dificuldade").value;

    // Definir o número de tentativas com base no modo selecionado
    if (modoSelecionado === "facil") {
        limiteDeTentativas = 5;
    } else if (modoSelecionado === "medio") {
        limiteDeTentativas = 3;
    } else if (modoSelecionado === "dificil") {
        limiteDeTentativas = 2;
    }
    atualizarControlesDeDificuldade(false); // Desabilita ao iniciar o jogo

    // Mostrar mensagem de boas-vindas e iniciar o jogo
    exibirTextoNaTela('h1', 'Jogo Começou!');
    exibirTextoNaTela('p', `Modo: ${modoSelecionado.charAt(0).toUpperCase() + modoSelecionado.slice(1)} - ${limiteDeTentativas} tentativas`);

    // Iniciar o jogo
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 0;

    // Habilitar os controles do jogo
 
    document.getElementById('botãoChute').removeAttribute('disabled');
    document.getElementById('iniciarJogo').setAttribute('disabled', 1);
    document.getElementById('reiniciar').setAttribute('disabled',1);
    document.querySelector ('input').removeAttribute ('disabled');
    atualizarEstadoBotaoChute(); // Atualiza estado do botão ao iniciar
}


// Função para habilitar/desabilitar o botão conforme o input
function atualizarEstadoBotaoChute() {
    const input = document.querySelector('input');
    const botaoChute = document.getElementById('botãoChute');
    if (input.value.trim() === '') {
        botaoChute.setAttribute('disabled', 1);
    } else {
        botaoChute.removeAttribute('disabled');
    }
}

// Função que verifica o chute
function verificarChute() {
    let chute = document.querySelector('input').value;

    
     // Validação: só permite números entre 1 e 10
    if (isNaN(chute) || chute < 1 || chute > 10) {
        exibirTextoNaTela('p', 'Por favor, digite um número entre 1 e 10.');
        limparCampo();
        atualizarEstadoBotaoChute();
        return;
    }

    tentativas++; // Incrementa o número de tentativas

    // Se o chute for igual ao número secreto
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você Acertou!');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativas}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('botãoChute').setAttribute('disabled', 1);
        document.querySelector ('input').setAttribute ('disabled',1);
        limparCampo();
    }
    // Se o chute não for igual
    else {
        // Exibe se o chute é maior ou menor que o número secreto
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }

       

        // Verifica se atingiu o limite de tentativas
        if (tentativas >= limiteDeTentativas) {
            exibirTextoNaTela('h1', 'Você Perdeu!');
            exibirTextoNaTela('p', `O número secreto era: ${numeroSecreto}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
            document.getElementById('botãoChute').setAttribute('disabled', 1); // Desabilita o botão de chute
        } else {
            // Limpa o campo de input e permite novo chute
            limparCampo();
            atualizarEstadoBotaoChute();
        }
    }
}

// Função que gera o número secreto
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numerolimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosNaLista == numerolimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

// Função que limpa o número chutado (retira do input)
function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}

// Função para reiniciar o jogo
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limiteDeTentativas >= tentativas;
    limparCampo();
    tentativas = 0; // Reseta as tentativas
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', 1);
    document.getElementById('botãoChute').setAttribute('disabled',1);
    document.querySelector('input').setAttribute('disabled', 1);
    document.getElementById('iniciarJogo').removeAttribute('disabled');
    atualizarControlesDeDificuldade(true); // Habilita ao reiniciar
}

// Adicione o evento ao input (após o DOM estar pronto)
window.onload = function() {
    document.querySelector('input').addEventListener('input', atualizarEstadoBotaoChute);
    atualizarEstadoBotaoChute(); // Garante estado inicial
        document.getElementById('iniciarJogo').addEventListener('click', iniciarJogo);
    document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);
}

