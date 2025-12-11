import { Injectable } from '@nestjs/common';
import { CreatePrestadoreDto } from './dto/create-prestadore.dto';
import { UpdatePrestadoreDto } from './dto/update-prestadore.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrestadoresService {
  constructor(private prisma: PrismaService) { }

  // Crear un nuevo prestador
  async create(createPrestadorDto: any) {
    return this.prisma.prestador.create({
      data: createPrestadorDto,
    });
  }

  // Obtener todos
  async findAll() {
    return this.prisma.prestador.findMany({
      include: { perfiles: true } // Traer también sus perfiles
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} prestadore`;
  }

  update(id: number, updatePrestadoreDto: UpdatePrestadoreDto) {
    return `This action updates a #${id} prestadore`;
  }

  remove(id: number) {
    return `This action removes a #${id} prestadore`;
  }
}
