// d8 = taxa de juros mensal
// c8 = numero de meses
// e8 = valor de depósito regular

function principal(){
    let valorDepositoRegular = Number (document.getElementById('valorDepositoRegular').value)
    let taxaJurosMensal = Number (document.getElementById('taxaJurosMensal').value)
    let numMeses = Number (document.getElementById('numMeses').value)
    
    let valorFinal = (1 + taxaJurosMensal)*(((1 + taxaJurosMensal)**numMeses-1)/taxaJurosMensal)*valorDepositoRegular

    resposta.innerHTML += `O valor futuro de sua capital é R$ ${valorFinal.toFixed(2)}`
}