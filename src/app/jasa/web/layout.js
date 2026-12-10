import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Jasa Web Development",
  description: "Pembuatan website modern, cepat, responsif, dan siap berkembang bersama bisnis Anda.",
  path: "/jasa/web",
  image: "web",
});

export default function WebLayout({ children }) {
  return children;
}
