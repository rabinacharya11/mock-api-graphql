import { setupApp } from './app';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        const app = await setupApp();

        app.listen(PORT, () => {
            console.log('\n🚀 Server is running!');
            console.log(`📍 Port: ${PORT}`);
            console.log(`\n📚 Available endpoints:`);
            console.log(`   - REST API: http://localhost:${PORT}/apis`);
            console.log(`   - GraphQL: http://localhost:${PORT}/graphql`);
            console.log(`   - Swagger Docs: http://localhost:${PORT}/apis/docs`);
            console.log(`\n✨ Ready for Flutter training!\n`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
