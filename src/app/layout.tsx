import type { Metadata, Viewport } from "next";
import "@fontsource-variable/syne";
import "@fontsource-variable/inter";
import "./globals.css";
import Providers from "@/components/Providers";
import CursorDot from "@/components/CursorDot";
import Header from "@/components/Header";
import SideRail from "@/components/SideRail";

const description =
  "Mubshir M K is a full stack developer in Kozhikode, Kerala, building React and Next.js interfaces and Node.js APIs. 4.7 years of experience.";

export const metadata: Metadata = {
  title: "Mubshir M K | Full stack developer",
  description,
  openGraph: {
    title: "Mubshir M K | Full stack developer",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <CursorDot />
          <Header />
          <SideRail />
          {children}
        </Providers>
      </body>
    </html>
  );
}
