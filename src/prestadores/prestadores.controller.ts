import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PrestadoresService } from './prestadores.service';
import { CreatePrestadoreDto } from './dto/create-prestadore.dto';
import { UpdatePrestadoreDto } from './dto/update-prestadore.dto';

@Controller('prestadores')
export class PrestadoresController {
  constructor(private readonly prestadoresService: PrestadoresService) {}

  @Post()
  create(@Body() createPrestadoreDto: CreatePrestadoreDto) {
    return this.prestadoresService.create(createPrestadoreDto);
  }

  @Get()
  findAll() {
    return this.prestadoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prestadoresService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePrestadoreDto: UpdatePrestadoreDto) {
    return this.prestadoresService.update(+id, updatePrestadoreDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prestadoresService.remove(+id);
  }
}
