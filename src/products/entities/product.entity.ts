import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  description: string;

  @Prop()
  category: string;

  @Prop()
  image: string;

  // ✅ Assignment 1: เก็บสีเป็น Array (เช่น ["Red", "Blue"])
  @Prop([String])
  colors: string[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);