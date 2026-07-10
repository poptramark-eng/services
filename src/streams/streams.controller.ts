import { Controller,Get } from '@nestjs/common';
import { StreamsService } from './streams.service';


@Controller('streams')
export class StreamsController {
    constructor(private readonly streamservice: StreamsService){}
@Get("")
 matches(){
return  this.streamservice.links();

}

}
