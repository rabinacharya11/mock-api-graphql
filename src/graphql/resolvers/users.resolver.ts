import { usersService } from '../../services/users.service';

export const userResolvers = {
    Query: {
        users: () => usersService.findAll(),
        user: (_: any, { id }: { id: string }) => usersService.findById(id),
        userByEmail: (_: any, { email }: { email: string }) => usersService.findByEmail(email),
    },
    Mutation: {
        createUser: (_: any, { input }: any) => {
            const existingUser = usersService.findByEmail(input.email);
            if (existingUser) {
                throw new Error('Email already exists');
            }
            return usersService.create(input);
        },
        updateUser: (_: any, { id, input }: any) => {
            const updated = usersService.update(id, input);
            if (!updated) {
                throw new Error('User not found');
            }
            return updated;
        },
        deleteUser: (_: any, { id }: { id: string }) => {
            return usersService.delete(id);
        },
    },
};
