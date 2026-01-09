import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity'; // ✅ ชี้ไปที่ไฟล์ Entity ที่เรามีอยู่จริง

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  // ✅ Assignment 2: ฟังก์ชันค้นหาขั้นสูง
  async findAll(keyword?: string, minPrice?: number, maxPrice?: number, sort?: string): Promise<Product[]> {
    const filter: any = {};

    // 1. ค้นหา Keyword (ในชื่อ หรือ คำอธิบาย)
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },       // ชื่อมีคำนี้
        { description: { $regex: keyword, $options: 'i' } } // หรือคำอธิบายมีคำนี้
      ];
    }

    // 2. ช่วงราคา (Min - Max)
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = minPrice; // มากกว่าหรือเท่ากับ
      if (maxPrice !== undefined) filter.price.$lte = maxPrice; // น้อยกว่าหรือเท่ากับ
    }

    // สร้าง Query
    let query = this.productModel.find(filter);

    // 3. เรียงลำดับ (Sort)
    if (sort === 'desc') {
      query = query.sort({ price: -1 }); // แพง -> ถูก
    } else {
      query = query.sort({ price: 1 });  // ถูก -> แพง (Default)
    }

    return query.exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const updatedProduct = await this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true }).exec();
    if (!updatedProduct) throw new NotFoundException(`Product #${id} not found`);
    return updatedProduct;
  }

  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
    if (!deletedProduct) throw new NotFoundException(`Product #${id} not found`);
    return deletedProduct;
  }
}