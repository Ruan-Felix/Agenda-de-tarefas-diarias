
const prompt = require("prompt-sync")()

let tarefas = []
let opcao

function adicionarTarefa() {
    let nome = prompt("Digite o nome da tarefa: ")
    let horario = prompt("Digite o horário da tarefa: ")

    tarefas.push({nome, horario})

    console.log("Tarefa adicionada com sucesso!")
}

const listarTarefas = () => {
    if (tarefas.length === 0) {
        console.log("Nenhuma tarefa cadastrada")
    } else {
        console.log("Lista de tarefas:")

        let i = 0

        while (i < tarefas.length) {
            console.log((i + 1) + " - " + tarefas[i].nome + " às " + tarefas[i].horario)
            i++
        }
    }
}

function removerTarefa() {
    listarTarefas()

    let numero = Number(prompt("Digite o número da tarefa que deseja remover: "))

    if (numero > 0 && numero <= tarefas.length) {
        tarefas.splice(numero - 1, 1)
        console.log("Tarefa removida com sucesso!")
    } else {
        console.log("Número inválido!")
    }
}

do {
    console.log("\n===== AGENDA DE TAREFAS =====")
    console.log("1 - Adicionar tarefa")
    console.log("2 - Listar tarefas")
    console.log("3 - Remover tarefa")
    console.log("4 - Sair")

    opcao = prompt("Escolha uma opção: ")

    if (opcao === "1") {
        adicionarTarefa()
    } else if (opcao === "2") {
        listarTarefas()
    } else if (opcao === "3") {
        removerTarefa()
    } else if (opcao === "4") {
        console.log("Sistema encerrado!")
    } else {
        console.log("Opção inválida!")
    }

} while (opcao !== "4")
console.log("Obrigado por utilizar o sistema de tarefas!")