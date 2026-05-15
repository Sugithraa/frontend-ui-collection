import "./globals.css";
// app/layout.tsx
import Navbar from "@/components/Navbar";

import { Poppins } from "next/font/google";
import SmoothAOS from "@/components/SmoothAOS";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <SmoothAOS />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
