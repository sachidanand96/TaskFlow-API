import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import taskRouter from './src/routes/taskRoutes.js';
import { securityHeaders } from './src/middleware/security.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pipeline
app.use(helmet()); // Basic security headers
app.use(securityHeaders); // Custom security headers
app.use(cors()); // Enable cross-origin requests
app.use(morgan('dev')); // Request logging
app.use(express.json()); // Parse JSON bodies

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per window
});
app.use('/api/', apiLimiter);

// Routes (Versioned as per Pro Tips)
app.use('/api/v1/tasks', taskRouter);
// Original route format
app.use('/api/tasks', taskRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => console.log(`TaskFlow API running on port ${PORT}`));
