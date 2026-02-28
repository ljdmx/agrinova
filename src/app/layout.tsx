import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { metaData, jsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata = {
  title: metaData.title,
  description: metaData.description,
  openGraph: {
    title: metaData.title,
    description: metaData.description,
    url: metaData.url,
    siteName: 'AgriNova',
    images: [{ url: metaData.image }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
