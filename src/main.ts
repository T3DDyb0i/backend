import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors(); 

  // ✅ แก้ตรงนี้: เพิ่ม transform: true
  // มันจะช่วยแปลง "999999" (string) ให้เป็น 999999 (number) อัตโนมัติก่อนตรวจ
  app.useGlobalPipes(new ValidationPipe({ 
    whitelist: true, 
    transform: true  // 👈 เพิ่มบรรทัดนี้ครับ สำคัญมาก!
  }));

  await app.listen(3000);
}
bootstrap();