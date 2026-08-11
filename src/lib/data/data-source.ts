/**
 * Buddha Audio Data Source Configuration
 *
 * Defines active data source provider mode:
 * - "demo": In-memory typed demo data provider (Current Phase)
 * - "supabase": Real Supabase PostgreSQL database provider (Future Phase)
 */

export type DataSourceType = "demo" | "supabase";

export const CURRENT_DATA_SOURCE: DataSourceType =
  (process.env.NEXT_PUBLIC_DATA_SOURCE as DataSourceType) || "demo";
