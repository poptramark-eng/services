import { Injectable } from '@nestjs/common';



@Injectable()
export class StreamedService {

    

    async  sports() { 
    const request = await fetch("https://streamed.pk/api/sports");
    return await request.json();
    }

    async  sport(sport : string) { 
    const request = await fetch(`https://streamed.pk/api/matches/${sport}`);
    return await request.json();
    }

    async popular_sport(sport: string){
         const request = await fetch(`https://streamed.pk/api/matches/${sport}/popular`);
    return await request.json();
    }
           
    async  matches() { 
    const request = await fetch("https://streamed.pk/api/matches/all");
    return await request.json();
    }


    async  popular_matches() { 
    const request = await fetch("https://streamed.pk/api/matches/all/popular");
    return await request.json();
    }

     async  live_matches() { 
    const request = await fetch("https://streamed.pk/api/matches/live", {cache: "no-store"});
    return await request.json();
    }
     async  live_popular_matches() { 
    const request = await fetch("https://streamed.pk/api/matches/live/popular");
    return await request.json();
    }




}
