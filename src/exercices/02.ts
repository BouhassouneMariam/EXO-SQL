import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const products = await db.collection("products")
    .find({
      variants: {
        $elemMatch: {
          price: { $lt: 1600 },
          stock: { $gt: 0 }
        }
      }
    })
    .sort({ _id: 1 })
    .toArray();

  console.dir(products, { depth: null });
});
