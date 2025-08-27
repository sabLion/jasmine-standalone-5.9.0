//TEST.JS
//AQUI VAI FICAR O CÓDIGO FONTE
function inteiro(inteiro){
    return inteiro
}

function divisao (inteiro){
    if(inteiro % 3 == 0){
        return "Fizz"
    }
    if(inteiro % 5 == 0){
        return "Buzz"
    }
    return inteiro
}

function soma (a,b){
    return a + b
}

function multiplicacao (a,b,c){
    return a * b * c
}

function dividir (a,b) {
    if (b == 0) {
        return "Não é possível dividir por 0"
    }
    return a / b
}

function celsiusFahrenheit(c){
    return (c * 1.8) + 32

}
function fahrenheitCelsius (f){
    return (f - 32) / 1.8
}

function media (a,b,c){
    return (a + b + c) / 3
}

function caracteres(string){
    return string.length
}

function calculadora(a, b, operacao){
    if(operacao == "+"){
        return a + b
    }
    if(operacao == "-"){
        return a - b
    }
    if(operacao == "*"){
        return a * b
    }
    if(operacao == "/"){
        if(b == 0){
            return "Não é possível dividir por 0"
        }
        return a / b
    }
}