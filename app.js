const btnReiniciar = document.getElementById('btn-reiniciar');

function sortear() {

    let qtd = parseInt(document.getElementById('quantidade').value);
    let min = parseInt(document.getElementById('de').value);
    let max = parseInt(document.getElementById('ate').value);

    const intervalo = (max - min) + 1;
    if (intervalo < qtd) {
        alert('Erro! A quantidade de números é maior do que o intervalo indicado');
        return [];
    }
    const numerosSorteados = new Set();

    while (numerosSorteados.size < qtd) {
        const numeroSorteado = Math.floor(Math.random() * intervalo + min);
        numerosSorteados.add(numeroSorteado);
    }

    const resultado = Array.from(numerosSorteados);
    const resultString = arrayToString(resultado);

    alterarStatusBotao('ativar');

    textoResultado(resultString);
}

function alterarStatusBotao(alteracao) {
    if (alteracao == 'ativar') {
        btnReiniciar.removeAttribute('disabled');
        btnReiniciar.className = 'container__botao';
    } else if (alteracao == 'inativar') {
        btnReiniciar.setAttribute('disabled', '');
        btnReiniciar.className = 'container__botao-desabilitado';
    } else {
        console.log('Erro! A função tem que receber uma string "ativar" ou "inativar" como parâmetro.');
    };
}

function textoResultado(texto) {
    document.getElementById('resultado').innerHTML = /*html*/ `
        <label class="texto__paragrafo">Números sorteados: ${texto}.</label>
    `;
}

function reiniciar() {
    const inputs = document.querySelectorAll('input');
    for (const input of inputs) {
        input.value = ''
    }
    alterarStatusBotao('inativar');
    
    const textoPadrao = 'nenhum até agora';
    textoResultado(textoPadrao);

}

function arrayToString(array){
    let ultimo;
    let normal;
    let resultado;
    const qtd = array.length;
    for (i=0;i<qtd;i++) {
        if (i==0) {
            resultado = array[i];
            continue;
        } else if (i == (qtd - 1)) {
            ultimo = ` e ${array[i]}`;
            resultado = resultado + ultimo;
            continue;
        }
        normal = `, ${array[i]}`;
        resultado = resultado + normal;
    }
    return resultado;
}