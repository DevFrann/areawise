import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AreaWise · Explore with confidence", description: "Travel safety information with maps, evidence and context. Starting in Milan." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
