import express from 'express';
import { getPool } from '../config/database.js';

const router = express.Router();

router.get('/api/db/describe/users', async (req, res, next) => {
  console.log('Describing users table');
  try {
    const pool = getPool();
    if (pool) {
      const [columns] = await pool.query('DESCRIBE users');
      res.json({ table: 'users', columns });
    } else {
      res.json({ 
        table: 'users', 
        columns: [
          { Field: 'id', Type: 'INT', Null: 'NO', Key: 'PRI', Default: null, Extra: 'auto_increment' },
          { Field: 'email', Type: 'VARCHAR(255)', Null: 'NO', Key: 'UNI', Default: null, Extra: '' },
          { Field: 'phone', Type: 'VARCHAR(20)', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'password', Type: 'VARCHAR(255)', Null: 'NO', Key: '', Default: null, Extra: '' },
          { Field: 'token', Type: 'VARCHAR(255)', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'created_at', Type: 'DATETIME', Null: 'NO', Key: '', Default: 'CURRENT_TIMESTAMP', Extra: '' },
          { Field: 'updated_at', Type: 'DATETIME', Null: 'NO', Key: '', Default: 'CURRENT_TIMESTAMP', Extra: 'on update CURRENT_TIMESTAMP' },
        ]
      });
    }
  } catch (e) {
    console.log('Error describing users table:', e);
    next(e);
  }
});

router.get('/api/db/describe/tasks', async (req, res, next) => {
  try {
    const pool = getPool();
    if (pool) {
      const [columns] = await pool.query('DESCRIBE tasks');
      res.json({ table: 'tasks', columns });
    } else {
      res.json({ 
        table: 'tasks', 
        columns: [
          { Field: 'id', Type: 'INT', Null: 'NO', Key: 'PRI', Default: null, Extra: 'auto_increment' },
          { Field: 'user_id', Type: 'INT', Null: 'NO', Key: 'MUL', Default: null, Extra: '' },
          { Field: 'title', Type: 'VARCHAR(255)', Null: 'NO', Key: '', Default: null, Extra: '' },
          { Field: 'description', Type: 'TEXT', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'category', Type: 'VARCHAR(100)', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'priority', Type: 'VARCHAR(20)', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'due_date', Type: 'DATE', Null: 'YES', Key: '', Default: null, Extra: '' },
          { Field: 'completed', Type: 'TINYINT(1)', Null: 'NO', Key: '', Default: '0', Extra: '' },
          { Field: 'created_at', Type: 'DATETIME', Null: 'NO', Key: '', Default: 'CURRENT_TIMESTAMP', Extra: '' },
          { Field: 'updated_at', Type: 'DATETIME', Null: 'NO', Key: '', Default: 'CURRENT_TIMESTAMP', Extra: 'on update CURRENT_TIMESTAMP' },
        ]
      });
    }
  } catch (e) {
    next(e);
  }
});

router.get('/api/db/info', async (req, res, next) => {
  try {
    const pool = getPool();
    if (pool) {
      const [databases] = await pool.query('SHOW DATABASES');
      const [tables] = await pool.query('SHOW TABLES');
      res.json({ 
        databases: databases.map(d => Object.values(d)[0]),
        tables: tables.map(t => Object.values(t)[0]),
        status: 'MySQL connected'
      });
    } else {
      res.json({ 
        databases: [],
        tables: ['users (in-memory)', 'tasks (in-memory)'],
        status: 'Using in-memory stores'
      });
    }
  } catch (e) {
    next(e);
  }
});

export default router;