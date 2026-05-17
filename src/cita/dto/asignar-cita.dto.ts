import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class AsignarCitaDto {
  @IsNotEmpty({ message: 'El IdPaciente es requerido' })
  @IsInt()
  @Min(1)
  idPaciente: number;

  @IsNotEmpty({ message: 'El IdDoctor es requerido' })
  @IsInt()
  @Min(1)
  idDoctor: number;

  @IsNotEmpty({ message: 'La fecha y hora son requeridas' })
  @IsDateString({}, { message: 'Formato de fecha inválido. Use ISO 8601: 2026-05-17T10:00:00.000Z' })
  fechaHora: Date;

  @IsNotEmpty({ message: 'El IdPrecio es requerido' })
  @IsInt()
  @Min(1)
  idPrecio: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioAlta?: string;
}
