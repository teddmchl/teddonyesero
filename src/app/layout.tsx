import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { GridOverlay } from "@/components/ui/GridOverlay"; // Keeping as fallback or overlay
import { AsciiBackground } from "@/components/ui/AsciiBackground";
import { IdentityTag } from "@/components/ui/IdentityTag";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tedd Onyesero | Software Engineer & Systems Builder",
  description: "Premium portfolio of Tedd Onyesero, a software engineer and founder building the future of technology in Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll />
          <AsciiBackground />
          <GridOverlay />
          <IdentityTag />
          <Navbar />
          <CommandMenu />
          <main className="relative z-10">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
