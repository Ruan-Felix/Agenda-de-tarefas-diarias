const prompt = require('prompt-sync')()

let tarefas = []
let opcao = ''

function adicionarTarefa() {
    const descricao = prompt('Digite a descrição da tarefa: ')
    const horario = prompt('Digite o horário (ex: 14:00): ')
    tarefas.push({ descricao: descricao, horario: horario })
    console.log('Tarefa agendada!')
}

const listarTarefas = () => {
    if (tarefas.length === 0) {
        console.log('Nenhuma tarefa agendada.')
    } else {
        console.log('\n--- Tarefas do Dia ---')
        let i = 0
        while (i < tarefas.length) {
            console.log(`${i + 1}. [${tarefas[i].horario}] ${tarefas[i].descricao}`)
            i++
        }
    }
}

const removerTarefa = () => {
    listarTarefas()
    if (tarefas.length > 0) {
        const indice = Number(prompt('Digite o número da tarefa para remover: ')) - 1
        if (indice >= 0 && indice < tarefas.length) {
            tarefas.splice(indice, 1)
            console.log('Tarefa removida!')
        } else {
            console.log('Número inválido.')
        }
    }
}

do {
    console.log('\n1 - Adicionar tarefa')
    console.log('2 - Listar tarefas')
    console.log('3 - Remover tarefa')
    console.log('4 - Sair')
    opcao = prompt('Escolha uma opção: ')

    if (opcao === '1') {
        adicionarTarefa()
    } else if (opcao === '2') {
        listarTarefas()
    } else if (opcao === '3') {
        removerTarefa()
    } else if (opcao === '4') {
        console.log('Encerrando o sistema...')
    } else {
        console.log('Opção inválida!')
    }
} while (opcao !== '4')
