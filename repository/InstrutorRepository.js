
import conexao from '../settings/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('SELECT * FROM Instrutores')
    return linhas
}

async function buscarPorNome(Nome) {
    const sql = 'SELECT * FROM Instrutores WHERE Nome LIKE ?'
    const [linhas] = await conexao.query(sql, [`%${Nome}%`])
    return linhas
}

async function buscarPorId(ID) {
    const [linhas] = await conexao.query(
        'SELECT * FROM Instrutores WHERE ID = ?', [ID]
    )
    return linhas[0]
}

async function inserir(Nome, Especialidade, Telefone) {
    const sql = 'INSERT INTO Instrutores (Nome, Especialidade, Telefone) VALUES (?, ?, ?)'
    const [resultado] = await conexao.query(sql, [Nome, Especialidade, Telefone])

    return {
        ID: resultado.insertId,
        Nome,
        Especialidade,
        Telefone
    }
}

async function atualizar(ID, Nome, Especialidade, Telefone) {
    const sql = 'UPDATE Instrutores SET Nome = ?, Especialidade = ?, Telefone = ? WHERE ID = ?'
    const [resultado] = await conexao.query(sql, [Nome, Especialidade, Telefone, ID])

    return resultado.affectedRows > 0
}

async function deletar(ID) {
    const sql = 'DELETE FROM Instrutores WHERE ID = ?'
    const [resultado] = await conexao.query(sql, [ID])

    return resultado.affectedRows > 0
}

export default {
    buscarTodos,
    buscarPorNome,
    buscarPorId,
    inserir,
    atualizar,
    deletar
}
