import { Module } from '@nestjs/common';
import { PerfilesService } from './perfiles.service';
import { PerfilesController } from './perfiles.controller';
import { PrismaService } from '../prisma.service';
@Module({
  controllers: [PerfilesController],
  providers: [PerfilesService, PrismaService],
})
export class PerfilesModule { }
