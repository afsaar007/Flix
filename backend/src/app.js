import cors from 'cors'
import express from 'express'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import mediaRoutes from './routes/media.routes.js'

import path from 'path'
import { fileURLToPath } from 'url'

const app = express()

//deploy
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json())
app.use(cookieParser())

//API routes
app.use('/api/auth',authRoutes)
app.use('/api/media', mediaRoutes)

//React static files
app.use(express.static(path.join(__dirname,'../public')))

app.get('/{*spalt}',(req,res)=>{
    res.sendFile(path.join(__dirname,'../public/index.html'))
})


//404 handler
app.use((req,res)=>{
res.status(404).json({message:'Routes not found'})
})


export default app