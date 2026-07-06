import { Injectable, Inject, OnModuleDestroy } from '@nestjs/common';
import { Client } from 'cassandra-driver';

@Injectable()
export class CassandraService implements OnModuleDestroy {
  constructor(@Inject('CASSANDRA_CLIENT') private readonly client: Client) {}

  async query(query: string, params: any[] = []) {
    return this.client.execute(query, params, { prepare: true });
  }

  async onModuleDestroy() {
    await this.client.shutdown();
  }
}
