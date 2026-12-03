import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://cshola.vercel.app"),
  title: "Adigun - Premium Agency & Portfolio",
  description:
    "Adigun, a premium agency framer template, is a perfect fit for designers, freelancers, agencies, and photographers.",
  icons: {
    icon: [
      { url: "/images/szjaqnfG9v5ao2E6GTwZN5q0I8M.png" },
      { url: "/images/pCBYkEHcbRf0Dt5f5H7crSadqHE.png" },
    ],
    apple: "/images/pCBYkEHcbRf0Dt5f5H7crSadqHE.png",
  },
  openGraph: {
    title: "Adigun - Premium Agency & Portfolio",
    description:
      "Adigun, a premium agency framer template, is a perfect fit for designers, freelancers, agencies, and photographers.",
    images: [{ url: "/images/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adigun - Premium Agency & Portfolio",
    description:
      "Adigun, a premium agency framer template, is a perfect fit for designers, freelancers, agencies, and photographers.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-black antialiased selection:bg-black selection:text-white">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
