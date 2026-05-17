import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BitacoraNotificacionController } from './bitacora-notificacion.controller';
import { BitacoraNotificacionService } from './bitacora-notificacion.service';
import { BitacoraNotificacion } from './entities/bitacora-notificacion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BitacoraNotificacion])],
  controllers: [BitacoraNotificacionController],
  providers: [BitacoraNotificacionService],
  exports: [BitacoraNotificacionService],
})
export class BitacoraNotificacionModule {}
