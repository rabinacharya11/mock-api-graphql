export const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'Flutter Training Backend API',
        version: '1.0.0',
        description: 'Mock REST APIs and GraphQL server for Flutter training',
        contact: {
            name: 'API Support',
        },
    },
    servers: [
        {
            url: 'https://mock-server.rabinacharya.info.np',
            description: 'Production server',
        },
        {
            url: 'http://localhost:3000',
            description: 'Development server',
        },
    ],
    tags: [
        {
            name: 'Auth',
            description: 'Authentication endpoints',
        },
        {
            name: 'Users',
            description: 'User management endpoints (requires authentication)',
        },
        {
            name: 'Products',
            description: 'Product management endpoints (requires authentication)',
        },
        {
            name: 'Posts',
            description: 'Blog post management endpoints (requires authentication)',
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Enter your JWT token. Get it from /apis/login endpoint.',
            },
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    age: { type: 'number' },
                    avatar: { type: 'string' },
                    role: { type: 'string', enum: ['user', 'admin', 'moderator'] },
                    isActive: { type: 'boolean' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' },
                },
            },
            Product: {
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    name: { type: 'string' },
                    description: { type: 'string' },
                    price: { type: 'number' },
                    category: { type: 'string' },
                    imageUrl: { type: 'string' },
                    stock: { type: 'number' },
                    rating: { type: 'number' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' },
                },
            },
            Post: {
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    title: { type: 'string' },
                    content: { type: 'string' },
                    authorId: { type: 'string', format: 'uuid' },
                    authorName: { type: 'string' },
                    tags: { type: 'array', items: { type: 'string' } },
                    published: { type: 'boolean' },
                    views: { type: 'number' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' },
                },
            },
            LoginRequest: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                    username: { type: 'string', example: 'admin' },
                    password: { type: 'string', example: 'admin123' },
                },
            },
            LoginResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' },
                    data: {
                        type: 'object',
                        properties: {
                            accessToken: { type: 'string' },
                            tokenType: { type: 'string' },
                            expiresIn: { type: 'string' },
                            user: {
                                type: 'object',
                                properties: {
                                    username: { type: 'string' },
                                    role: { type: 'string' },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    security: [{ bearerAuth: [] }],
};

export const swaggerOptions = {
    swaggerDefinition,
    apis: ['./dist/routes/*.js', './src/routes/*.ts'],
};
