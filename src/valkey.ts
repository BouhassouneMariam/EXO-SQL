import { GlideClient } from "@valkey/valkey-glide";

export const valkeyAddresses = [
  { host: process.env.VALKEY_HOST ?? "valkey", port: 6379 }
];

export function openValkey() {
  return GlideClient.createClient({ addresses: valkeyAddresses });
}
