import "server-only";
import { MongoClient } from "mongodb";

const options = {};
let clientPromise;

function getClientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Missing required environment variable: MONGODB_URI");
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalThis._mongoClientPromise) {
      globalThis._mongoClientPromise = new MongoClient(uri, options).connect();
    }
    return globalThis._mongoClientPromise;
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri, options).connect();
  }
  return clientPromise;
}

export async function getDatabase() {
  const dbName = process.env.MONGODB_DB_NAME;
  if (!dbName) {
    throw new Error("Missing required environment variable: MONGODB_DB_NAME");
  }

  const connectedClient = await getClientPromise();
  return connectedClient.db(dbName);
}
