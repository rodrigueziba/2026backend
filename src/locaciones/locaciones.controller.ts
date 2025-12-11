import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles
} from '@nestjs/common';
import { LocacionesService } from './locaciones.service';
import { CreateLocacioneDto } from './dto/create-locacione.dto';
import { UpdateLocacioneDto } from './dto/update-locacione.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiConsumes, ApiBody } from '@nestjs/swagger';

@Controller('locaciones')
export class LocacionesController {
  constructor(private readonly locacionesService: LocacionesService) { }

  @Post()
  @ApiConsumes('multipart/form-data') // 1. Avisa a Swagger que enviaremos archivos
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string' },
        ciudad: { type: 'string' },
        descripcion: { type: 'string' },
        direccion: { type: 'string' },
        latitud: { type: 'number' },
        longitud: { type: 'number' },
        categorias: { type: 'string' }, // Puede venir como string o array
        // 2. Definición del campo de archivos para Swagger
        imagenes: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseInterceptors(
    FilesInterceptor('imagenes', 5, { // 'imagenes' es el nombre del campo, 5 es el máx de fotos
      storage: diskStorage({
        destination: './uploads', // Dónde se guardan físicamente
        filename: (req, file, callback) => {
          // Generamos un nombre único para no sobreescribir fotos con el mismo nombre
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  create(
    @Body() createLocacionDto: any, // Usamos 'any' porque al enviar archivos los números llegan como strings
    @UploadedFiles() files: Array<Express.Multer.File>, // Aquí llegan los archivos procesados
  ) {

    console.log('--- INTENTO DE SUBIDA ---');
    console.log('Datos del cuerpo:', createLocacionDto);
    console.log('Archivos recibidos:', files);

    const datosNormalizados = {
      ...createLocacionDto,
      latitud: parseFloat(createLocacionDto.latitud),
      longitud: parseFloat(createLocacionDto.longitud),

      // Mapeamos los archivos subidos a URLs accesibles
      imagenes: files ? files.map(file => `http://localhost:3000/uploads/${file.filename}`) : [],

      // Aseguramos que categorías sea un array
      categorias: Array.isArray(createLocacionDto.categorias)
        ? createLocacionDto.categorias
        : [createLocacionDto.categorias]
    };

    return this.locacionesService.create(datosNormalizados);
  }

  @Get()
  findAll() {
    return this.locacionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.locacionesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLocacioneDto: UpdateLocacioneDto) {
    return this.locacionesService.update(+id, updateLocacioneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.locacionesService.remove(+id);
  }
}