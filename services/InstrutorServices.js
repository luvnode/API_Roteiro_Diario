
import repository from '../repository/InstrutorRepository.js'

async function listar(Nome) {
    if (Nome) {
        const linhas = await repository.buscarPorNome(Nome)

        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum instrutor foi encontrado.'
            }
        }

        return { dados: linhas }
    }

    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}

async function listarPorId(ID) {
    const Instrutores = await repository.buscarPorId(ID)

    if (!Instrutores) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado.'
        }
    }

    return { dados: Instrutores }
}

async function cadastrar(Nome, Especialidade, Telefone) {
    if (!Nome || !Especialidade) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Nome e especialidade são obrigatórios.'
        }
    }

    const novoInstrutor = await repository.inserir(
        Nome, Especialidade, Telefone
    )

    return { dados: novoInstrutor }
}

async function alterar(ID, Nome, Especialidade, Telefone) {
    const atualizado = await repository.atualizar(
        ID, Nome, Especialidade, Telefone
    )

    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser alterado.'
        }
    }

    return {
        dados: {
            ID: Number(ID),
            Nome,
            Especialidade,
            Telefone
        }
    }
}

async function excluir(ID) {
    const excluido = await repository.deletar(ID)

    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser excluído.'
        }
    }

    return { erro: false }
}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir
}
