function inserirvalor() {
    let = valor = [] = prompt("Insira o valor da venda")
}

function verstatusdavenda() {
    let = status = [] = ("Numero de vendas e o valor total vendido")
}

function valorDespesa() {
    let = despesa = [] = prompt ("Insira o valor de uma despesa")
}
function vertotaldespesas() {
    let = totalDespesa = [] = ("Valor total das despesas do dia")
}



function menu() {
    let escolha = 0
    do {
        escolha = prompt(
            `1) Inserir Valor de uma Venda
	2) Ver status das vendas do dia (numero de vendas e valor total vendido)
	3) Inserir Valor de uma Despesa 
	4) Ver total de despesas do dia
	0) Encerrar 
`
        )
        processso(escolha)
    }
    while (escolha != 0) {


    }
}
function processo(escolha) {
    switch (escolha) {
        case '1': inserirvalor()
            break;
        case '2': verstatusdavenda()
            break;
        case '3': inserirvalordespesa()
            break;
        case '4': vertotaldespesasdia()
            break;
            default("Escolha um numero de 1 a 4")
    }
    
}

