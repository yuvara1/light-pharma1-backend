import express from 'express';
import cors from 'cors';

import('dotenv/config').catch(() => {});

import { initDatabase } from './config/database.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import dbRoutes from './routes/db.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Initialize database
await initDatabase();

// Routes
app.use(authRoutes);
app.use(taskRoutes);
app.use(dbRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Light Pharma API is running',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      tasks: {
        list: 'GET /api/tasks',
        get: 'GET /api/tasks/:id',
        create: 'POST /api/tasks',
        update: 'PUT /api/tasks/:id',
        delete: 'DELETE /api/tasks/:id'
      },
      database: {
        info: 'GET /api/db/info',
        describeUsers: 'GET /api/db/describe/users',
        describeTasks: 'GET /api/db/describe/tasks'
      }
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err && err.status ? err.status : 500;
  const body = err && err.error ? err : { error: err && err.message ? err.message : 'Internal server error' };
  res.status(status).json(body);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default app;