import { env } from "./config/env";
import { connectDatabase } from "./config/db";
import app from "./app";

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    if (!env.ALLOW_JSON_FALLBACK) {
      throw error;
    }

    console.warn(
      "MongoDB is not available. Using local JSON product store for development."
    );
    console.warn(error);
  }

  app.listen(env.PORT, () => {
    console.log(`DROPZONE API running on http://localhost:${env.PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start API server:", error);
  process.exit(1);
});
