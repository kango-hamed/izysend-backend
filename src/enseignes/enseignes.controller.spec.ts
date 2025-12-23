import { Test, TestingModule } from '@nestjs/testing';
import { EnseignesController } from './enseignes.controller';

describe('EnseignesController', () => {
  let controller: EnseignesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EnseignesController],
    }).compile();

    controller = module.get<EnseignesController>(EnseignesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
