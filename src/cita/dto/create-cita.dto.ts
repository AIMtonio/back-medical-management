import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateCitaDto {
  @IsNotEmpty()
  @IsInt()
  idPaciente: number;

  @IsNotEmpty()
  @IsInt()
  idDoctor: number;

  @IsNotEmpty()
  @IsDateString()
  fechaHora: Date;

  @IsNotEmpty()
  @IsInt()
  idPrecio: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioAlta?: string;

  @IsOptional()
  @IsDateString()
  fechaAlta?: Date;
}
