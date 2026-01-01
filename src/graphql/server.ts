import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

export const createGraphQLServer = async () => {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        introspection: true,
        plugins: [
            // Enable Apollo Sandbox landing page for interactive queries
            ApolloServerPluginLandingPageLocalDefault({
                embed: true,
                includeCookies: true,
            }),
        ],
    });

    await server.start();
    return expressMiddleware(server);
};
