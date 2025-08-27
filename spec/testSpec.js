//TESTSPEC.JS
//AQUI VAI FICAR O TESTE
it ("Listagem", function () {
    expect (inteiro(1)).toBe (1)
    expect (inteiro(2)).toBe (2)
    expect (inteiro(3)).toBe (3)
})

it("Fizz Buzz", function(){
    expect(divisao(1)).toBe(1)
    expect(divisao(2)).toBe(2)
    expect(divisao(3)).toBe("Fizz")
    expect(divisao(4)).toBe(4)
    expect(divisao(5)).toBe("Buzz")
    expect(divisao(6)).toBe("Fizz")
    expect(divisao(7)).toBe(7)
    expect(divisao(8)).toBe(8)
    expect(divisao(9)).toBe("Fizz")
    expect(divisao(10)).toBe("Buzz")
})

it("Soma", function () {
    expect(soma(3,7)).toBe(10) // Vai dar certo
    // expect(soma(3,7)).toBe(11) //Vai dar errado
    expect(soma(4,6)).toBe(10)
})

it ("multiplicação", function () {
    expect (multiplicacao(2,3,4)).toBe (24)
    expect (multiplicacao(1,5,2)).toBe (10)
    expect (multiplicacao(1,0,3)).toBe (0)
})

it ("divisão", function () {
    expect (dividir(10,2)).toBe (5)
    expect (dividir(7,0)).toBe ("Não é possível dividir por 0")
}) 

it ("celsiusFahrenheit", function () {
    expect (celsiusFahrenheit (0)).toBe (32)
})

it ("fahrenheitCelsius", function () {
    expect (fahrenheitCelsius (32)).toBe (0)
})

it ("média", function () {
    expect (media(3,4,5)).toBe (4)
})

it("Caracteres", function() {
    expect(caracteres("hello")).toBe(5)
    expect(caracteres("12345")).toBe(5)
})

it("Calculadora", function() {
    expect(calculadora(2,3,"+")).toBe(5)
    expect(calculadora(5,2,"-")).toBe(3)
    expect(calculadora(4,3,"*")).toBe(12)
    expect(calculadora(10,2,"/")).toBe(5)
})