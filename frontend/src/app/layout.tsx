import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SvgSprite } from "@/components/ui/SvgSprite";
import { AuthProvider } from "@/context/AuthContext";
import { NavigationProvider } from "@/context/NavigationContext";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: {
    default:
      "KrishiHaat | Pre-order this season's harvest, straight from the farmer",
    template: "%s | KrishiHaat",
  },
  description:
    "Reserve fruit, rice, fish and honey by the kilo before it is harvested. Fair prices, named farms, no middlemen.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="font-sans text-ink antialiased"
        cz-shortcut-listen="true"
      >
        <SvgSprite />
        <AuthProvider>
          <NavigationProvider>
            <ToastProvider>{children}</ToastProvider>
          </NavigationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
