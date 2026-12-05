import { MongoClient, type Db } from "mongodb";

export async function withMongo<Result>(run: (db: Db) => Promise<Result>): Promise<Result> {
  const url = process.env.MONGO_URL;
  if (!url) {
    throw new Error("MONGO_URL est obligatoire.");
  }

  const client = new MongoClient(url);
  try {
    return await run(client.db("marketplace"));
  } finally {
    await client.close();
  }
}
