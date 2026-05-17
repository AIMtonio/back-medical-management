import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { BitacoraNotificacionModule } from './bitacora-notificacion/bitacora-notificacion.module';
import { CatalogoPrecioModule } from './catalogo-precio/catalogo-precio.module';
import { CitaModule } from './cita/cita.module';
import { databaseConfig } from './config/database.config';
import { TipoUsuarioModule } from './tipo-usuario/tipo-usuario.module';
import { UsuarioInfoModule } from './usuario-info/usuario-info.module';
import { UsuarioModule } from './usuario/usuario.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: databaseConfig,
    }),
    AuthModule,
    TipoUsuarioModule,
    UsuarioModule,
    UsuarioInfoModule,
    CatalogoPrecioModule,
    CitaModule,
    BitacoraNotificacionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
