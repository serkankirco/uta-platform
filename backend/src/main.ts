import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Frontend'in (Next.js :3001) backend'e ulaşabilmesi için CORS aç
  app.enableCors({
    origin: [
      'http://localhost:3001', 
      'http://localhost:3000', 
      'http://uta.lvh.me:3001'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // DTO dekoratörlerinin çalışması için global ValidationPipe
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = 3000;
  await app.listen(port);
  console.log(`🚀 Backend çalışıyor: http://localhost:${port}`);
}
bootstrap();
