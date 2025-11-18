import express from 'express';
import { genToken } from '../utils/hash.js';
import { createUser, verifyUser, attachTokenToUser } from '../services/userService.js';

const router = express.Router();

router.post('/api/auth/register', async (req, res, next) => {
  try {
    console.log('Registering user with data:', req.body);
    const { email, password, phone } = req.body;
    const u = await createUser({ email, password, phone });
    res.status(201).json(u);
  } catch (e) {
    console.log('Error registering user:', e);
    next(e);
  }
});

router.post('/api/auth/login', async (req, res, next) => {
  try {
    console.log('Logging in user with data:', req.body);
    const { email, password } = req.body;
    const user = await verifyUser({ email, password });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const token = genToken();
    await attachTokenToUser(user.id, token);
    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (e) {
    next(e);
  }
});

export default router;