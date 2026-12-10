import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import Footer from "@/components/footer";
import { ActiveSectionContextProvider } from "@/context/active-section-context";
import { ThemeContextProvider } from "@/context/theme-context";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://ateefa-hafeez.vercel.app"),
  title: `${profile.name} | Software Engineer`,
  description: `${profile.name} — ${profile.role} specializing in ${profile.specialization}. Based in ${profile.location}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className="bg-linen-50 text-espresso-800 relative font-sans antialiased selection:bg-terracotta-500/20 dark:bg-espresso-950 dark:text-linen-100 dark:selection:bg-terracotta-500/35 overflow-x-hidden">
        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            {children}
            <Footer />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
