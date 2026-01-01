export interface User {
    id: string;
    name: string;
    email: string;
    age: number;
    avatar?: string;
    role: 'user' | 'admin' | 'moderator';
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserInput {
    name: string;
    email: string;
    age: number;
    avatar?: string;
    role?: 'user' | 'admin' | 'moderator';
}

export interface UpdateUserInput {
    name?: string;
    email?: string;
    age?: number;
    avatar?: string;
    role?: 'user' | 'admin' | 'moderator';
    isActive?: boolean;
}
