import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config({ path: join(process.cwd(), '.env') });

async function bootstrap() {
  console.log('--- Startup Debug ---');
  console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Loaded' : 'MISSING');
  console.log('---------------------');

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  console.log('Starting server on port 3000...');
  
  await app.listen(3000);
}
bootstrap();
