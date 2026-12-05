import assert from "node:assert/strict";
import { GlideClient } from "@valkey/valkey-glide";
import { openValkey, valkeyAddresses } from "../valkey.js";

const channel = "notifications";
const subscriber = await GlideClient.createClient({
  addresses: valkeyAddresses,
  pubsubSubscriptions: { channelsAndPatterns: {} }
});

try {
  await subscriber.subscribe(new Set([channel]), 5_000);

  const publisher = await openValkey();
  try {
    const receivers = await publisher.publish("hello", channel);
    assert.ok(receivers > 0, "La notification doit être reçue.");

    const message = await subscriber.getPubSubMessage();
    console.log(message.channel.toString());
    console.log(message.message.toString());
  } finally {
    publisher.close();
  }
} finally {
  subscriber.close();
}
