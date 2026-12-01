import type { Metadata } from "next";
import { portfolioData } from "../src/data/portfolioData";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — Portfolio`,
  description: portfolioData.personal.bio,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
