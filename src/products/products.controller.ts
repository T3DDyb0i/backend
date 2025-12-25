import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() { return this.productsService.getAllProducts(); }

  //  Endpoint ดึงข้อมูลกราฟยอดขาย (สำหรับ Dashboard)
  @Get('stats')
  getStats() {
    return this.productsService.getSalesStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.productsService.getProductById(+id); }

  @Post()
  create(@Body() body: CreateProductDto) { 
    return this.productsService.createProduct(
      body.name, 
      body.price, 
      body.description, 
      body.category, 
      body.image
    ); 
  }

  //  Endpoint สำหรับเช็คคูปอง
  @Post('coupon')
  checkCoupon(@Body() body: { code: string }) {
    return this.productsService.validateCoupon(body.code);
  }

  //  แก้ไขใหม่: Endpoint สำหรับ Checkout ให้บันทึกข้อมูลเข้า Service จริงๆ
  @Post('checkout')
  placeOrder(@Body() body: { items: any[], total: number, coupon: string }) {
    console.log('====================================');
    console.log(' ได้รับคำสั่งซื้อใหม่แล้ว!');
    console.log(` สินค้า: ${body.items.length} รายการ`);
    console.log(` ราคาทั้งหมด: ${body.total.toLocaleString()} บาท`);
    console.log(` การใช้คูปอง: ${body.coupon || 'None'}`);
    console.log('====================================');
    
    // จุดสำคัญ: ต้องเรียกใช้ placeOrder ใน Service เพื่อทำการ push ข้อมูลลง array orders 
    // ไม่อย่างนั้น Dashboard จะไม่เห็นข้อมูลใหม่
    return this.productsService.placeOrder(body.items, body.total, body.coupon);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: CreateProductDto) { 
    return this.productsService.updateProduct(
      +id, 
      body.name, 
      body.price, 
      body.description, 
      body.category,
      body.image
    ); 
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.productsService.deleteProduct(+id); }
}