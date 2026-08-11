import { Category } from "@/types";
import { DEMO_CATEGORIES } from "./demo-categories";

export interface CategoriesRepository {
  getAllCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
}

export class DemoCategoriesRepository implements CategoriesRepository {
  async getAllCategories(): Promise<Category[]> {
    return DEMO_CATEGORIES;
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return DEMO_CATEGORIES.find((c) => c.slug === slug) || null;
  }
}
