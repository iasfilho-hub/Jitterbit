import express from 'express'
import cors from 'cors'
import './config/database.js'
import { router } from './routes/orderRoutes.js'
import { authRouter } from './routes/authRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use(authRouter)
app.use(router)

export default app