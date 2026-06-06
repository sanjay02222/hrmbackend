import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import * as dns from 'node:dns';
import * as cookieParser from 'cookie-parser';
import * as fs from 'fs';
import { join } from 'path';
import { UPLOADS_ROOT } from './paths';

async function bootstrap() {
  dns.setDefaultResultOrder('ipv4first');
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());

  // Ensure uploads directory exists (use UPLOADS_ROOT — cwd is wrong on some hosts e.g. cPanel)
  const uploadsDir = UPLOADS_ROOT;
  const subDirs = ['employees', 'notices', 'admins', 'popups'];

  if (!fs.existsSync(uploadsDir)) {
    console.log('📁 Creating uploads directory...');
    fs.mkdirSync(uploadsDir);
  }

  subDirs.forEach(dir => {
    const fullPath = join(uploadsDir, dir);
    if (!fs.existsSync(fullPath)) {
      console.log(`📁 Creating uploads/${dir} directory...`);
      fs.mkdirSync(fullPath);
    }
  });

  const dataSource = app.get(DataSource);

  // Production-safe schema patch for existing deployments:
  // ensure employees.branch exists before repositories with eager relations are queried.
  try {
    console.log('🔍 Checking/patching database schema...');
    // MySQL/MariaDB compatible ALTER statements. Use safe IF NOT EXISTS where supported.
    await dataSource.query(`
       ALTER TABLE employees
       ADD COLUMN IF NOT EXISTS branch VARCHAR(255) NOT NULL DEFAULT 'Kathmandu';
     `);
    await dataSource.query(`
       ALTER TABLE admins
       ADD COLUMN IF NOT EXISTS name VARCHAR(255),
       ADD COLUMN IF NOT EXISTS role VARCHAR(255) DEFAULT 'Branch Admin',
       ADD COLUMN IF NOT EXISTS branch VARCHAR(255),
       ADD COLUMN IF NOT EXISTS email VARCHAR(255),
       ADD COLUMN IF NOT EXISTS phone VARCHAR(50),
       ADD COLUMN IF NOT EXISTS photo TEXT;
     `);
    console.log('✅ Database schema check completed');
  } catch (error) {
    console.error('❌ Database schema patch failed:', error.message);
    // Do not crash the app for schema patch failures; log and continue.
  }

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CORS configuration
  app.enableCors({
    origin: true,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Grace International HR Management API')
    .setDescription('API documentation for Grace International HR Management System')
    .setVersion('1.0.0')
    .addTag('auth', 'Authentication endpoints')
    .addTag('employees', 'Employee management')
    .addTag('attendance', 'Attendance tracking')
    .addTag('leave-requests', 'Leave request management')
    .addTag('notices', 'Notice management')
    .addTag('ip-settings', 'IP address settings')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Start server
 const port = process.env.PORT || 3000;
await app.listen(port, '0.0.0.0');

console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation available at: http://localhost:${port}/api`);
}

bootstrap();
