import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Not, Repository } from 'typeorm';
import { CatalogoPrecio } from '../catalogo-precio/entities/catalogo-precio.entity';
import { UsuarioInfo } from '../usuario-info/entities/usuario-info.entity';
import { Usuario } from '../usuario/entities/usuario.entity';
import { AsignarCitaDto } from './dto/asignar-cita.dto';
import { CreateCitaDto } from './dto/create-cita.dto';
import { EditarCitaDto } from './dto/editar-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitaService {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepository: Repository<Cita>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(CatalogoPrecio)
    private readonly catalogoRepository: Repository<CatalogoPrecio>,
    @InjectRepository(UsuarioInfo)
    private readonly usuarioInfoRepository: Repository<UsuarioInfo>,
  ) {}

  async asignar(dto: AsignarCitaDto): Promise<Cita> {
    const fechaCita = new Date(dto.fechaHora);

    // Validar que la fecha no sea en el pasado
    if (fechaCita <= new Date()) {
      throw new BadRequestException('La fecha y hora de la cita debe ser futura');
    }

    // Validar que paciente existe y está activo
    const paciente = await this.usuarioRepository.findOne({
      where: { idUsuario: dto.idPaciente, activo: true },
      relations: ['tipoUsuario'],
    });
    if (!paciente) {
      throw new NotFoundException(`Paciente #${dto.idPaciente} no encontrado o inactivo`);
    }

    // Validar que doctor existe y está activo
    const doctor = await this.usuarioRepository.findOne({
      where: { idUsuario: dto.idDoctor, activo: true },
      relations: ['tipoUsuario'],
    });
    if (!doctor) {
      throw new NotFoundException(`Doctor #${dto.idDoctor} no encontrado o inactivo`);
    }

    // Validar que paciente y doctor no sean el mismo usuario
    if (dto.idPaciente === dto.idDoctor) {
      throw new BadRequestException('El paciente y el doctor no pueden ser el mismo usuario');
    }

    // Validar que el precio existe y está activo
    const precio = await this.catalogoRepository.findOne({
      where: { idPrecio: dto.idPrecio, activo: true },
    });
    if (!precio) {
      throw new NotFoundException(`Precio #${dto.idPrecio} no encontrado o inactivo`);
    }

    // Validar disponibilidad del doctor (ventana de 1 hora)
    const inicioVentana = new Date(fechaCita.getTime() - 60 * 60 * 1000);
    const finVentana = new Date(fechaCita.getTime() + 60 * 60 * 1000);

    const conflicto = await this.citaRepository.findOne({
      where: {
        idDoctor: dto.idDoctor,
        activo: true,
        fechaHora: Between(inicioVentana, finVentana),
      },
    });
    if (conflicto) {
      throw new UnprocessableEntityException(
        `El doctor ya tiene una cita asignada cerca de ese horario (${conflicto.fechaHora.toISOString()})`,
      );
    }

    const entity = this.citaRepository.create({
      idPaciente: dto.idPaciente,
      idDoctor: dto.idDoctor,
      fechaHora: fechaCita,
      idPrecio: dto.idPrecio,
      activo: true,
      usuarioAlta: dto.usuarioAlta,
      fechaAlta: new Date(),
    });

    const citaGuardada = await this.citaRepository.save(entity);

    return this.findOne(citaGuardada.idCita);
  }

  async editar(id: number, dto: EditarCitaDto): Promise<Cita> {
    const cita = await this.findOne(id);

    if (!cita.activo) {
      throw new BadRequestException(`La cita #${id} está cancelada y no puede editarse`);
    }

    const idPaciente = dto.idPaciente ?? cita.idPaciente;
    const idDoctor = dto.idDoctor ?? cita.idDoctor;
    const fechaHora = dto.fechaHora ? new Date(dto.fechaHora) : cita.fechaHora;
    const idPrecio = dto.idPrecio ?? cita.idPrecio;

    // Validar fecha futura solo si se está cambiando
    if (dto.fechaHora && fechaHora <= new Date()) {
      throw new BadRequestException('La nueva fecha y hora debe ser futura');
    }

    // Validar paciente si se cambia
    if (dto.idPaciente) {
      const paciente = await this.usuarioRepository.findOne({
        where: { idUsuario: idPaciente, activo: true },
      });
      if (!paciente) {
        throw new NotFoundException(`Paciente #${idPaciente} no encontrado o inactivo`);
      }
    }

    // Validar doctor si se cambia
    if (dto.idDoctor) {
      const doctor = await this.usuarioRepository.findOne({
        where: { idUsuario: idDoctor, activo: true },
      });
      if (!doctor) {
        throw new NotFoundException(`Doctor #${idDoctor} no encontrado o inactivo`);
      }
    }

    // Validar que paciente y doctor no sean el mismo
    if (idPaciente === idDoctor) {
      throw new BadRequestException('El paciente y el doctor no pueden ser el mismo usuario');
    }

    // Validar precio si se cambia
    if (dto.idPrecio) {
      const precio = await this.catalogoRepository.findOne({
        where: { idPrecio: idPrecio, activo: true },
      });
      if (!precio) {
        throw new NotFoundException(`Precio #${idPrecio} no encontrado o inactivo`);
      }
    }

    // Validar disponibilidad del doctor si cambia doctor o fecha
    if (dto.idDoctor || dto.fechaHora) {
      const inicioVentana = new Date(fechaHora.getTime() - 60 * 60 * 1000);
      const finVentana = new Date(fechaHora.getTime() + 60 * 60 * 1000);

      const conflicto = await this.citaRepository.findOne({
        where: {
          idCita: Not(id),
          idDoctor,
          activo: true,
          fechaHora: Between(inicioVentana, finVentana),
        },
      });
      if (conflicto) {
        throw new UnprocessableEntityException(
          `El doctor ya tiene una cita cerca de ese horario (${conflicto.fechaHora.toISOString()})`,
        );
      }
    }

    cita.idPaciente = idPaciente;
    cita.idDoctor = idDoctor;
    cita.fechaHora = fechaHora;
    cita.idPrecio = idPrecio;
    cita.usuarioModificacion = dto.usuarioModificacion ?? cita.usuarioModificacion;
    cita.fechaModificacion = new Date();

    await this.citaRepository.save(cita);
    return this.findOne(id);
  }

  async findByUsuario(idUsuario: number): Promise<{ tipoUsuario: string; totalCitas: number; citas: any[] }> {
    const usuario = await this.usuarioRepository.findOne({
      where: { idUsuario, activo: true },
      relations: ['tipoUsuario'],
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario #${idUsuario} no encontrado o inactivo`);
    }

    const { idTipoUsuario, tipoUsuario } = usuario;

    if (idTipoUsuario !== 2 && idTipoUsuario !== 3) {
      throw new BadRequestException(
        `El usuario con tipo '${tipoUsuario?.nombre}' no tiene citas asociadas`,
      );
    }

    const whereCondition = idTipoUsuario === 2
      ? { idDoctor: idUsuario, activo: true }
      : { idPaciente: idUsuario, activo: true };

    const citas = await this.citaRepository.find({
      where: whereCondition,
      order: { fechaHora: 'ASC' },
    });

    // Obtener nombre completo del doctor, paciente y datos del precio para cada cita
    const citasMapeadas = await Promise.all(
      citas.map(async (cita) => {
        const [infoDoctor, infoPaciente, catalogo] = await Promise.all([
          this.usuarioInfoRepository.findOne({ where: { idUsuario: cita.idDoctor, activo: true } }),
          this.usuarioInfoRepository.findOne({ where: { idUsuario: cita.idPaciente, activo: true } }),
          this.catalogoRepository.findOne({ where: { idPrecio: cita.idPrecio } }),
        ]);
        const { idDoctor, idPaciente, idPrecio, ...restoCita } = cita;
        return {
          ...restoCita,
          doctor: infoDoctor
            ? `${infoDoctor.nombre} ${infoDoctor.apellidos}`
            : `Doctor #${idDoctor}`,
          paciente: infoPaciente
            ? `${infoPaciente.nombre} ${infoPaciente.apellidos}`
            : `Paciente #${idPaciente}`,
          actividad: catalogo?.actividad ?? `Servicio #${idPrecio}`,
          costo: catalogo?.costo ?? null,
        };
      }),
    );

    return {
      tipoUsuario: tipoUsuario?.nombre,
      totalCitas: citasMapeadas.length,
      citas: citasMapeadas,
    };
  }

  create(dto: CreateCitaDto): Promise<Cita> {
    const entity = this.citaRepository.create(dto);
    return this.citaRepository.save(entity);
  }

  findAll(): Promise<Cita[]> {
    return this.citaRepository.find({
      where: { activo: true },
      relations: ['paciente', 'doctor', 'catalogoPrecio'],
    });
  }

  async findOne(id: number): Promise<Cita> {
    const entity = await this.citaRepository.findOne({
      where: { idCita: id },
      relations: ['paciente', 'doctor', 'catalogoPrecio'],
    });
    if (!entity) throw new NotFoundException(`Cita #${id} no encontrada`);
    return entity;
  }

  async update(id: number, dto: UpdateCitaDto): Promise<Cita> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.citaRepository.save(entity);
  }

  async remove(id: number, usuarioBaja: string): Promise<Cita> {
    const entity = await this.findOne(id);
    entity.activo = false;
    entity.usuarioBaja = usuarioBaja;
    entity.fechaBaja = new Date();
    return this.citaRepository.save(entity);
  }
}
