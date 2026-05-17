import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsuarioInfoDto } from './dto/create-usuario-info.dto';
import { UpdateUsuarioInfoDto } from './dto/update-usuario-info.dto';
import { UsuarioInfo } from './entities/usuario-info.entity';

@Injectable()
export class UsuarioInfoService {
  constructor(
    @InjectRepository(UsuarioInfo)
    private readonly usuarioInfoRepository: Repository<UsuarioInfo>,
  ) {}

  create(dto: CreateUsuarioInfoDto): Promise<UsuarioInfo> {
    const entity = this.usuarioInfoRepository.create(dto);
    return this.usuarioInfoRepository.save(entity);
  }

  findAll(): Promise<UsuarioInfo[]> {
    return this.usuarioInfoRepository.find({
      where: { activo: true },
      relations: ['usuario'],
    });
  }

  async findOne(id: number): Promise<UsuarioInfo> {
    const entity = await this.usuarioInfoRepository.findOne({
      where: { idUsuarioInfo: id },
      relations: ['usuario'],
    });
    if (!entity) throw new NotFoundException(`UsuarioInfo #${id} no encontrado`);
    return entity;
  }

  async update(id: number, dto: UpdateUsuarioInfoDto): Promise<UsuarioInfo> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.usuarioInfoRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<UsuarioInfo> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.usuarioInfoRepository.save(entity);
  }
}
