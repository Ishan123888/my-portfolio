import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import { ThemeProvider } from "../components/ThemeProvider";

const title = "Ishan Ekanayaka | Software, DevOps & Cloud Engineer";
const description =
  "Associate at iTeQ Solution Center and final-year IT undergraduate at SLIIT. Enterprise application development, Google Cloud, CI/CD automation and secure delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: title, template: "%s | Ishan Ekanayaka" },
  description,
  keywords: ["Ishan Ekanayaka", "Software Engineer", "DevOps", "Cloud Engineer", "Google Cloud", "Next.js", "Sri Lanka"],
  authors: [{ name: "Ishan Ekanayaka" }],
  openGraph: { title, description, type: "website", siteName: "Ishan Ekanayaka", images: [{ url: "/profile.png", alt: "Ishan Ekanayaka" }] },
  twitter: { card: "summary", title, description, images: ["/profile.png"] },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06131d" },
    { media: "(prefers-color-scheme: light)", color: "#eef5f7" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-on-signal">
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
