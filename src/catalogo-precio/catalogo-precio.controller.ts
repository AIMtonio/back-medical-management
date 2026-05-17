import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CatalogoPrecioService } from './catalogo-precio.service';
import { CreateCatalogoPrecioDto } from './dto/create-catalogo-precio.dto';
import { UpdateCatalogoPrecioDto } from './dto/update-catalogo-precio.dto';

@Controller('catalogo-precio')
export class CatalogoPrecioController {
  constructor(private readonly catalogoPrecioService: CatalogoPrecioService) {}

  @Post()
  create(@Body() dto: CreateCatalogoPrecioDto) {
    return this.catalogoPrecioService.create(dto);
  }

  @Get()
  async findAll() {
    const precios = await this.catalogoPrecioService.findAll();
    return {
      total: precios.length,
      precios: precios.map((p) => ({
        idPrecio: p.idPrecio,
        actividad: p.actividad,
        costo: p.costo,
      })),
    };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.catalogoPrecioService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCatalogoPrecioDto) {
    return this.catalogoPrecioService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Query('usuarioBaja') usuarioBaja: string) {
    const precio = await this.catalogoPrecioService.remove(id, usuarioBaja);
    return {
      message: `El precio '${precio.actividad}' fue dado de baja correctamente`,
      idPrecio: precio.idPrecio,
      fechaBaja: precio.fechaBaja,
      usuarioBaja: precio.usuarioBaja,
    };
  }
}
