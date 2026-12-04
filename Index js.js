const prompt = require('prompt-sync')()

let tarefas = []
let opcao = ''

function adicionar() {
    let t = prompt('Digite a tarefa: ')
    let i = 0
    while (tarefas[i] !== undefined) {
        i++
    }
    tarefas[i] = t
    console.log('Salvo')
}

const listar = () => {
    let tamanho = 0
    while (tarefas[tamanho] !== undefined) {
        tamanho++
    }

    for (let i = 0; i < tamanho; i++) {
        console.log((i + 1) + ' - ' + tarefas[i])
    }
}

do {
    console.log('1 - Adicionar')
    console.log('2 - Listar')
    console.log('3 - Sair')
    opcao = prompt('Escolha: ')

    if (opcao === '1') {
        adicionar()
    } else {
        if (opcao === '2') {
            listar()
        } else {
            if (opcao === '3') {
                console.log('Saindo')
            } else {
                console.log('Erro')
            }
        }
    }
} while (opcao !== '3')

console.log('Fim do programa')