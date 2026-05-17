import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCatalogoPrecioDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  actividad: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  costo: number;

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
