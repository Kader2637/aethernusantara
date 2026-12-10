export function createPageMetadata({ title, description, path, image }) {
  const url = `https://aethernusantara.web.id${path}`;
  const imageUrl = `/banners/${image}.png`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: "AETHER NUSANTARA",
      locale: "id_ID",
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
