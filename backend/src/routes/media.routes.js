import express from 'express'
import multer from 'multer'
import mediaController from '../controllers/media.controllers.js'
import authMiddleware from '../middleware/auth.middleware.js'


const router = express.Router()
const upload= multer({ storage:multer.memoryStorage()})


router.post('/user/createVideo',authMiddleware, upload.single('video'),mediaController.createVideo)


router.get('/',mediaController.getMedia)


export default router