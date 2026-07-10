import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StreamedModule } from './streamed/streamed.module';
import { StreamsModule } from './streams/streams.module';



@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    StreamedModule,
    StreamsModule,
    
  ],
  providers: [AppService,StreamedModule,StreamsModule],
  controllers: [AppController],
})
export class AppModule {}