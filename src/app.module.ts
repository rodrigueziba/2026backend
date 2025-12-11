import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrestadoresModule } from './prestadores/prestadores.module';
import { PrismaService } from './prisma.service';
import { PerfilesModule } from './perfiles/perfiles.module';
import { LocacionesModule } from './locaciones/locaciones.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    // Configuración para servir imágenes estáticas
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'), // Busca la carpeta uploads en la raíz
      serveRoot: '/uploads', // Las URLs serán http://localhost:3000/uploads/foto.jpg
    }),
    PrestadoresModule, PerfilesModule, LocacionesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule { }
