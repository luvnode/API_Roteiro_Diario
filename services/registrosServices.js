
import repository from '../repository/registrosRepository.js'

async function listar(Atividade) {
    if (Atividade) {
        const linhas = await repository.buscarPorNome(Atividade)

        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhuma atividade foi encontrada.'
            }
        }

        return { dados: linhas }
    }

    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}

async function listarPorId(ID) {
    const registro = await repository.buscarPorId(ID)

    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado.'
        }
    }

    return { dados: registro }
}

async function cadastrar(Atividade, Status_atv) {
    if (!Atividade) {
        return {
            erro: true,
            status: 400,
            mensagem: 'A atividade é obrigatória.'
        }
    }

    const novoRegistro = await repository.inserir(Atividade, Status_atv)

    return { dados: novoRegistro }
}

async function alterar(ID, Atividade, Status_atv) {
    const atualizado = await repository.atualizar(ID, Atividade, Status_atv)

    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser alterado.'
        }
    }

    return {
        dados: {
            ID: Number(ID),
            Atividade,
            Status_atv
        }
    }
}

async function excluir(ID) {
    const excluido = await repository.deletar(ID)

    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser excluído.'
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
