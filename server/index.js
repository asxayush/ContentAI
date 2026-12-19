import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import { connectDb } from './lib/db.js'
import authRouter from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import contentRouter from './routes/content.route.js'

const app = express()

app.use(
    cors (
        {
            origin: process.env.CLIENT_URL,
            credentials: true
        }
    )
)
app.use(express.json())
app.use(cookieParser())

const PORT = process.env.PORT

app.get("/health", (req, res) => {
    res.json("hello from server")
})

app.use("/api/auth", authRouter)
app.use("/api/content", contentRouter)

app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`);
    connectDb()
})