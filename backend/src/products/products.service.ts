import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { CreateProductInput } from './dto/create-product.input';
import { UpdateStockInput } from './dto/update-product.input';

@Injectable()
export class ProductsService {
  constructor(private readonly repository: ProductsRepository) {}

  findAll() {
    return this.repository.findAll();
  }

  async findOne(id: number) {
    const product = await this.repository.findById(id);
    if (!product) throw new NotFoundException(`Producto ${id} no encontrado`);
    return product;
  }

  create(input: CreateProductInput) {
    return this.repository.create(input);
  }

  async updateStock(input: UpdateStockInput) {
    const product = await this.repository.updateStock(input.id, input.stock);
    if (!product) throw new NotFoundException(`Producto ${input.id} no encontrado`);
    return product;
  }
}
