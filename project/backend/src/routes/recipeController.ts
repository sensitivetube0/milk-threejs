
import { Router } from 'express'
import { recipeSchema } from '@packages/zod-schemas'
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'
import {db} from '@packages/database'
import path from 'path'
import multer from 'multer'
import 'dotenv/config'


const upload = multer({ dest: 'uploads/' })

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})


const recipeRouter = Router()


recipeRouter.post('/', (req, res) => {

    const parseResult = recipeSchema.safeParse(req.body)

    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.name, details: parseResult.error.message,success:false })
    }

    const { title, ingredients, steps } = parseResult.data


    db.prepare('INSERT INTO recipes (title, ingredients, steps) VALUES (?, ?, ?)').run(title, JSON.stringify(ingredients), JSON.stringify(steps))

    res.status(200).json({ message: 'Recipe data received responding',success:true })

})





export { recipeRouter }