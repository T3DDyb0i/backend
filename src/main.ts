import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // เปิด CORS เพื่อให้ Frontend (Port 3000) คุยกับ Backend ได้
  app.enableCors(); 
  
  // ✅ เปลี่ยนเป็น 3001 (เพื่อไม่ให้ชนกับ Frontend)
  await app.listen(3001); 
}
bootstrap();