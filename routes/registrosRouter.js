import { Router } from "express"
import controller from '../controllers/registrosController.js'

const router = Router()

router.get('/', controller.listar)
router.get('/:ID', controller.listarPorId)
router.post('/', controller.cadastrar)
router.put('/:ID', controller.alterar)
router.delete('/:ID', controller.excluir)


export default router
