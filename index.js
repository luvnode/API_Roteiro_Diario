
import express from "express"
import dotenv from "dotenv"
import routerRegistro from "./routes/registrosRouter.js"
import routerInstrutor from "./routes/InstrutorRoutes.js"

dotenv.config()

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/registros", routerRegistro)
app.use("/instrutores", routerInstrutor)

app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`)
})