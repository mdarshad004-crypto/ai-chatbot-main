import { MongoClient } from 'mongodb';

let client;
let clientPromise: Promise<MongoClient>;

if (!process.env.MONGODB_URI) {
    if (process.env.NODE_ENV === 'production') {
        // In production, we still want to alert if it's missing, but maybe not crash during build
        console.warn('MONGODB_URI is missing from environment variables');
    }
    // Provide a promise that will reject if ever awaited, but doesn't crash on import
    clientPromise = Promise.reject(new Error('Invalid/Missing environment variable: "MONGODB_URI"'));
} else {
    const uri = process.env.MONGODB_URI;
    const options = {};

    if (process.env.NODE_ENV === 'development') {
        const globalWithMongo = global as typeof globalThis & {
            _mongoClientPromise?: Promise<MongoClient>;
        };

        if (!globalWithMongo._mongoClientPromise) {
            client = new MongoClient(uri, options);
            globalWithMongo._mongoClientPromise = client.connect();
        }
        clientPromise = globalWithMongo._mongoClientPromise;
    } else {
        client = new MongoClient(uri, options);
        clientPromise = client.connect();
    }
}

export default clientPromise;
