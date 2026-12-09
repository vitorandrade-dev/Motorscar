console.log("===Bem vindos a MOTORSCAR===")
const carros={
    hyundaihb20:{
    marca:"Hyundai",
    nome:"Hb20",
    cor:"Vermelho",
    modelo:"Turbo 2.0",
    ano:2015,
    preco:85000 
    },

    hondacivic:{
    marca:"Honda",
    nome:"Civic",
     cor:"preto",
      modelo:"1.5 Touring",
     ano:2020,
    preco:120000
    },

    toyotacorolla:{
        marca:"Toyota",
        nome:"Corolla",
        cor: "Prata",
        modelo: "2.0",
        ano: 2023,
        preco: 145000
    },
     bydseal:{
        marca:"BYD",
        nome:"Seal",
        cor:"Branco",
        modelo:"Eletrico",
        ano:2025,
        preco:250000
     }
}
 console.log("===Opções de Veiculos===")
 console.log("1- Hyundai Hb20")
 console.log("2- Honda Civic")
 console.log("3- Toyota Corolla")
 console.log("4- Byd Seal")


 const { sourceMapsEnabled } = require("process");
 const readline = require("readline");
 const entrada = readline.createInterface({
     input: process.stdin,
     output: process.stdout
 });
 entrada.question("Selecione um dos carros digitando as opções de 1-4:",(opcao)=>{
    opcao=Number(opcao)
let carroselecionado;
    switch(opcao){
        case 1:
           carroselecionado=carros.hyundaihb20
         break;

        case 2:
           carroselecionado=carros.hondacivic
        break;

        case 3:
            carroselecionado=carros.toyotacorolla
        break;

        case 4:
            carroselecionado=carros.bydseal
        break;
        default:
            console.log(" VEICULO não encontrado")
    }

    entrada.question("===OPÇÕES DE PAGAMENTO===\n 1-A vista\n2-Parcelado em 24x\nSelecione a forma de pagamento:",(formas)=>{
        formas=Number(formas)
        let preco=carroselecionado.preco
        if(formas===1){
        let desconto=preco-(0.15*preco)
        console.log("O seu veiculo recebeu 15% de desconto no valor final da compra.\nTotal da Compra:R$"+desconto+"")
    }
    else if(formas===2){
        let juros=preco+(0.20*preco)
        console.log("Parabéns pela a sua aquisição.\nTotal da compra:R$"+juros+"")
    }
    else{
        console.log("Forma de pagamento não encontrada.")
    }
    })
    
})