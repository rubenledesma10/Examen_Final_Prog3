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

  findOne(id: number) {
    const product = this.repository.findById(id);
    if (!product) throw new NotFoundException(`Producto ${id} no encontrado`);
    return product;
  }

  create(input: CreateProductInput) {
    return this.repository.create(input);
  }

  updateStock(input: UpdateStockInput) {
    const product = this.repository.updateStock(input.id, input.stock);
    if (!product) throw new NotFoundException(`Producto ${input.id} no encontrado`);
    return product;
  }
}