import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'; // 1. ต้อง import อันนี้
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    // 2. ใส่ Connection String ตรงนี้ (ถ้า Database ชื่ออื่นให้แก้ตรง /shop)
    MongooseModule.forRoot('mongodb://localhost:27017/sarawut_shop'), 
    ProductsModule,
  ],
})
export class AppModule {}