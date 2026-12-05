import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const backendDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
);

export default async function connectDatabase() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to configured MongoDB.");
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("MONGODB_URI is required in production.");
  }

  const dataDirectory = path.join(backendDirectory, ".data");
  fs.mkdirSync(dataDirectory, { recursive: true });
  const localMongo = await MongoMemoryServer.create({
    instance: {
      dbPath: dataDirectory,
      storageEngine: "wiredTiger",
    },
  });
  await mongoose.connect(localMongo.getUri());
  console.log(`Connected to persistent local development database at ${dataDirectory}.`);
}
