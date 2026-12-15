import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsService } from './products.service';
import { ProductsResolver } from './products.resolver';
import { ProductsRepository } from './products.repository';
import { ProductDoc, ProductSchema } from './product.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ProductDoc.name, schema: ProductSchema }]),
  ],
  providers: [ProductsResolver, ProductsService, ProductsRepository],
})
export class ProductsModule {}
