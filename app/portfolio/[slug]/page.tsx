import { getPortfolioData } from "@/utils/portfolio-data";
import PortfolioDetailPage from "@/components/portfolio/portfolio-detail";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";

interface PortfolioDetailProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata(
  { params }: PortfolioDetailProps,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const portfolioData = await getPortfolioData();
  const project = portfolioData.find((item) => item.slug === params.slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado | Innover",
      description: "El proyecto solicitado no existe.",
    };
  }

  return {
    title: `${project.title} | Portfolio Innover`,
    description: project.shortDescription,
    openGraph: {
      images: [project.mainImage],
    },
  };
}

export default async function PortfolioDetail({ params }: PortfolioDetailProps) {
  const portfolioData = await getPortfolioData();
  const project = portfolioData.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return <PortfolioDetailPage project={project} />;
}

export async function generateStaticParams() {
  const portfolioData = await getPortfolioData();

  return portfolioData.map((item) => ({
    slug: item.slug,
  }));
}
