import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Min, IsInt } from 'class-validator';

@InputType()
export class CreateProductInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(() => Float)
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @Field(() => Int)
  @IsInt()
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}