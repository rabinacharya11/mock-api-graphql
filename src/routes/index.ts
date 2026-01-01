import { Router } from 'express';
import usersRoutes from './users.routes';
import productsRoutes from './products.routes';
import postsRoutes from './posts.routes';
import authRoutes from './auth.routes';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Public routes (no auth required)
router.use('/', authRoutes);

// Protected routes (auth required)
router.use('/users', authMiddleware, usersRoutes);
router.use('/products', authMiddleware, productsRoutes);
router.use('/posts', authMiddleware, postsRoutes);

export default router;
