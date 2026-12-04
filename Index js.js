const pormpt = require('prompt-sync)()
const tarefas = []

let opcao
let contador = 0

const adicionarTarefa = () => {
    let tarefa = prompt("Digite a tarefa:")
    tarefas[contador] = tarefa
    contador++
    alert("Tarefa adicionada!")
}

function listarTarefas() {
    if (tarefas[0] === undefined) {
        alert("Nenhuma tarefa cadastrada")
    } else {
        for (let i = 0; i < contador; i++) {
            alert((i + 1) + " - " + tarefas[i])
        }
    }
}

function removerTarefa() {
    listarTarefas()

    let numero = Number(prompt("Digite o número da tarefa para remover:"))
    let novaLista = []
    let novoContador = 0

    for (let i = 0; i < contador; i++) {
        if (i !== numero - 1) {
            novaLista[novoContador] = tarefas[i]
            novoContador++
        }
    }

    for (let i = 0; i < novoContador; i++) {
        tarefas[i] = novaLista[i]
    }

    contador = novoContador

    alert("Tarefa removida!")
}

do {
    opcao = Number(prompt(
        "ORGANIZADOR DE TAREFAS\n\n" +
        "1 - Adicionar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Remover tarefa\n" +
        "0 - Sair"
    ))

    if (opcao === 1) {
        adicionarTarefa()
    } else if (opcao === 2) {
        listarTarefas()
    } else if (opcao === 3) {
        removerTarefa()
    } else if (opcao !== 0) {
        alert("Opção inválida!")
    }

} while (opcao !== 0)

alert("Sistema encerrado!")
