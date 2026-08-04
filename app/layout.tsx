import "@/styles/global.scss";
import type { Metadata } from "next";
import { Inter, Sekuya } from "next/font/google";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });
const sekuya = Sekuya({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "NextGen Orbit | Premium Software & Web Development Agency",
  description:
    "NextGen Orbit is a premium software agency designing high-performance cloud architectures, bespoke mobile integrations, and interactive 3D WebGL interfaces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
