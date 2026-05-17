import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTipoUsuarioDto } from './dto/create-tipo-usuario.dto';
import { UpdateTipoUsuarioDto } from './dto/update-tipo-usuario.dto';
import { TipoUsuario } from './entities/tipo-usuario.entity';

@Injectable()
export class TipoUsuarioService {
  constructor(
    @InjectRepository(TipoUsuario)
    private readonly tipoUsuarioRepository: Repository<TipoUsuario>,
  ) {}

  create(dto: CreateTipoUsuarioDto): Promise<TipoUsuario> {
    const entity = this.tipoUsuarioRepository.create(dto);
    return this.tipoUsuarioRepository.save(entity);
  }

  findAll(): Promise<TipoUsuario[]> {
    return this.tipoUsuarioRepository.find({ where: { activo: true } });
  }

  async findOne(id: number): Promise<TipoUsuario> {
    const entity = await this.tipoUsuarioRepository.findOne({
      where: { idTipoUsuario: id },
    });
    if (!entity) throw new NotFoundException(`TipoUsuario #${id} no encontrado`);
    return entity;
  }

  async update(id: number, dto: UpdateTipoUsuarioDto): Promise<TipoUsuario> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.tipoUsuarioRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<TipoUsuario> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.tipoUsuarioRepository.save(entity);
  }
}
