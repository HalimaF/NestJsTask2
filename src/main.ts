import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Bootstrap function to initialize and start the NestJS application.
 * Configures CORS and starts the server on port 3000.
 */
async function bootstrap() {
  // Create NestJS application instance
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend integration and API testing
  app.enableCors({
    origin: true,           // Allow all origins in development
    credentials: true,      // Allow credentials in requests
  });
  
  // Start the server on port 3000
  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Products API is running on: http://localhost:${port}`);
  console.log(`📚 Health check available at: http://localhost:${port}/health`);
}

// Start the application with proper error handling
bootstrap().catch(error => {
  console.error('❌ Failed to start application:', error);
  process.exit(1);
});
