import { PartialType } from '@nestjs/swagger';
import { CreateLocacioneDto } from './create-locacione.dto';

export class UpdateLocacioneDto extends PartialType(CreateLocacioneDto) {}
