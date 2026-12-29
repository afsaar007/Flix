import express from 'express'
import authController from '../controllers/auth.controllers.js'

const router = express.Router()

// user auth APIs
router.post('/user/register',authController.registerUser)
router.post('/user/loginUser',authController.loginUser)
router.post('/user/forgot-password', authController.forgotPassword);
router.post('/user/logoutUser',authController.logoutUser)


router.get('/all',authController.getAllUsers)

export default router
