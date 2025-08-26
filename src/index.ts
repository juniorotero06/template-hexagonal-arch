import 'dotenv/config';
import { Server } from './interfaces/http/Server';
import { DatabaseFactory } from './infrastructure/database/DatabaseFactory';

async function bootstrap() {
  try {
    // Initialize database connection
    const database = DatabaseFactory.create();
    await database.connect();
    console.log('✅ Database connected successfully');

    // Start HTTP server
    const server = new Server();
    await server.start();
    console.log('✅ Server started successfully');
  } catch (error) {
    console.error('❌ Failed to start application:', error);
    process.exit(1);
  }
}

bootstrap(); 