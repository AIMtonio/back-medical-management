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
import { CreateUsuarioInfoDto } from './dto/create-usuario-info.dto';
import { UpdateUsuarioInfoDto } from './dto/update-usuario-info.dto';
import { UsuarioInfoService } from './usuario-info.service';

@Controller('usuario-info')
export class UsuarioInfoController {
  constructor(private readonly usuarioInfoService: UsuarioInfoService) {}

  @Post()
  create(@Body() dto: CreateUsuarioInfoDto) {
    return this.usuarioInfoService.create(dto);
  }

  @Get()
  findAll() {
    return this.usuarioInfoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioInfoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUsuarioInfoDto) {
    return this.usuarioInfoService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Query('usuarioBaja') usuarioBaja: string) {
    return this.usuarioInfoService.remove(id, usuarioBaja);
  }
}
