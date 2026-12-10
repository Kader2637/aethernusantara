import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Jasa Mobile App Development",
  description: "Pengembangan aplikasi iOS dan Android dengan React Native dan Flutter.",
  path: "/jasa/mobile",
  image: "mobile",
});

export default function MobileLayout({ children }) {
  return children;
}
