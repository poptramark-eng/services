import { Test, TestingModule } from '@nestjs/testing';
import { StreamedService } from './streamed.service';

describe('StreamedService', () => {
  let service: StreamedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StreamedService],
    }).compile();

    service = module.get<StreamedService>(StreamedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
