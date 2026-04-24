

import express from 'express'
import cors from 'cors'
import { recipeRouter } from './routes/recipeController'
const app = express()


app.use(cors())
app.use(express.json())

app.use('/recipes',recipeRouter)
app.get('/', (req, res) => {
    res.send('Welcome to the Milk API!')
})

const PORT = process.env.PORT ? Number(process.env.PORT) : 8080
const HOST = '0.0.0.0'
app.listen(PORT, HOST, (err) => {
    if (err) {
        console.error('Error starting server:', err)
    } 
        console.log(`Server is running on http://${HOST}:${PORT}`)
    
})

