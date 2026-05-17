import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Cita } from '../../cita/entities/cita.entity';

@Entity('CatalogoPrecio')
export class CatalogoPrecio {
  @PrimaryGeneratedColumn({ name: 'IdPrecio' })
  idPrecio: number;

  @Column({ name: 'Actividad', length: 100 })
  actividad: string;

  @Column({ name: 'Costo', type: 'decimal', precision: 10, scale: 2 })
  costo: number;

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

  @OneToMany(() => Cita, (cita) => cita.catalogoPrecio)
  citas: Cita[];
}
