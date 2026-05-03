import slugify from "slugify";
import { Product } from "../models/Product";

export async function createUniqueSlug(name: string, currentId?: string) {
  const baseSlug =
    slugify(name, {
      lower: true,
      strict: true,
      trim: true
    }) || "dropzone-product";

  let slug = baseSlug;
  let suffix = 1;

  while (true) {
    const existing = await Product.findOne({ slug });

    if (!existing || existing._id.toString() === currentId) {
      return slug;
    }

    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }
}
