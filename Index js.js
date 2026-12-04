const prompt = require("prompt-sync")()

const tarefas = []

let opcao
let contador = 0

const adicionarTarefa = () => {
    let tarefa = prompt("Digite uma tarefa: ")

    if (tarefa !== "") {
        tarefas[contador] = tarefa
        contador++
        console.log("Tarefa adicionada!")
    }
}

function listarTarefas() {
    if (contador === 0) {
        console.log("Nenhuma tarefa cadastrada")
    } else {
        for (let i = 0; i < contador; i++) {
            console.log((i + 1) + " - " + tarefas[i])
        }
    }
}

function removerTarefa() {
    if (contador === 0) {
        console.log("Nenhuma tarefa para remover")
    } else {
        listarTarefas()

        let numero = Number(prompt("Número da tarefa para remover: "))

        if (numero >= 1 && numero <= contador) {
            for (let i = numero - 1; i < contador - 1; i++) {
                tarefas[i] = tarefas[i + 1]
            }

            contador--
            console.log("Tarefa removida!")
        } else {
            console.log("Número inválido!")
        }
    }
}

do {
    console.log("\nORGANIZADOR DE TAREFAS")
    console.log("1 - Adicionar tarefa")
    console.log("2 - Listar tarefas")
    console.log("3 - Remover tarefa")
    console.log("0 - Sair")

    opcao = Number(prompt("Escolha uma opção: "))

    if (opcao === 1) {
        adicionarTarefa()
    } else if (opcao === 2) {
        listarTarefas()
    } else if (opcao === 3) {
        removerTarefa()
    } else if (opcao !== 0) {
        console.log("Opção inválida!")
    }

} while (opcao !== 0)

console.log("Sistema encerrado!")
