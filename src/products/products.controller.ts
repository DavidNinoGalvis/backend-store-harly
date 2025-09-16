import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  Put,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Post()
  create(@Body() body: any) {
    return this.productsService.create(body.name, body.price, body.category);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.productsService.delete(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.productsService.update(id, body);
  }

  @Get('search/basic')
  search(
    @Query('q') q = '',
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const p = parseInt(page as string, 10) || 1;
    const l = parseInt(limit as string, 10) || 10;
    return this.productsService.search(q as string, p, l);
  }

  @Get('by-category/:cat')
  byCategory(@Param('cat') cat: string) {
    return this.productsService.findByCategory(cat);
  }

  @Post(':id/stock')
  addStock(@Param('id') id: string, @Body('qty') qty: number) {
    return this.productsService.addStock(id, Number(qty || 0));
  }

  @Post(':id/soft-delete')
  softDelete(@Param('id') id: string) {
    return this.productsService.softDelete(id);
  }
}
