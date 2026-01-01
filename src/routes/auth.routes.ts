import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { AUTH_CONFIG } from '../config/auth.config';

const router = Router();

/**
 * @swagger
 * /apis/login:
 *   post:
 *     summary: Login to get JWT token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                     tokenType:
 *                       type: string
 *                     expiresIn:
 *                       type: string
 *                     user:
 *                       type: object
 *                       properties:
 *                         username:
 *                           type: string
 *                         role:
 *                           type: string
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: 'Username and password are required',
        });
    }

    // Find user in hardcoded credentials
    const user = AUTH_CONFIG.users.find(
        (u) => u.username === username && u.password === password
    );

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Invalid username or password',
        });
    }

    // Generate JWT token (expires in 24 hours = 86400 seconds)
    const token = jwt.sign(
        {
            username: user.username,
            role: user.role,
        },
        AUTH_CONFIG.jwtSecret,
        { expiresIn: 86400 }
    );

    res.json({
        success: true,
        message: 'Login successful',
        data: {
            accessToken: token,
            tokenType: 'Bearer',
            expiresIn: AUTH_CONFIG.jwtExpiresIn,
            user: {
                username: user.username,
                role: user.role,
            },
        },
    });
});

export default router;
