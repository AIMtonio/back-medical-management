import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';
import { CreateCitaDto } from './create-cita.dto';

export class UpdateCitaDto extends PartialType(CreateCitaDto) {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioModificacion?: string;

  @IsOptional()
  @IsDateString()
  fechaModificacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioBaja?: string;

  @IsOptional()
  @IsDateString()
  fechaBaja?: Date;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
