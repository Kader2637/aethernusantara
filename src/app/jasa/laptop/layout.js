import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Jastip Pembelian Laptop & QC",
  description: "Jasa titip dan inspeksi laptop dengan pemeriksaan lebih dari 50 titik QC.",
  path: "/jasa/laptop",
  image: "laptop",
});

export default function LaptopLayout({ children }) {
  return children;
}
