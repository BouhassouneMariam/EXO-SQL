import { openValkey } from "../valkey.js";

const stream = "stream:events";
const valkey = await openValkey();

try {
  for (const productId of ["product:1", "product:2"]) {
    await valkey.xadd(stream, [
      ["type", "product.updated"],
      ["productId", productId]
    ]);
  }

  const events = await valkey.xread({ [stream]: "0-0" });
  console.dir(events, { depth: null });
} finally {
  valkey.close();
}
