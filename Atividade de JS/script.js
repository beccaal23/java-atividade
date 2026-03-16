
//L01A - Celsius para Fahrenheit
// F = (9 * C + 160) / 5

function L01A() { 
    
let C = Number(prompt("Digite a temperatura em Celsius"))

let F = (9 * C + 160) / 5

console.log("Fahrenheit:" + F)
}


// L01B - Fahrenheit para Celsius
// C = (F -32 * 5) / 9

function L01B() {
     let f = Number(prompt("Digite a temperatura em Fahrenheit:"))

 let c = (f - 32) * (5 / 9)

console.log("Celsius: " + c)
}



// L01C - Volume de uma lata

function L01C() {
let r = Number(prompt("Digite o raio"))
let a = Number(prompt("Digite a altura"))

let volume = (3.14 * r**2 * a)

console.log("volume:"+ volume)
}


//L01D - Combustível de viagem

function L01D() {
let tempo = Number(prompt("Tempo da viagem"))
let velocidade = Number(prompt("Velocidade média"))

let distancia = tempo * velocidade
let litros = distancia / 12

console.log("Velocidade: " + velocidade +"Tempo: " + tempo +"Distância: " + distancia +
    "Litros: " + litros)
}


// L01E - Prestação em atraso

function L01E() {

let valor = Number(prompt("Valor da dívida"))
let taxa = Number(prompt("Taxa de juros"))
let tempo = Number(prompt("Tempo de atraso"))
let prestacao = valor + (valor * taxa/100 * tempo)

console.log("Prestacao:" + prestacao)
}


// L01F - Troca de valores

function L01F() {

let one = Number(prompt("Valor de A"))
let two = Number(prompt("Valor de B"))
let temperatura = one
one = two
two = temperatura 

console.log( "A:" + one)
console.log("B:" + two) 
}


//L01G -  Operações entre ABCD

function L01G() {

let a2 = Number(prompt(" valor de A"))
let b2 = Number(prompt(" valor de B"))
let c2 = Number(prompt(" valor de C"))
let d2 = Number(prompt(" valor de D"))


console.log("Somas:")
console.log("A+B =", a2 + b2)
console.log("A+C =", a2 + c2)
console.log("A+D =", a2 + d2)
console.log("B+C =", b2 + c2)
console.log("B+D =", b2 + d2)
console.log("C+D =", c2 + d2)

console.log("Multiplicações:")
console.log("A*B =", a2 * b2)
console.log("A*C =", a2 * c2)
console.log("A*D =", a2 * d2)
console.log("B*C =", b2 * c2)
console.log("B*D =", b2 * d2)
console.log("C*D =", c2 * d2) 
}


//l01H - Volume caixa retangular

function L01H() {
    let comprimento2 = Number(prompt("Comprimento"))
let largura2 = Number(prompt("Largura")) 
let altura2 = Number (prompt("Altura"))

let volume = comprimento2 *largura2 * altura2

console.log("Volume: " + volume) 
}


//l01I -  Quadrado da diferença

function L01I() {

let a3 = Number(prompt("valor A"))
let b3 = Number(prompt ("Valor B"))

let resultado = (a3 - b3) * (a3 - b3)

console.log("Resultado: " + resultado) 
}



//L01J - Dólar para Real
 function L01J() {

let cotacao = Number(prompt("valor da cotacao dolar"))
let dolares = Number(prompt("valor dolar que possui"))
let reais = dolares * cotacao

console.log ("valor em reais:" + reais) 
}



//L01K  - Real para Dólar

function L01K() {

let cotacao2 = Number(prompt("valor cotacao dolar"))
let reais2 = Number(prompt("valor reais que possui"))
let dolares2 = reais2/cotacao2

console.log("valor em dolares2:" + dolares2)
}


//  L01L - Soma dos quadrados

function L01L() {

let r = Number(prompt("Digite R"))
let s = Number(prompt("Digite S"))
let t = Number(prompt("Digite T"))

let resultado2 = r*r + s*s + t*t 

console.log ("Resultado2: " + resultado2)
}



// L01M - Quadrado da soma

function L01M() {

let w1 = Number(prompt("Volume W"))
let x1 = Number(prompt("Valor X"))
let y1 = Number(prompt("Valor Y"))

let resultado3 = (w1 + x1 + y1) ** 2

console.log("Resultado3:" + resultado3)
}



