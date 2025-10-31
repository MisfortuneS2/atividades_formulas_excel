// e11 = valor da prestação
// d11 = taxa de juros mensal
// c11 = numero de meses

let resposta = document.getElementById('resposta')

function principal(){
    let valorPrestacao = Number (document.getElementById('valorPrestacao').value)
    let taxaJurosMensal = Number (document.getElementById('taxaJurosMensal').value)
    let numMeses = Number (document.getElementById('numMeses').value)
    
    let valorFinal = ((1-(1 + taxaJurosMensal)**-numMeses)/taxaJurosMensal)*valorPrestacao

    resposta.innerHTML = `O valor futuro de sua capital é R$ ${valorFinal.toFixed(2)}`
}

principal()