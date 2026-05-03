import dns from "dns";
import mongoose from "mongoose";
import { env } from "./env";

let databaseConnected = false;

export async function connectDatabase() {
  const dnsServers = env.DNS_SERVERS.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  if (dnsServers.length) {
    dns.setServers(dnsServers);
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGODB_URL, {
    dbName: env.MONGODB_DB_NAME,
    serverSelectionTimeoutMS: 5000
  });
  databaseConnected = true;
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

export function isDatabaseConnected() {
  return databaseConnected && mongoose.connection.readyState === 1;
}
