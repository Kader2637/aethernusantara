import { createPageMetadata } from "@/lib/shareMetadata";

export const metadata = createPageMetadata({
  title: "Jasa UI/UX & Product Design",
  description: "Desain produk digital yang intuitif, menarik, dan dirancang sesuai kebutuhan pengguna.",
  path: "/jasa/uiux",
  image: "uiux",
});

export default function UiUxLayout({ children }) {
  return children;
}
