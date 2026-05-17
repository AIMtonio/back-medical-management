import {
  IsDateString,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class RegisterUsuarioDto {
  // --- Credenciales ---
  @IsNotEmpty({ message: 'El username es requerido' })
  @IsString()
  @MaxLength(50)
  username: string;

  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(/^(?=.*[A-Z])(?=.*\d).+$/, {
    message: 'La contraseña debe contener al menos una mayúscula y un número',
  })
  passwordHash: string;

  @IsNotEmpty({ message: 'El tipo de usuario es requerido' })
  @IsInt()
  @Min(1)
  idTipoUsuario: number;

  // --- Información personal ---
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString()
  @MaxLength(100)
  nombre: string;

  @IsNotEmpty({ message: 'Los apellidos son requeridos' })
  @IsString()
  @MaxLength(100)
  apellidos: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(100)
  correo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefono?: string;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de nacimiento no tiene un formato válido (YYYY-MM-DD)' })
  fechaNacimiento?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuarioAlta?: string;
}
