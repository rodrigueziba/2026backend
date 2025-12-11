import { Module } from '@nestjs/common';
import { PrestadoresService } from './prestadores.service';
import { PrestadoresController } from './prestadores.controller';
import { PrismaService } from '../prisma.service'; // Importa el servicio aquí

@Module({
  controllers: [PrestadoresController],
  providers: [PrestadoresService, PrismaService], // Agrégalo aquí
})
export class PrestadoresModule { }