import PortfolioPage from "@/components/portfolio/portfolio-page";
import { getPortfolioData } from "@/utils/portfolio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Innover",
  description:
    "Explora nuestros proyectos y productos de software. Desde plataformas SaaS hasta apps a medida.",
};

export default async function Portfolio() {
  const portfolioData = await getPortfolioData();

  return <PortfolioPage initialData={portfolioData} />;
}
