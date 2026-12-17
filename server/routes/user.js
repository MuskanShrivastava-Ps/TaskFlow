import {Router} from 'express';
import { UserRegister, UserLogin, getMe, updateProfile, changePassword} from '../controllers/user.js'
import AuthMiddleware from '../middleware/auth.js';
const route = Router();

route.post('/register',UserRegister);
route.post('/login',UserLogin);
route.get('/getme', AuthMiddleware, getMe);
route.put('/profile', AuthMiddleware, updateProfile);
route.put('/change-password', AuthMiddleware, changePassword);


export default route;  