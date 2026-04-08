const { MongoClient } = require('mongodb');

async function run() {
    const uri = "mongodb+srv://ubosachin:0987654321@test.qebxzco.mongodb.net/";
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db('test');

        // Initialize readBy for all GLOBAL notifications that don't have it
        const res = await db.collection('notifications').updateMany(
            { userId: 'GLOBAL', readBy: { $exists: false } },
            { $set: { readBy: [] } }
        );
        console.log('Initialized readBy for:', res.modifiedCount);

        // Also, clear readBy for everyone to test from scratch if needed (optional)
        // await db.collection('notifications').updateMany({userId: 'GLOBAL'}, {$set: {readBy: []}});

        const count = await db.collection('notifications').countDocuments({ userId: 'GLOBAL' });
        console.log('Total Global notifications:', count);

    } finally {
        await client.close();
    }
}

run().catch(console.error);
