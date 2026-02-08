import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as bodyParser from 'body-parser';
import basicAuth from 'express-basic-auth';
import { AppModule } from './app.module';
 
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Augmenter la limite du body pour les fichiers
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

  //configurer CORS pour permettre des requêtes depuis l'extérieur
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const SWAGGER_PATH = ['/docs'];
  const swaggerPassword = process.env.SWAGGER_PASSWORD ?? 'defaultPassword';

  app.use(
    SWAGGER_PATH,
    basicAuth({
      challenge: true,
      users: {
        admin: swaggerPassword,
      },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('SEND GOOD API - DEVELOPMENT')
    .setDescription('The Core API development description')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('SendGood Core APIs')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(
      `Application is running on: http://localhost:${process.env.PORT ?? 3000}`,
    );
    console.log( 
      `Swagger is running on: http://localhost:${
        process.env.PORT ?? 3000
      }/docs`,  
    ); 
  });
}
void bootstrap();
