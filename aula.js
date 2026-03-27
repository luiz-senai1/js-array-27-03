// const prompt = require("prompt-sync")()
// let notas = []

// let soma = 0

// for( let i = 0; i < notas.lenght; i++){
//     soma += notas[i]
// }

// let media = soma / notas.length

// console.log(media)


// notas.push() // adiciona elemento na ultima posicao do vetor
// notas.pop() // remove o ultimo elemento do vetor
// notas.shift() // remove primeiro elemento do vetor
// notas.unshift("Banana") // adiciona elemento no primeiro indice do vetor

// const pessoa = [
//     {nome: "luiz", idade: 18},
//     {nome: "gustavo", idade: 19},
//     {nome: "campos", idade: 20}
// ]

// for(let chave in pessoa){
//     if(pessoa[chave].nome == "gustavo"){
//         console.log(`${pessoa[chave].nome}`)
//     }
// }

// for(let chave in pessoa){
//     console.log(pessoa[chave, 2].nome)
// }

// console.log(pessoa.filter(n => n.nome == "luiz"))

// 1) Crie um programa que dado um número imprima a sua tabuada.

// let numero = prompt('Insira o número para mostrar a tabuada: ')

// for(let i = 1; i <= 10; i++){
//     console.log(`${numero} x ${i} = ${numero*i}`)
// }

// 2) Crie um programa que seja capaz de percorrer uma lista de números e imprima cada número Par encontrado.

// let listaNumero = []

// let t = prompt(`Insira quantos valores deseja colocar na lista: `)

// for(let i = 1; i <= t; i++){
//     let numero = parseInt(prompt(`Insira o ${i}º numero: `))
//     listaNumero.push(numero)
// }

// for(let lista of listaNumero){
//     console.log(`${lista}`)
// }

// 3) Faça um programa que dado uma lista de nomes imprima os nomes que começem com a letra "V".

// let listaNome = ["vini", "valverde", "vinijr", "alves", "campos"]

// for(let lista of listaNome){
//     if(lista.startsWith("v")){
//         console.log(lista)
//     }
// }

// 4) Faça um programa que preencha uma lista com todos os números pares contidos no intervalo de 10 a 50;

// let listaNumero = []

// for(let i = 10; i <= 50; i++){
//     listaNumero.push(i)
// }

// console.log(listaNumero)

// 5) Dado uma lista com as médias tiradas pelos alunos. Imprima todas as médias que ficaram de recuperação (média < 5). Ex de lista = [2, 7, 3, 8, 10, 4]

// let listaNota = [2, 7, 3, 8, 10, 4]

// for(let nota of listaNota){
//     if(nota < 5){
//         console.log(`${nota}`)
//     }
// }

// 6) Dado uma lista com as notas tiradas pelos alunos. imprima a maior nota. Ex de lista de notas = [2, 7, 3, 8, 10, 4]

// let maiorNota = Number.MIN_SAFE_INTEGER
// let listaNota = [2, 7, 3, 8, 10, 4]

// for(let nota of listaNota){
//     if(maiorNota < nota){
//         maiorNota = nota
//     }
// }

// console.log(`A maior nota ${maiorNota}`)


