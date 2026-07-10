import { Test, TestingModule } from '@nestjs/testing';
import { StreamedController } from './streamed.controller';

describe('StreamedController', () => {
  let controller: StreamedController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StreamedController],
    }).compile();

    controller = module.get<StreamedController>(StreamedController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
