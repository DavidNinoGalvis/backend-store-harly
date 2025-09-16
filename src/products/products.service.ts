import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel('Product') private productModel: Model<Product>) {}

  create(name: string, price: number, category?: string) {
    return this.productModel.create({ name, price, category });
  }

  findAll() {
    return this.productModel.find({ deleted: false });
  }

  delete(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }

  update(id: string, data: any) {
    data.updatedAt = new Date();
    return this.productModel.findByIdAndUpdate(id, data, { new: true });
  }

  search(q: string, page: number, limit: number) {
    const filter = {
      name: new RegExp(q, 'i'),
      deleted: false,
    };
    return this.productModel
      .find(filter)
      .skip((page - 1) * limit)
      .limit(limit);
  }

  findByCategory(cat: string) {
    return this.productModel.find({ category: cat, deleted: false });
  }

  addStock(id: string, qty: number) {
    return this.productModel.findByIdAndUpdate(
      id,
      { $inc: { stock: qty }, $set: { updatedAt: new Date() } },
      { new: true },
    );
  }

  softDelete(id: string) {
    return this.productModel.findByIdAndUpdate(
      id,
      { deleted: true, updatedAt: new Date() },
      { new: true },
    );
  }
}
