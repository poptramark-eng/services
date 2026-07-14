import { Injectable } from '@nestjs/common';
import { Match, Stream} from 'src/interfaces';

@Injectable()
export class StreamsService {

  async links() {
    const data = await fetch("https://streamed.pk/api/matches/live", {cache: "no-store"});
    const matches: Match[] = await data.json();

   

    const cleaned: Match[] = matches.filter((match: Match) => match.sources.source !== null);
    let tv: any = Promise.all(cleaned.map(async (mat) => {
      const sources = mat.sources;
      const { id, source } = sources[0];

const lko = await  fetch(`https://streamed.pk/api/stream/${source}/${id}`);

const rf: Stream = await lko.json();

      return {...rf};

    }));

return tv;
  }
}
