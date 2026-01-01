import { Request, Response } from 'express';
import { usersService } from '../services/users.service';

export const getAllUsers = (req: Request, res: Response) => {
    const users = usersService.findAll();
    res.json({
        success: true,
        data: users,
        count: users.length,
    });
};

export const getUserById = (req: Request, res: Response) => {
    const { id } = req.params;
    const user = usersService.findById(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found',
        });
    }

    res.json({
        success: true,
        data: user,
    });
};

export const createUser = (req: Request, res: Response) => {
    const { name, email, age, avatar, role } = req.body;

    // Check if email already exists
    const existingUser = usersService.findByEmail(email);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'Email already exists',
        });
    }

    const newUser = usersService.create({ name, email, age, avatar, role });

    res.status(201).json({
        success: true,
        data: newUser,
        message: 'User created successfully',
    });
};

export const updateUser = (req: Request, res: Response) => {
    const { id } = req.params;
    const updates = req.body;

    const updatedUser = usersService.update(id, updates);

    if (!updatedUser) {
        return res.status(404).json({
            success: false,
            message: 'User not found',
        });
    }

    res.json({
        success: true,
        data: updatedUser,
        message: 'User updated successfully',
    });
};

export const deleteUser = (req: Request, res: Response) => {
    const { id } = req.params;
    const deleted = usersService.delete(id);

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: 'User not found',
        });
    }

    res.json({
        success: true,
        message: 'User deleted successfully',
    });
};
