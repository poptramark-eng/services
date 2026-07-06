import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Client } from 'cassandra-driver';
import { CassandraService } from './cassandra.service';

@Global()
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  providers: [
    {
      provide: 'CASSANDRA_CLIENT',
      useFactory: async (configService: ConfigService): Promise<Client> => {
        const contactPointsRaw = configService.get<string>('CASSANDRA_CONTACT_POINTS');
        if (!contactPointsRaw) {
          throw new Error('CASSANDRA_CONTACT_POINTS is not defined in .env');
        }

        const client = new Client({
          contactPoints: contactPointsRaw.split(',').map(cp => cp.trim()),
          localDataCenter: configService.get<string>('CASSANDRA_DATACENTER') ?? 'datacenter1',
          credentials: {
            username: configService.get<string>('CASSANDRA_USERNAME') ?? '',
            password: configService.get<string>('CASSANDRA_PASSWORD') ?? '',
          },
         
        });

        await client.connect();
        return client;
      },
      inject: [ConfigService],
    },
    CassandraService,
  ],
  exports: ['CASSANDRA_CLIENT', CassandraService],
})
export class CassandraModule {}
