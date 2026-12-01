import type { Metadata, Viewport } from "next";
import { Caveat, Geist_Mono, Quicksand } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import ScrollReset from "@/components/ScrollReset";
import SiteBackground from "@/components/SiteBackground";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lateef = localFont({
  src: "../../public/font/Lateef,Rakkas/Lateef/Lateef-Regular.ttf",
  variable: "--font-lateef",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const rakkas = localFont({
  src: "../../public/font/Lateef,Rakkas/Rakkas/Rakkas-Regular.ttf",
  variable: "--font-rakkas",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const vazirmatn = localFont({
  src: "../../public/font/vazirmatn/Vazirmatn-ghalamoom.com_/Vazirmatn-ghalamoom.com/static/Vazirmatn-Regular.ttf",
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const sgKara = localFont({
  src: "../../public/font/SG-kara/SG-kara/SG kara/SGKara-Light.ttf",
  variable: "--font-sg-kara",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alito.ir"),
  title: "Alireza Torabi | Frontend Developer & UI Designer",
  description:
    "Portfolio of Alireza Torabi, Frontend Developer and UI Designer.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const themeScript = `
    (function() {
      try {
        const storedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = storedTheme || (prefersDark ? 'dark' : 'light');
        const root = document.documentElement;
        root.classList.toggle('dark', theme === 'dark');
        root.style.colorScheme = theme;
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${quicksand.variable} ${caveat.variable} ${geistMono.variable} ${lateef.variable} ${rakkas.variable} ${vazirmatn.variable} ${sgKara.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-script" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <ScrollReset />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange
        >
          <SiteBackground />
          <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}