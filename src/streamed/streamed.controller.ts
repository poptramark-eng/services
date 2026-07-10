import { Controller , Get, Param, Query} from '@nestjs/common';
import { StreamedService } from './streamed.service';

@Controller('streamed')
export class StreamedController {

 constructor(private readonly Streamedservice: StreamedService){}
@Get("sports")
async sports(){
   return this.Streamedservice.sports();
}

@Get("matches")
async matches(){
   return this.Streamedservice.matches();
}

@Get("/sport/:match")
async match(@Param('match') match: string){
   return this.Streamedservice.sport(match);
}


@Get("/popular_sport/:sport")
async popular_sport(@Param('sport') sport: string){
   return this.Streamedservice.sport(sport);
}

@Get("popular_matches")
async popular_matches(){
   return this.Streamedservice.popular_matches();
}

@Get("live_matches")
async live_matches(){
   return this.Streamedservice.live_matches();
}

@Get("live_popular_matches")
async live_popular_matches(){
   return this.Streamedservice.live_popular_matches();
}


}
