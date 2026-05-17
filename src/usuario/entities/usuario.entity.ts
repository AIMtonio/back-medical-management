import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TipoUsuario } from '../../tipo-usuario/entities/tipo-usuario.entity';
import { UsuarioInfo } from '../../usuario-info/entities/usuario-info.entity';
import { Cita } from '../../cita/entities/cita.entity';
import { BitacoraNotificacion } from '../../bitacora-notificacion/entities/bitacora-notificacion.entity';

@Entity('Usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'IdUsuario' })
  idUsuario: number;

  @Column({ name: 'Username', length: 50, unique: true })
  username: string;

  @Column({ name: 'PasswordHash', length: 255 })
  passwordHash: string;

  @Column({ name: 'IdTipoUsuario' })
  idTipoUsuario: number;

  @ManyToOne(() => TipoUsuario, (tipo) => tipo.usuarios)
  @JoinColumn({ name: 'IdTipoUsuario' })
  tipoUsuario: TipoUsuario;

  @Column({ name: 'Activo', default: true })
  activo: boolean;

  @Column({ name: 'UsuarioAlta', length: 50, nullable: true })
  usuarioAlta: string;

  @Column({ name: 'FechaAlta', type: 'datetime', nullable: true })
  fechaAlta: Date;

  @Column({ name: 'UsuarioModificacion', length: 50, nullable: true })
  usuarioModificacion: string;

  @Column({ name: 'FechaModificacion', type: 'datetime', nullable: true })
  fechaModificacion: Date;

  @Column({ name: 'UsuarioBaja', length: 50, nullable: true })
  usuarioBaja: string;

  @Column({ name: 'FechaBaja', type: 'datetime', nullable: true })
  fechaBaja: Date;

  @OneToMany(() => UsuarioInfo, (info) => info.usuario)
  usuarioInfos: UsuarioInfo[];

  @OneToMany(() => Cita, (cita) => cita.paciente)
  citasPaciente: Cita[];

  @OneToMany(() => Cita, (cita) => cita.doctor)
  citasDoctor: Cita[];

  @OneToMany(() => BitacoraNotificacion, (b) => b.usuario)
  notificaciones: BitacoraNotificacion[];
}
