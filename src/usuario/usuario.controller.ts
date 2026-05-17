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
import { Public } from '../auth/decorators/public.decorator';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { RegisterUsuarioDto } from './dto/register-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuarioService } from './usuario.service';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Public()
  @Post('registro')
  async registro(@Body() dto: RegisterUsuarioDto) {
    const { usuario, info } = await this.usuarioService.registro(dto);
    return {
      code: 201,
      message: 'Usuario registrado exitosamente',
      data: {
        idUsuario: usuario.idUsuario,
        username: usuario.username,
        nombre: info.nombre,
        apellidos: info.apellidos,
        correo: info.correo,
        telefono: info.telefono,
      },
    };
  }

  @Post()
  create(@Body() dto: CreateUsuarioDto) {
    return this.usuarioService.create(dto);
  }

  @Get()
  findAll() {
    return this.usuarioService.findAll();
  }

  @Get('pacientes/activos')
  findPacientesActivos() {
    return this.usuarioService.findPacientesActivos();
  }

  @Get('doctores/activos')
  findDoctoresActivos() {
    return this.usuarioService.findDoctoresActivos();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUsuarioDto) {
    return this.usuarioService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Query('usuarioBaja') usuarioBaja: string) {
    return this.usuarioService.remove(id, usuarioBaja);
  }
}
