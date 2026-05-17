import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Usuario } from '../usuario/entities/usuario.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(dto: LoginDto): Promise<{ accessToken: string; expiresIn: string }> {
    const usuario = await this.usuarioRepository.findOne({
      where: { username: dto.username },
      relations: ['tipoUsuario'],
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    if (!usuario.activo) {
      throw new UnauthorizedException('La cuenta está desactivada');
    }


    const passwordValida = await bcrypt.compare(dto.password, usuario.passwordHash);
    if (!passwordValida) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: usuario.idUsuario,
      idUsuario: usuario.idUsuario,
      username: usuario.username,
      tipoUsuario: usuario.tipoUsuario?.nombre,
    };

    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN', '30s');

    const accessToken = await this.jwtService.signAsync(payload, { expiresIn: expiresIn as any });

    return { accessToken, expiresIn };
  }
}
