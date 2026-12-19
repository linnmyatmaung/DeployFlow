import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeployFlow",
  description: "A practical guide to manual delivery and automated CI/CD."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
