import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AUTH_CONFIG } from '../config/auth.config';

export interface AuthRequest extends Request {
    user?: {
        username: string;
        role: string;
    };
}

export const authMiddleware = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.',
        });
        return;
    }

    // Extract token from "Bearer <token>" format
    const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : authHeader;

    try {
        const decoded = jwt.verify(token, AUTH_CONFIG.jwtSecret) as {
            username: string;
            role: string;
        };

        req.user = decoded;
        next();
    } catch {
        res.status(401).json({
            success: false,
            message: 'Invalid or expired token.',
        });
    }
};
