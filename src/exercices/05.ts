import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const commands = await db.collection("commands").aggregate([
    {
      $match: {
        status: "paid",
        createdAt: { $gte: new Date("2026-09-01T00:00:00Z") }
      }
    },
    {
      $project: {
        _id: 0,
        commandId: "$_id",
        customerId: "$customer.id",
        linesCount: { $size: "$lines" }
      }
    }
  ]).toArray();

  console.log(commands);
});
