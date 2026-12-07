import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiNotFoundResponse, ApiTags } from '@nestjs/swagger';
import {
  ApiOkPaginatedResponse,
  ApiPaginationQuery,
  Paginate,
} from 'nestjs-paginate';
import type { PaginateQuery } from 'nestjs-paginate';
import { Product } from './product.entity';
import { productPaginationConfig, ProductsService } from './products.service';

@ApiTags('Categories')
@Controller('categories')
export class CategoryProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get(':categoryId/products')
  @ApiPaginationQuery(productPaginationConfig)
  @ApiOkPaginatedResponse(Product, productPaginationConfig)
  @ApiNotFoundResponse({ description: 'Category not found' })
  findByCategory(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Paginate() query: PaginateQuery,
  ) {
    return this.productsService.findByCategory(categoryId, query);
  }
}
