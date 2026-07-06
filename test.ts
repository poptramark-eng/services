import * as dotenv from 'dotenv';
dotenv.config();

console.log('Contact Points:', process.env.CASSANDRA_CONTACT_POINTS);
console.log('Datacenter:', process.env.CASSANDRA_DATACENTER);
console.log('Username:', process.env.CASSANDRA_USERNAME);
