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
import { CitaService } from './cita.service';
import { AsignarCitaDto } from './dto/asignar-cita.dto';
import { CreateCitaDto } from './dto/create-cita.dto';
import { EditarCitaDto } from './dto/editar-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';

@Controller('cita')
export class CitaController {
  constructor(private readonly citaService: CitaService) {}

  @Post('asignar')
  asignar(@Body() dto: AsignarCitaDto) {
    return this.citaService.asignar(dto);
  }

  @Patch(':id/editar')
  editar(@Param('id', ParseIntPipe) id: number, @Body() dto: EditarCitaDto) {
    return this.citaService.editar(id, dto);
  }

  @Get('usuario/:idUsuario')
  findByUsuario(@Param('idUsuario', ParseIntPipe) idUsuario: number) {
    return this.citaService.findByUsuario(idUsuario);
  }

  @Post()
  create(@Body() dto: CreateCitaDto) {
    return this.citaService.create(dto);
  }

  @Get()
  findAll() {
    return this.citaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.citaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCitaDto) {
    return this.citaService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Query('usuarioBaja') usuarioBaja: string) {
    const cita = await this.citaService.remove(id, usuarioBaja);
    return {
      message: `La cita #${cita.idCita} fue dada de baja correctamente`,
      idCita: cita.idCita,
      fechaHora: cita.fechaHora,
      fechaBaja: cita.fechaBaja,
      usuarioBaja: cita.usuarioBaja,
    };
  }
}
