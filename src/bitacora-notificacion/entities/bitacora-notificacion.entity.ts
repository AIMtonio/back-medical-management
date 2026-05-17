import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('BitacoraNotificacion')
export class BitacoraNotificacion {
  @PrimaryGeneratedColumn({ name: 'IdNotificacion' })
  idNotificacion: number;

  @Column({ name: 'IdUsuario' })
  idUsuario: number;

  @ManyToOne(() => Usuario, (u) => u.notificaciones)
  @JoinColumn({ name: 'IdUsuario' })
  usuario: Usuario;

  @Column({ name: 'Mensaje', length: 255 })
  mensaje: string;

  @Column({ name: 'FechaEnvio', type: 'datetime' })
  fechaEnvio: Date;

  @Column({ name: 'Estado', length: 50, nullable: true })
  estado: string;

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
