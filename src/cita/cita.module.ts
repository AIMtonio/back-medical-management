import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogoPrecio } from '../catalogo-precio/entities/catalogo-precio.entity';
import { UsuarioInfo } from '../usuario-info/entities/usuario-info.entity';
import { Usuario } from '../usuario/entities/usuario.entity';
import { CitaController } from './cita.controller';
import { CitaService } from './cita.service';
import { Cita } from './entities/cita.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cita, Usuario, CatalogoPrecio, UsuarioInfo])],
  controllers: [CitaController],
  providers: [CitaService],
  exports: [CitaService],
})
export class CitaModule {}
