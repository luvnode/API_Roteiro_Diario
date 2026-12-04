import { json } from 'express';
import service from '../services/InstrutorServices.js'

async function listar(req, res) {
    try {
        const { Nome } = req.query
        const resultado = await service.listar(Nome)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)

    } catch (error) {
        console.error(error)
        res.status(500).json({
            mensagem: 'Erro ao buscar os instrutores no banco de dados'
        })
    }
}

async function listarPorId(req, res) {
    try {
        const { ID } = req.params
        const resultado = await service.listarPorId(ID)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)

    } catch (error) {
        console.error(error)
        res.status(500).json({
            mensagem: 'Erro ao buscar o instrutor no banco de dados'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { Nome, Especialidade, Telefone } = req.body

        const resultado = await service.cadastrar(
            Nome, Especialidade, Telefone
        )

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.status(201).json({
            mensagem: 'Instrutor cadastrado com sucesso.',
            Instrutor: resultado.dados
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({
            mensagem: 'Erro ao cadastrar instrutor no banco de dados'
        })
    }
}

async function alterar(req, res) {
    try {
        const { ID } = req.params
        const { Nome, Especialidade, Telefone } = req.body

        const resultado = await service.alterar(
            ID, Nome, Especialidade, Telefone
        )

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json({
            mensagem: 'Instrutor alterado com sucesso.',
            Instrutor: resultado.dados
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({
            mensagem: 'Erro ao alterar instrutor no banco de dados'
        })
    }
}

async function excluir(req, res) {
    try {
        const { ID } = req.params
        const resultado = await service.excluir(ID)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json({
            mensagem: 'Instrutor excluído com sucesso.'
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({
            mensagem: 'Erro ao excluir instrutor no banco de dados'
        })
    }
}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir
}
