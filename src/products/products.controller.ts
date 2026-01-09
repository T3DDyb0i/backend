import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // ✅ Assignment 2: รับ Query Params เพื่อส่งไปค้นหา
  @Get()
  findAll(
    @Query('keyword') keyword: string,
    @Query('minPrice') minPrice: string,
    @Query('maxPrice') maxPrice: string,
    @Query('sort') sort: string,
  ) {
    // แปลงค่าตัวเลขจาก String เป็น Number (ถ้ามีค่าส่งมา)
    const min = minPrice ? parseFloat(minPrice) : undefined;
    const max = maxPrice ? parseFloat(maxPrice) : undefined;
    
    return this.productsService.findAll(keyword, min, max, sort);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
  
  // (Optional) Endpoint สำหรับ Checkout หรือ Coupon ถ้ามี
  @Post('coupon')
  checkCoupon(@Body() body: any) {
      // Mock logic สำหรับคูปอง
      if (body.code === 'SAVE30') return { code: 'SAVE30', discount: 30, message: 'ส่วนลด 30% ใช้งานได้', category: 'all' };
      return { message: 'ไม่พบโค้ด' };
  }
}