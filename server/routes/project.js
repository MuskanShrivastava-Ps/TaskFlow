import {Router} from 'express';
const route = Router();
import { GetAllProjects, CreateProject, getById, updateById, deleteById } from '../controllers/project.js'
import AuthMiddleware from '../middleware/auth.js';



route.post('/', AuthMiddleware, CreateProject);
route.get('/', AuthMiddleware, GetAllProjects);
route.get('/:id', AuthMiddleware, getById);
route.put('/:id', AuthMiddleware, updateById);
route.delete('/:id', AuthMiddleware, deleteById);




export default route;   