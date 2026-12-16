import assert from "node:assert/strict";
import { withMongo } from "../mongo.js";

await withMongo(async (db) => {
  const products = db.collection("products");
  const filter = { "categories.id": "accessories" };
  const index = await products.createIndex({ "categories.id": 1 });

  const results = await products.find(filter).toArray();
  const plan = await products.find(filter).explain("executionStats");

  console.dir({
    index,
    ids: results.map((product) => product._id),
    winningPlan: plan.queryPlanner.winningPlan,
    totalKeysExamined: plan.executionStats.totalKeysExamined,
    totalDocsExamined: plan.executionStats.totalDocsExamined
  }, { depth: null });

  assert.ok(plan.executionStats.totalKeysExamined > 0, "MongoDB doit utiliser l'index.");
});
