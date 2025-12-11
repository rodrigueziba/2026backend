import { Injectable } from '@nestjs/common';
import { CreatePerfileDto } from './dto/create-perfile.dto';
import { UpdatePerfileDto } from './dto/update-perfile.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PerfilesService {
  constructor(private prisma: PrismaService) { }

  async create(createPerfilDto: any) {
    // OJO: createPerfilDto debe traer el ID del prestador (prestadorId)
    return this.prisma.perfil.create({
      data: {
        nombreEntidad: createPerfilDto.nombreEntidad,
        tipoPerfil: createPerfilDto.tipoPerfil,
        bio: createPerfilDto.bio,
        idiomas: createPerfilDto.idiomas, // Esto debe ser un array de strings
        areasDesempeno: createPerfilDto.areasDesempeno, // Array de strings
        // Conectamos con el prestador existente usando su ID
        prestador: {
          connect: { id: createPerfilDto.prestadorId }
        }
      },
    });
  }

  async findAll() {
    return this.prisma.perfil.findMany({
      include: { prestador: true } // Para ver quién es el dueño del perfil
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} perfile`;
  }

  update(id: number, updatePerfileDto: UpdatePerfileDto) {
    return `This action updates a #${id} perfile`;
  }

  remove(id: number) {
    return `This action removes a #${id} perfile`;
  }
}
