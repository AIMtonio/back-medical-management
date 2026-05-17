import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';
import { CreateUsuarioDto } from './create-usuario.dto';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {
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
