// camelcase

// Criação das Variaveis
const botaoPlayPause = document.getElementById("play-pause");
const audio = document.getElementById("audio-capitulo");

const botaoProximoCapitulo = document.getElementById('proximo');
const botaoCapituloAnterio = document.getElementById('anterior');
const textCapitulo = document.getElementById('capitulo');
const qtdCapitulos = 10


let taTocando = false;
let capituloAtual = 1;




// Tocar Faixar
function tocarFaixa() {
    audio.play();
    taTocando = true;
    console.log('clicou');
    console.log("Deu Play");

    botaoPlayPause.classList.add("tocando");
}

// Pausar Faixar
function pausarFaixa() {
    audio.pause();
    taTocando = false;
    console.log('clicou');
    console.log("Deu Pause");

    botaoPlayPause.classList.remove("tocando");

}

// Tocar ou Pausar
function tocarOuPausar() {
    if (taTocando === true) {
        pausarFaixa();
    }
    else {
        tocarFaixa();
    }

}

// Proximo Capitulo da Faixa
function proximoCapitulo() {
    pausarFaixa()

    if (capituloAtual < qtdCapitulos) {
        capituloAtual = capituloAtual + 1;
    }
    else {
        capituloAtual = 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textCapitulo.innerText = "Capítulo " + capituloAtual

}

// Capitulo Anterior da Faixa
function capituloAnterior() {
    pausarFaixa()

    if (capituloAtual === 1) {
        capituloAtual = qtdCapitulos;
    }
    else {
        capituloAtual = capituloAtual - 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textCapitulo.innerText = "Capítulo " + capituloAtual

}


botaoPlayPause.addEventListener('click', tocarOuPausar);
botaoProximoCapitulo.addEventListener('click', proximoCapitulo);
botaoCapituloAnterio.addEventListener('click', capituloAnterior);