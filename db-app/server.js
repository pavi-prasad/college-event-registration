import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './db.js'
import userRouter from './routes/useRoutes.js'

dotenv.config()

const app =express()
app.use(cors())
app.use(express.json())
app.use('/auth',userRouter)


const port =process.env.PORT || 5000

app.listen(port,() => {
    console.log("server Stared")
})

connectDB()