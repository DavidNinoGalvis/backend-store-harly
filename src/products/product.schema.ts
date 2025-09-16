import { Schema, Document } from 'mongoose';

export const ProductSchema = new Schema({
  name: String,
  price: Number,
  category: String,
  stock: { type: Number, default: 0 },
  deleted: { type: Boolean, default: false },
  createdAt: { type: Date, default: () => new Date() },
  updatedAt: { type: Date, default: () => new Date() },
});

ProductSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

export interface Product extends Document {
  name: string;
  price: number;
  category?: string;
  stock: number;
  deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
