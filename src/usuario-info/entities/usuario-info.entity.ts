import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('UsuarioInfo')
export class UsuarioInfo {
  @PrimaryGeneratedColumn({ name: 'IdUsuarioInfo' })
  idUsuarioInfo: number;

  @Column({ name: 'IdUsuario' })
  idUsuario: number;

  @ManyToOne(() => Usuario, (u) => u.usuarioInfos)
  @JoinColumn({ name: 'IdUsuario' })
  usuario: Usuario;

  @Column({ name: 'Nombre', length: 100 })
  nombre: string;

  @Column({ name: 'Apellidos', length: 100 })
  apellidos: string;

  @Column({ name: 'Edad', nullable: true })
  edad: number;

  @Column({ name: 'Correo', length: 100, nullable: true })
  correo: string;

  @Column({ name: 'Telefono', length: 20, nullable: true })
  telefono: string;

  @Column({ name: 'FechaNacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date;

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
}
