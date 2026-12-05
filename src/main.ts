import postgres from "postgres";
import { withMongo } from "./mongo.js";
import { openValkey } from "./valkey.js";

const sql = postgres(process.env.POSTGRES_URL!);
try {
  const [product] = await sql`SELECT name FROM products ORDER BY id LIMIT 1`;
  console.log("PostgreSQL", product.name);
} finally {
  await sql.end();
}

await withMongo(async (db) => {
  const product = await db.collection("products").findOne({}, { sort: { _id: 1 } });
  console.log("MongoDB", product?.name);
});

const valkey = await openValkey();
try {
  console.log("Valkey", await valkey.ping());
} finally {
  valkey.close();
}
