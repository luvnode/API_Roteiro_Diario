import { json } from 'express';
import service from "../services/registrosServices.js"

async function listar(req, res) {
    try {
        const { Atividade } = req.query
        const resultado = await service.listar(Atividade)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados'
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
        res.status(500).json({
            mensagem: 'Erro ao buscar os registros diários no banco de dados'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { Atividade, Status_atv } = req.body
        const resultado = await service.cadastrar(Atividade, Status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar registros diários no banco de dados'
        })
    }
}

async function alterar(req, res) {
    try {
        const { ID } = req.params
        const { Atividade, Status_atv } = req.body
        const resultado = await service.alterar(ID, Atividade, Status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json({
            mensagem: 'Registro diário alterado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar registros diários no banco de dados'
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
            mensagem: 'Registro diário excluído com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir registros diários no banco de dados'
        })
    }
}

export default {
    listar, listarPorId, cadastrar, alterar, excluir
}
