import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const topProducts = await db.collection("commands").aggregate([
    { $match: { status: "paid" } },
    { $unwind: "$lines" },
    {
      $group: {
        _id: "$lines.productId",
        totalQuantity: { $sum: "$lines.quantity" }
      }
    },
    { $sort: { totalQuantity: -1, _id: 1 } },
    { $limit: 5 }
  ]).toArray();

  console.log(topProducts);
});
