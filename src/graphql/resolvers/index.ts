import { userResolvers } from './users.resolver';
import { productResolvers } from './products.resolver';
import { postResolvers } from './posts.resolver';

export const resolvers = {
    Query: {
        ...userResolvers.Query,
        ...productResolvers.Query,
        ...postResolvers.Query,
    },
    Mutation: {
        ...userResolvers.Mutation,
        ...productResolvers.Mutation,
        ...postResolvers.Mutation,
    },
};
