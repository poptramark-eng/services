import { Module } from '@nestjs/common';
import { StreamedController } from './streamed.controller';
import { StreamedService } from './streamed.service';

@Module({
  controllers: [StreamedController],
  providers: [StreamedService]
})
export class StreamedModule {}
