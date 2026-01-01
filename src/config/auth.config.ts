// Hardcoded credentials for mock authentication
// In a real app, this would be stored securely in a database
export const AUTH_CONFIG = {
    // Mock users for login
    users: [
        {
            username: 'admin',
            password: 'admin123',
            role: 'admin',
        },
        {
            username: 'user',
            password: 'user123',
            role: 'user',
        },
        {
            username: 'test',
            password: 'test123',
            role: 'user',
        },
    ],

    // JWT Configuration
    jwtSecret: 'flutter-training-secret-key-2024',
    jwtExpiresIn: '24h',
};
