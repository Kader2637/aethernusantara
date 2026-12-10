import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Portofolio & Template",
  description: "Jelajahi karya digital, proyek, dan template siap pakai dari Aether Nusantara.",
  path: "/portfolio",
  image: "portfolio",
});

export default function PortfolioLayout({ children }) {
  return children;
}
