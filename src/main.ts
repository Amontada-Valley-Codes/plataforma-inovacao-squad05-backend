import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from "@nestjs/common"

async function bootstrap() {

  const app = await NestFactory.create(AppModule)
  const config = new DocumentBuilder()
    .setTitle('API feita para plataforma de inovação aberta corporativa')
    .setDescription(
      'Documentação da API de usuários, startups,ideias e desafios com NestJS + Prisma + Swagger'
    )
    .setVersion('1.0')
    .addTag('plataforma de inovação aberta corporativa')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'Authorization',
      in: 'header'
    })


    .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, document)

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(process.env.API_PORT ?? 3000)
}
bootstrap();