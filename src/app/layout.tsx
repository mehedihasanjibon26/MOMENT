import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "MOMENT — Time, beautifully considered", description: "A cinematic study of time and precision." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
