import express from 'express';
import { creatTodo ,getTodo,getTodoById,updateTodo,patchTodo} from '../controllers/todo.controller.js';
const router = express.Router()

//add todo
router.post('/add', creatTodo)

//add get all todo
router.get('/',getTodo)

//add get todo by id
router.get('/:id',getTodoById)

router.put('/:id',updateTodo)

router.patch('/:id/toggle',patchTodo)

export default router;