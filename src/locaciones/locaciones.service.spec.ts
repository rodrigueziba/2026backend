import { Test, TestingModule } from '@nestjs/testing';
import { LocacionesService } from './locaciones.service';

describe('LocacionesService', () => {
  let service: LocacionesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LocacionesService],
    }).compile();

    service = module.get<LocacionesService>(LocacionesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
