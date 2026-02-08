import { Test, TestingModule } from '@nestjs/testing';
import { EnseignesService } from './enseignes.service';

describe('EnseignesService', () => {
  let service: EnseignesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EnseignesService],
    }).compile();

    service = module.get<EnseignesService>(EnseignesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
