import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./main.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shihab Bhuiya | Aspiring Software Engineer",
  description: "Portfolio of Shihab Bhuiya, a CSE student focused on Problem Solving, DSA, and Web Development.",
};

import SmoothScroll from "@/components/SmoothScroll";
import CursorFollower from "@/components/CursorFollower";
import NoiseOverlay from "@/components/NoiseOverlay";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} h-full dark`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md antialiased bg-surface-container-lowest min-h-full">
        <SmoothScroll>
          <NoiseOverlay />
          <CursorFollower />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
