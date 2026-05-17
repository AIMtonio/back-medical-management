import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogoPrecioController } from './catalogo-precio.controller';
import { CatalogoPrecioService } from './catalogo-precio.service';
import { CatalogoPrecio } from './entities/catalogo-precio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CatalogoPrecio])],
  controllers: [CatalogoPrecioController],
  providers: [CatalogoPrecioService],
  exports: [CatalogoPrecioService],
})
export class CatalogoPrecioModule {}
