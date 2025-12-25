import { IsNotEmpty, IsNumber, IsString, IsUrl, Max, Min, IsOptional } from 'class-validator';

export class CreateProductDto {
  
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  @Max(1000000)
  price: number;

  @IsString()
  @IsNotEmpty()
  description: string;

  //  1. เพิ่มตรงนี้: อนุญาตให้รับ category ได้
  @IsString()
  @IsOptional() // ไม่บังคับ (ถ้าไม่ใส่ เดี๋ยวไปตั้ง Default ให้)
  category: string;

  @IsString()
  @IsOptional()
  image: string;
}