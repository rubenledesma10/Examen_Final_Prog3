import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsResolver } from './products.resolver';
import { ProductsRepository } from './products.repository';

@Module({
  providers: [ProductsResolver, ProductsService, ProductsRepository],
})
export class ProductsModule {}