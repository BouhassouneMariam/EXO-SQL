import { randomUUID } from "node:crypto";
import { withMongo } from "../mongo.js";

type Product = {
  _id: string;
  stock: {
    quantity: number;
    reserved?: number;
    warehouse?: string;
  };
};

await withMongo(async (db) => {
  const products = await db.createCollection<Product>(`exo03-${randomUUID()}`);
  const filter = { _id: "product-1" };
  const stock = { quantity: 12, reserved: 3, warehouse: "PAR" };

  try {
    await products.insertOne({ ...filter, stock });

    await products.updateOne(filter, { $set: { stock: { quantity: 8 } } });
    console.log("Requête proposée", await products.findOne(filter));

    await products.updateOne(filter, { $set: { stock } });
    await products.updateOne(filter, { $set: { "stock.quantity": 8 } });
    console.log("Requête corrigée", await products.findOne(filter));
  } finally {
    await products.drop();
  }
});
