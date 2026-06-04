import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { DataSource } from 'typeorm';
import { AdminSeed } from './admin.seed';

async function runSeeds() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);
  
  try {
    const adminSeed = new AdminSeed(dataSource);
    await adminSeed.run();
    
    console.log('🎉 All seeds executed successfully!');
  } catch (error) {
    console.error('❌ Error running seeds:', error);
    process.exit(1);
  } finally {
    await app.close();
  }
}

runSeeds();
