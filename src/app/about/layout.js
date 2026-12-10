import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Tentang Aether Nusantara",
  description: "Kenali tim dan nilai yang membentuk Aether Nusantara sebagai studio inovasi digital.",
  path: "/about",
  image: "about",
});

export default function AboutLayout({ children }) {
  return children;
}
