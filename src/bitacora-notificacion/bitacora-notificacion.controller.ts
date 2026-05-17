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
import { BitacoraNotificacionService } from './bitacora-notificacion.service';
import { CreateBitacoraNotificacionDto } from './dto/create-bitacora-notificacion.dto';
import { UpdateBitacoraNotificacionDto } from './dto/update-bitacora-notificacion.dto';

@Controller('bitacora-notificacion')
export class BitacoraNotificacionController {
  constructor(private readonly bitacoraService: BitacoraNotificacionService) {}

  @Post()
  create(@Body() dto: CreateBitacoraNotificacionDto) {
    return this.bitacoraService.create(dto);
  }

  @Get()
  findAll() {
    return this.bitacoraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bitacoraService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBitacoraNotificacionDto) {
    return this.bitacoraService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Query('usuarioBaja') usuarioBaja: string) {
    return this.bitacoraService.remove(id, usuarioBaja);
  }
}
