import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioInfo } from './entities/usuario-info.entity';
import { UsuarioInfoController } from './usuario-info.controller';
import { UsuarioInfoService } from './usuario-info.service';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioInfo])],
  controllers: [UsuarioInfoController],
  providers: [UsuarioInfoService],
  exports: [UsuarioInfoService],
})
export class UsuarioInfoModule {}
