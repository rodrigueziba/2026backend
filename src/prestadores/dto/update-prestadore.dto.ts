import { PartialType } from '@nestjs/mapped-types';
import { CreatePrestadoreDto } from './create-prestadore.dto';

export class UpdatePrestadoreDto extends PartialType(CreatePrestadoreDto) {}
