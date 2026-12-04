import conexao from '../settings/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('SELECT * from Registros')
    return linhas
}
async function buscarPorNome(Atividade) {
    const sql = 'SELECT * from Registros WHERE Atividade like ?'
    const [linhas] = await conexao.query(sql, [`%${Atividade}%`])
    return linhas
}
async function buscarPorId(ID) {
    const [linhas] = await conexao.query(
        'SELECT * FROM Registros WHERE ID = ?', [ID])
    return linhas[0]

}
async function inserir(Atividade, Status_atv) {
    const sql = 'INSERT INTO Registros(Atividade,Status_atv)VALUES(?,?)'
    const [resultado] = await conexao.query(sql, [Atividade, Status_atv])

    return {
        ID: resultado.insertId,
        Atividade,
        Status_atv
    }

}
async function atualizar(ID, Atividade, Status_atv) {
    const sql = 'update Registros set Atividade = ?, Status_atv = ? where ID = ?'
    const [resultado] = await conexao.query(sql, [Atividade, Status_atv, ID])
    return resultado.affectedRows > 0

}
async function deletar(ID) {
    const sql = 'delete from Registros where ID = ?'
    const [resultado] = await conexao.query(sql,[ID])
    return resultado.affectedRows > 0

}
export default {
    buscarTodos, buscarPorNome,
    buscarPorId, inserir,
    atualizar, deletar
}