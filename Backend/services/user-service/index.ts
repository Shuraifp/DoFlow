import express from 'express'
import mongoose from 'mongoose'
import connectDB  from './src/config/db'
const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.send('hello world')
})

connectDB()
app.listen(port, () => {
    console.log('app is listening on port ', port)
})