import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Service HP Android Bergaransi",
  description: "Layanan ganti LCD, baterai, dan modul kamera HP Android bergaransi.",
  path: "/jasa/service-hp",
  image: "service-hp",
});

export default function ServiceHpLayout({ children }) {
  return children;
}
