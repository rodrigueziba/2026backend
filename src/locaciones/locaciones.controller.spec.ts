import { Test, TestingModule } from '@nestjs/testing';
import { LocacionesController } from './locaciones.controller';
import { LocacionesService } from './locaciones.service';

describe('LocacionesController', () => {
  let controller: LocacionesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocacionesController],
      providers: [LocacionesService],
    }).compile();

    controller = module.get<LocacionesController>(LocacionesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
