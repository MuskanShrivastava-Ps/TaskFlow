import {Router} from 'express';
const route = Router();
import getDashboardData from '../controllers/dashboard.js'
import AuthMiddleware from '../middleware/auth.js'

route.get('/', AuthMiddleware, getDashboardData);



export default route;  