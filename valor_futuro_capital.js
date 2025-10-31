// e5 = capital atual
// d5 = taxa de juros mensal
// c5 = numero de meses

let resposta = document.getElementById('resposta')

function principal(){
    let capitalAtual = Number (document.getElementById('capitalAtual').value)
    let taxaJurosMensal = Number (document.getElementById('taxaJurosMensal').value)
    let numMeses = Number (document.getElementById('numMeses').value)
    
    let valorFinal = capitalAtual * (1 + taxaJurosMensal) ** numMeses

    resposta.innerHTML += `O valor futuro de sua capital é R$ ${valorFinal.toFixed(2)}`
}

principal()