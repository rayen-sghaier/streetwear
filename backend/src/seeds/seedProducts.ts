import { connectDatabase } from "../config/db";
import { initialProducts } from "../data/seedProducts";
import { Product } from "../models/Product";

async function seed() {
  await connectDatabase();
  await Product.deleteMany({});
  await Product.insertMany(initialProducts);
  console.log(`Seeded ${initialProducts.length} DROPZONE products.`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("Failed to seed products:", error);
  process.exit(1);
});
