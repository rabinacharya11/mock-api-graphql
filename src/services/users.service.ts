import { User, CreateUserInput, UpdateUserInput } from '../models/user.model';
import { mockUsers } from '../data/users.data';
import { v4 as uuidv4 } from 'uuid';

class UsersService {
    private users: User[] = [...mockUsers];

    findAll(): User[] {
        return this.users;
    }

    findById(id: string): User | undefined {
        return this.users.find((user) => user.id === id);
    }

    findByEmail(email: string): User | undefined {
        return this.users.find((user) => user.email === email);
    }

    create(input: CreateUserInput): User {
        const newUser: User = {
            id: uuidv4(),
            name: input.name,
            email: input.email,
            age: input.age,
            avatar: input.avatar,
            role: input.role || 'user',
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.users.push(newUser);
        return newUser;
    }

    update(id: string, input: UpdateUserInput): User | null {
        const userIndex = this.users.findIndex((user) => user.id === id);

        if (userIndex === -1) {
            return null;
        }

        const updatedUser: User = {
            ...this.users[userIndex],
            ...input,
            updatedAt: new Date(),
        };

        this.users[userIndex] = updatedUser;
        return updatedUser;
    }

    delete(id: string): boolean {
        const userIndex = this.users.findIndex((user) => user.id === id);

        if (userIndex === -1) {
            return false;
        }

        this.users.splice(userIndex, 1);
        return true;
    }
}

export const usersService = new UsersService();
