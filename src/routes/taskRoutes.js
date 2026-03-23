import { Router } from 'express';
import {
  getTasks,
  getSingleTask,
  createTask,
  updateTask,
  deleteTask
} from '../controllers/taskController.js';

const router = Router();

router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .get(getSingleTask)
  .put(updateTask)
  .delete(deleteTask);

export default router;
