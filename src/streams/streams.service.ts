import { Injectable } from '@nestjs/common';
import { Match} from 'src/interfaces';

@Injectable()
export class StreamsService {

  async links() {
    const data = await fetch("http:localhost:2000/streamed/live_matches");
    const matches: Match[] = await data.json();

   

    const cleaned: Match[] = matches.filter((match: Match) => match.sources.source !== null);
    let tv: any = cleaned.map((mat) => {
      const sources = mat.sources;
      const { id, source } = sources[0];



      return { id: id, source: source };

    });

return tv;
  }
}
