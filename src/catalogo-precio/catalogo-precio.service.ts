import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCatalogoPrecioDto } from './dto/create-catalogo-precio.dto';
import { UpdateCatalogoPrecioDto } from './dto/update-catalogo-precio.dto';
import { CatalogoPrecio } from './entities/catalogo-precio.entity';

@Injectable()
export class CatalogoPrecioService {
  constructor(
    @InjectRepository(CatalogoPrecio)
    private readonly catalogoPrecioRepository: Repository<CatalogoPrecio>,
  ) {}

  async create(dto: CreateCatalogoPrecioDto): Promise<CatalogoPrecio> {
    const exists = await this.catalogoPrecioRepository.findOne({
      where: { actividad: dto.actividad, activo: true },
    });
    if (exists) {
      throw new ConflictException(`Ya existe una actividad activa con el nombre '${dto.actividad}'`);
    }

    const entity = this.catalogoPrecioRepository.create({
      ...dto,
      activo: true,
      fechaAlta: new Date(),
    });
    return this.catalogoPrecioRepository.save(entity);
  }

  findAll(): Promise<CatalogoPrecio[]> {
    return this.catalogoPrecioRepository.find({ where: { activo: true } });
  }

  async findOne(id: number): Promise<CatalogoPrecio> {
    const entity = await this.catalogoPrecioRepository.findOne({
      where: { idPrecio: id },
    });
    if (!entity) throw new NotFoundException(`CatalogoPrecio #${id} no encontrado`);
    return entity;
  }

  async update(id: number, dto: UpdateCatalogoPrecioDto): Promise<CatalogoPrecio> {
    const entity = await this.findOne(id);
    if (dto.actividad && dto.actividad !== entity.actividad) {
      const exists = await this.catalogoPrecioRepository.findOne({
        where: { actividad: dto.actividad, activo: true },
      });
      if (exists) {
        throw new ConflictException(`Ya existe una actividad activa con el nombre '${dto.actividad}'`);
      }
    }
    Object.assign(entity, dto);
    entity.fechaModificacion = new Date();
    return this.catalogoPrecioRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<CatalogoPrecio> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.catalogoPrecioRepository.save(entity);
  }
}
