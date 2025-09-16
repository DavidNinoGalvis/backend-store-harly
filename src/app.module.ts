import { Module, Controller, Get } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

@Controller()
class RootController {
  @Get('/')
  home() {
    return {
      message: 'Simple Store API',
      tips: ['GET /health', 'POST /users/register', 'GET /products'],
    };
  }

  @Get('health')
  health() {
    return { ok: true, time: new Date() };
  }
}

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://localhost:27017',
      {
        dbName: 'tienda-db',
      },
    ),
    UsersModule,
    ProductsModule,
  ],
  controllers: [RootController],
})
export class AppModule {}
