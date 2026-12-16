import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const products = await db.collection("products")
    .find({
      "categories.id": "accessories",
      "stock.quantity": { $gte: 20 }
    })
    .sort({ _id: 1 })
    .toArray();

  console.dir(products, { depth: null });
});
