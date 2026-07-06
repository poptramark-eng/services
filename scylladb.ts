
const cassandra = require('cassandra-driver')

async function connect() {
    const cluster = new cassandra.Client({
        contactPoints: ["node-0.gce-us-east-1.06504f70c32015e5daff.clusters.scylla.cloud", "node-1.gce-us-east-1.06504f70c32015e5daff.clusters.scylla.cloud", "node-2.gce-us-east-1.06504f70c32015e5daff.clusters.scylla.cloud"],
        localDataCenter: 'GCE_US_EAST_1',
        credentials: {username: 'scylla', password: 'aJcLKE7i52MRhqz'},
        // keyspace: 'your_keyspace'
    })

    const results = await cluster.execute('SELECT * FROM system.clients LIMIT 10')
    results.rows.forEach(row => console.log(JSON.stringify(row)))

    await cluster.shutdown()
}

connect()