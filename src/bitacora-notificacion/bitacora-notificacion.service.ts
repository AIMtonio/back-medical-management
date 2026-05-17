import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBitacoraNotificacionDto } from './dto/create-bitacora-notificacion.dto';
import { UpdateBitacoraNotificacionDto } from './dto/update-bitacora-notificacion.dto';
import { BitacoraNotificacion } from './entities/bitacora-notificacion.entity';

@Injectable()
export class BitacoraNotificacionService {
  constructor(
    @InjectRepository(BitacoraNotificacion)
    private readonly bitacoraRepository: Repository<BitacoraNotificacion>,
  ) {}

  create(dto: CreateBitacoraNotificacionDto): Promise<BitacoraNotificacion> {
    const entity = this.bitacoraRepository.create(dto);
    return this.bitacoraRepository.save(entity);
  }

  findAll(): Promise<BitacoraNotificacion[]> {
    return this.bitacoraRepository.find({
      where: { activo: true },
      relations: ['usuario'],
    });
  }

  async findOne(id: number): Promise<BitacoraNotificacion> {
    const entity = await this.bitacoraRepository.findOne({
      where: { idNotificacion: id },
      relations: ['usuario'],
    });
    if (!entity) throw new NotFoundException(`BitacoraNotificacion #${id} no encontrada`);
    return entity;
  }

  async update(id: number, dto: UpdateBitacoraNotificacionDto): Promise<BitacoraNotificacion> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.bitacoraRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<BitacoraNotificacion> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.bitacoraRepository.save(entity);
  }
}
