import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Layanan Digital & Teknologi",
  description: "Jelajahi layanan web development, mobile app, UI/UX, jastip laptop, dan service HP Android.",
  path: "/jasa",
  image: "jasa",
});

export default function JasaLayout({ children }) {
  return children;
}
