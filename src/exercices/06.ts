import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const revenue = await db.collection("commands").aggregate([
    { $match: { status: "paid" } },
    { $unwind: "$lines" },
    {
      $group: {
        _id: "$lines.categoryId",
        revenue: { $sum: { $multiply: ["$lines.quantity", "$lines.unitPrice"] } }
      }
    },
    { $sort: { _id: 1 } }
  ]).toArray();

  console.log(revenue);
});
