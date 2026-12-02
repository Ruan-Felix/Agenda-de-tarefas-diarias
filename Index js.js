const prompt = require('prompt-sync')()

let tarefa = " "
let tarefa1 = " "
let tarefa2 = " "
let tarefa3 = " "
let opcao = " "

const mostrar = (tarefa) => {
    if (tarefa1 === " " && tarefa2 === " " && tarefa3 === " ") {
        return "Nenhuma tarefa cadastrada."
    }

    if (tarefa1 !== 0) {
        console.log('1: ' + tarefa1)
    }
    if (tarefa2 !== 0) {
        console.log('2: ' + tarefa2)
    }
    if (tarefa3 !== 0) {
        console.log('3: ' + tarefa3)
    }
}

function cadastrar(t) {
    if (tarefa1 !== " " && tarefa2 !== " " && tarefa3 !== " ") {
        return "Cheio!"
    }

    let t = prompt("Digite a tarefa: ")

    if (t === " ") {
        return "Erro: A tarefa não pode ficar vazia."
    }

    if (tarefa1 === " ") {
        tarefa1 = t1
    } else if (tarefa2 === " ") {
        tarefa2 = t2
    } else if (tarefa3 === " ") {
        tarefa3 = t3
    }
    console.log(t1)
    console.log(t2)
    console.log(t3)
    console.log("Salvo!")
}

do {
    console.log("1 - Adicionar")
    console.log("2 - Listar")
    console.log("3 - Sair")
    opcao = prompt("Escolha: ")

    if (opcao === "1") {
        cadastrar(tarefa)
    } else if (opcao === "2") {
        mostrar(opcao)
    } else if (opcao === "3") {
        console.log("Saindo...")
    } else {
        console.log("Erro: Opção inválida.")
    }
} while (opcao !== "3")

console.log(opcao)