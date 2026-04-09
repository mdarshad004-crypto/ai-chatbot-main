import { MongoClient } from 'mongodb';

let client;
let clientPromise: Promise<MongoClient>;

if (!process.env.MONGODB_URI) {
    if (process.env.NODE_ENV === 'production') {
        // In production, we still want to alert if it's missing, but maybe not crash during build
        console.warn('MONGODB_URI is missing from environment variables');
    }
    // Provide a promise that resolves to null if missing/invalid so imports won't create
    // an unhandled rejected promise during build-time module evaluation. Callers should
    // check for a falsy client and handle gracefully.
    clientPromise = Promise.resolve(null as any);
} else {
    // Normalise the env var (strip surrounding quotes and whitespace)
    let uri = process.env.MONGODB_URI.trim();
    if (uri.startsWith('"') && uri.endsWith('"')) {
        uri = uri.slice(1, -1);
    }

    // Validate basic scheme to avoid MongoClient throwing synchronously during module eval
    const isValidScheme = uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://');
    if (!isValidScheme) {
        console.warn('MONGODB_URI appears invalid or missing the mongodb scheme. Database features will not work.');
        clientPromise = Promise.reject(new Error('Invalid/Missing environment variable: "MONGODB_URI"'));
    } else {
        const uriFinal = uri;
    const options = {};
    
        if (process.env.NODE_ENV === 'development') {
            const globalWithMongo = global as typeof globalThis & {
                _mongoClientPromise?: Promise<MongoClient>;
            };

            if (!globalWithMongo._mongoClientPromise) {
                client = new MongoClient(uriFinal, options);
                globalWithMongo._mongoClientPromise = client.connect();
            }
            clientPromise = globalWithMongo._mongoClientPromise;
        } else {
            client = new MongoClient(uriFinal, options);
            clientPromise = client.connect();
        }
    }
}

export default clientPromise;
