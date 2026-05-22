import express from 'express';
import { register, login, verify } from './auth-controller.js';
import { verifyToken } from './middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/verify', verifyToken, verify);

export default router;
