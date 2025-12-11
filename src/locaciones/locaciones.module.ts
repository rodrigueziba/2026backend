import { Module } from '@nestjs/common';
import { LocacionesService } from './locaciones.service';
import { LocacionesController } from './locaciones.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [LocacionesController],
  providers: [LocacionesService, PrismaService],
})
export class LocacionesModule { }
