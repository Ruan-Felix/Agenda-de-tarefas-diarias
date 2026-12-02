const prompt = require('prompt-sync')()

let tarefa1 = ''
let tarefa2 = ''
let tarefa3 = ''
let opcao = ''

const mostrar = () => {
    if (tarefa1 !== '') {
        console.log('1: ' + tarefa1)
    }
    if (tarefa2 !== '') {
        console.log('2: ' + tarefa2)
    }
    if (tarefa3 !== '') {
        console.log('3: ' + tarefa3)
    }
}

function cadastrar() {
    let t = prompt('Digite a tarefa: ')
    if (tarefa1 === '') {
        tarefa1 = t
        console.log('Salvo')
    } else {
        if (tarefa2 === '') {
            tarefa2 = t
            console.log('Salvo')
        } else {
            if (tarefa3 === '') {
                tarefa3 = t
                console.log('Salvo')
            } else {
                console.log('Cheio')
            }
        }
    }
}

do {
    console.log('1 - Adicionar')
    console.log('2 - Listar')
    console.log('3 - Sair')
    opcao = prompt('Escolha: ')

    if (opcao === '1') {
        cadastrar()
    } else {
        if (opcao === '2') {
            mostrar()
        } else {
            if (opcao === '3') {
                console.log('Saindo')
            } else {
                console.log('Erro')
            }
        }
    }
} while (opcao !== '3')

