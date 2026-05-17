import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';
import { CatalogoPrecio } from '../../catalogo-precio/entities/catalogo-precio.entity';

@Entity('Cita')
export class Cita {
  @PrimaryGeneratedColumn({ name: 'IdCita' })
  idCita: number;

  @Column({ name: 'IdPaciente' })
  idPaciente: number;

  @ManyToOne(() => Usuario, (u) => u.citasPaciente)
  @JoinColumn({ name: 'IdPaciente' })
  paciente: Usuario;

  @Column({ name: 'IdDoctor' })
  idDoctor: number;

  @ManyToOne(() => Usuario, (u) => u.citasDoctor)
  @JoinColumn({ name: 'IdDoctor' })
  doctor: Usuario;

  @Column({ name: 'FechaHora', type: 'datetime' })
  fechaHora: Date;

  @Column({ name: 'IdPrecio' })
  idPrecio: number;

  @ManyToOne(() => CatalogoPrecio, (cp) => cp.citas)
  @JoinColumn({ name: 'IdPrecio' })
  catalogoPrecio: CatalogoPrecio;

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
