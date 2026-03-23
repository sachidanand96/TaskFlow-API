import { z } from 'zod';

const taskSchema = z.object({
  text: z.string().min(3).max(255),
  completed: z.boolean().optional()
});

const updateSchema = z.object({
  text: z.string().min(3).max(255).optional(),
  completed: z.boolean().optional()
});

// In-memory store (temporary)
let tasks = [];
let currentId = 1;

// Utility function to find task index
const findTaskIndex = id => tasks.findIndex(task => task.id === id);

export const getTasks = (req, res) => {
  res.status(200).json(tasks);
};

export const getSingleTask = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json(task);
};

export const createTask = (req, res) => {
  try {
    const validatedData = taskSchema.parse(req.body);
    
    // Create new task
    const newTask = {
      id: currentId++,
      text: validatedData.text.trim(),
      completed: validatedData.completed || false,
      createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    res.status(201).json(newTask);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(400).json({ error: 'Invalid request payload' });
  }
};

export const updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = findTaskIndex(id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  try {
    const validatedData = updateSchema.parse(req.body);
    
    // Update task
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      text: validatedData.text !== undefined ? validatedData.text.trim() : tasks[taskIndex].text,
      completed: validatedData.completed !== undefined ? validatedData.completed : tasks[taskIndex].completed
    };
    
    res.status(200).json(tasks[taskIndex]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(400).json({ error: 'Invalid request payload' });
  }
};

export const deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = tasks.length;
  
  tasks = tasks.filter(task => task.id !== id);
  
  if (tasks.length === initialLength) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  res.status(204).end();
};
