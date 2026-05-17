import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class EditarCitaDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  idPaciente?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  idDoctor?: number;

  @IsOptional()
  @IsDateString({}, { message: 'Formato de fecha inválido. Use ISO 8601: 2026-05-17T10:00:00.000Z' })
  fechaHora?: Date;

  @IsOptional()
  @IsInt()
  @Min(1)
  idPrecio?: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioModificacion?: string;
}
