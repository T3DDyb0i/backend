import { IsNotEmpty, IsString, IsNumber, Min, IsOptional, IsArray } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  image?: string;

  // ✅ Assignment 1: ตรวจสอบว่าเป็น Array และข้างในเป็น String
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  colors?: string[];
}