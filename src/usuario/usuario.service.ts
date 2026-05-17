import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { DataSource, Repository } from 'typeorm';
import { UsuarioInfo } from '../usuario-info/entities/usuario-info.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { RegisterUsuarioDto } from './dto/register-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly dataSource: DataSource,
  ) {}

  async registro(dto: RegisterUsuarioDto): Promise<{ usuario: Usuario; info: UsuarioInfo }> {
    const exists = await this.usuarioRepository.findOne({
      where: { username: dto.username },
    });
    if (exists) {
      throw new ConflictException(`El username '${dto.username}' ya está en uso`);
    }

    return this.dataSource.transaction(async (manager) => {
      const ahora = new Date();
      const hash = await bcrypt.hash(dto.passwordHash, 10);

      const usuario = manager.create(Usuario, {
        username: dto.username,
        passwordHash: hash,
        idTipoUsuario: dto.idTipoUsuario,
        activo: true,
        usuarioAlta: dto.usuarioAlta,
        fechaAlta: ahora,
      });
      const usuarioGuardado = await manager.save(usuario);

      const info = manager.create(UsuarioInfo, {
        idUsuario: usuarioGuardado.idUsuario,
        nombre: dto.nombre,
        apellidos: dto.apellidos,
        correo: dto.correo,
        telefono: dto.telefono,
        fechaNacimiento: dto.fechaNacimiento,
        activo: true,
        usuarioAlta: dto.usuarioAlta,
        fechaAlta: ahora,
      });
      const infoGuardada = await manager.save(info);

      return { usuario: usuarioGuardado, info: infoGuardada };
    });
  }

  async create(dto: CreateUsuarioDto): Promise<Usuario> {
    const exists = await this.usuarioRepository.findOne({
      where: { username: dto.username },
    });
    if (exists) {
      throw new ConflictException(`El username '${dto.username}' ya está en uso`);
    }
    const hash = await bcrypt.hash(dto.passwordHash, 10);
    const entity = this.usuarioRepository.create({ ...dto, passwordHash: hash });
    return this.usuarioRepository.save(entity);
  }

  findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find({
      where: { activo: true },
      relations: ['tipoUsuario'],
    });
  }

  async findPacientesActivos(): Promise<{ total: number; pacientes: any[] }> {
    const usuarios = await this.usuarioRepository.find({
      where: { activo: true, idTipoUsuario: 3 },
      relations: ['usuarioInfos'],
    });

    const pacientes = usuarios.map((u) => {
      const info = u.usuarioInfos?.[0];
      return {
        idUsuario: u.idUsuario,
        username: u.username,
        nombre: info ? `${info.nombre} ${info.apellidos}` : null,
        correo: info?.correo ?? null,
        telefono: info?.telefono ?? null,
        fechaNacimiento: info?.fechaNacimiento ?? null,
      };
    });

    return { total: pacientes.length, pacientes };
  }

  async findDoctoresActivos(): Promise<{ total: number; doctores: any[] }> {
    const usuarios = await this.usuarioRepository.find({
      where: { activo: true, idTipoUsuario: 2 },
      relations: ['usuarioInfos'],
    });

    const doctores = usuarios.map((u) => {
      const info = u.usuarioInfos?.[0];
      return {
        idUsuario: u.idUsuario,
        username: u.username,
        nombre: info ? `${info.nombre} ${info.apellidos}` : null,
        correo: info?.correo ?? null,
        telefono: info?.telefono ?? null,
      };
    });

    return { total: doctores.length, doctores };
  }

  async findOne(id: number): Promise<Usuario> {
    const entity = await this.usuarioRepository.findOne({
      where: { idUsuario: id },
      relations: ['tipoUsuario', 'usuarioInfos'],
    });
    if (!entity) throw new NotFoundException(`Usuario #${id} no encontrado`);
    return entity;
  }

  async update(id: number, dto: UpdateUsuarioDto): Promise<Usuario> {
    const entity = await this.findOne(id);
    if (dto.username && dto.username !== entity.username) {
      const exists = await this.usuarioRepository.findOne({
        where: { username: dto.username },
      });
      if (exists) {
        throw new ConflictException(`El username '${dto.username}' ya está en uso`);
      }
    }
    Object.assign(entity, dto);
    return this.usuarioRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<Usuario> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.usuarioRepository.save(entity);
  }
}
