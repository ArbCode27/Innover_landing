import { readFile } from "fs/promises";
import { join } from "path";
import {
  getFallbackPortfolioData,
  parseCSV,
  type PortfolioItem,
} from "./csv-parser";

export async function getPortfolioData(): Promise<PortfolioItem[]> {
  try {
    const filePath = join(
      process.cwd(),
      "public",
      "data",
      "portfolio-sample.csv"
    );
    const csvText = await readFile(filePath, "utf-8");
    return parseCSV(csvText);
  } catch (error) {
    console.error("Error reading portfolio CSV from disk:", error);
    return getFallbackPortfolioData();
  }
}
