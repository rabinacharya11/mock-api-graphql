import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import apiRoutes from './routes';
import { swaggerOptions } from './swagger/swagger.config';
import { typeDefs } from './graphql/schema';
import { resolvers } from './graphql/resolvers';

const app: Express = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Health check endpoint
app.get('/', (_req: Request, res: Response) => {
    res.json({
        message: 'Flutter Training Backend API',
        version: '1.0.0',
        endpoints: {
            rest: '/apis',
            graphql: '/graphql',
            swagger: '/apis/docs',
        },
    });
});

// Swagger documentation with production-safe options
const swaggerSpec = swaggerJsdoc(swaggerOptions);
const swaggerUiOptions = {
    explorer: true,
    swaggerOptions: {
        url: '/apis/docs/swagger.json',
    },
};

// Serve swagger.json
app.get('/apis/docs/swagger.json', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

app.use('/apis/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// REST API routes
app.use('/apis', apiRoutes);

// Setup function to initialize GraphQL and error handlers
export const setupApp = async () => {
    // GraphQL Server with embedded Apollo Sandbox
    const apolloServer = new ApolloServer({
        typeDefs,
        resolvers,
        introspection: true,
        plugins: [
            // Use local default with embed for both dev and production
            ApolloServerPluginLandingPageLocalDefault({
                embed: true,
                includeCookies: true,
            }),
        ],
    });

    await apolloServer.start();

    app.use(
        '/graphql',
        cors(),
        bodyParser.json(),
        expressMiddleware(apolloServer)
    );

    // Error handling middleware (must be after all routes)
    app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
        console.error('Error:', err.message);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined,
        });
    });

    // 404 handler (must be last)
    app.use((_req: Request, res: Response) => {
        res.status(404).json({
            success: false,
            message: 'Route not found',
        });
    });

    return app;
};

export default app;
