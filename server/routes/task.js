import { Router } from 'express';
import { GetTasks, createTask, updateTask, updateTaskStatus, deleteTask } from '../controllers/task.js'
import AuthMiddleware from '../middleware/auth.js';
const route = Router();

route.get('/', AuthMiddleware, GetTasks);
route.post('/', AuthMiddleware, createTask);
route.put('/:id', AuthMiddleware, updateTask);
route.patch('/:id', AuthMiddleware, updateTaskStatus);
route.delete('/:id', AuthMiddleware, deleteTask);

export default route;  