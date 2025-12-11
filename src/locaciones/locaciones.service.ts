import { Injectable } from '@nestjs/common';
import { CreateLocacioneDto } from './dto/create-locacione.dto';
import { UpdateLocacioneDto } from './dto/update-locacione.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class LocacionesService {
  constructor(private prisma: PrismaService) { }

  async create(createLocacionDto: any) {
    return this.prisma.locacion.create({ // OJO: Verifica si Prisma lo llamó 'locaciones' o 'locacion' en tu schema
      data: {
        nombre: createLocacionDto.nombre,
        ciudad: createLocacionDto.ciudad,
        descripcion: createLocacionDto.descripcion,
        direccion: createLocacionDto.direccion,
        // Convertimos los textos a números flotantes por seguridad
        latitud: parseFloat(createLocacionDto.latitud),
        longitud: parseFloat(createLocacionDto.longitud),
        categorias: createLocacionDto.categorias, // Array de strings (ej: ['Montaña', 'Lago'])
        imagenes: createLocacionDto.imagenes,
        // Por ahora, asumimos que el usuario '1' (el admin) la crea

        creadoPor: {
          connect: {
            id: 1
          }
        }
      },
    });
  }

  async findAll() {
    return this.prisma.locacion.findMany();
  }

  async findOne(id: number) {
    return this.prisma.locacion.findUnique({ where: { id } });
  }

  async update(id: number, updateLocacioneDto: any) {
    return this.prisma.locacion.update({
      where: { id },
      data: updateLocacioneDto,
    });
  }

  async remove(id: number) {
    return this.prisma.locacion.delete({ where: { id } });
  }
}
