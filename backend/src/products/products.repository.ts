import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './entities/product.entity';
import { ProductDoc } from './product.schema';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectModel(ProductDoc.name) private readonly model: Model<ProductDoc>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.model.find().sort({ id: 1 }).lean().exec();
  }

  findById(id: number): Promise<Product | null> {
    return this.model.findOne({ id }).lean().exec();
  }

  async create(data: Omit<Product, 'id'>): Promise<Product> {
    const last = await this.model.findOne().sort({ id: -1 }).lean().exec();
    const id = last ? last.id + 1 : 1;
    const created = await this.model.create({ id, ...data });
    return created.toObject();
  }

  updateStock(id: number, stock: number): Promise<Product | null> {
    return this.model
      .findOneAndUpdate({ id }, { stock }, { new: true })
      .lean()
      .exec();
  }
}
