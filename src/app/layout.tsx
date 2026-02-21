import type { Metadata } from "next";
export const metadata: Metadata = { title: "Parkchester Plumbing | Bronx NY", description: "Call (718) 828-0900" };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
