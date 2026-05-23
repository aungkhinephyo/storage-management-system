import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CRITICAL: This allows your Angular app on port 4200 to communicate with NestJS on port 3000
  app.enableCors();

  await app.listen(3000);
}
bootstrap();
