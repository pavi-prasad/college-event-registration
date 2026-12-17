import express from 'express'
import { registerUser,loginUser,getEventDetails , getAdminpage} from '../controllers/userContoler.js'
import { authenticate , authorize } from '../middlewares/protect.js'

const router = express.Router()

    router.post('/register',registerUser)
    router.post('/login',loginUser)

    router.get('/event',authenticate,getEventDetails)
    router.get('/admin',authenticate,authorize,getAdminpage)


export default router