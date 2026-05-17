import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateBitacoraNotificacionDto {
  @IsNotEmpty()
  @IsInt()
  idUsuario: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  mensaje: string;

  @IsNotEmpty()
  @IsDateString()
  fechaEnvio: Date;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  estado?: string;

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
