import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Hubungi Aether Nusantara",
  description: "Hubungi kami untuk konsultasi, kolaborasi, dan kebutuhan layanan teknologi.",
  path: "/contact",
  image: "contact",
});

export default function ContactLayout({ children }) {
  return children;
}
