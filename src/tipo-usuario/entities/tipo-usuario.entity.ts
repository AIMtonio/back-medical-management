import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('TipoUsuario')
export class TipoUsuario {
  @PrimaryGeneratedColumn({ name: 'IdTipoUsuario' })
  idTipoUsuario: number;

  @Column({ name: 'Nombre', length: 50 })
  nombre: string;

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

  @OneToMany(() => Usuario, (usuario) => usuario.tipoUsuario)
  usuarios: Usuario[];
}
