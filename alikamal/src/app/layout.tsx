import type { Metadata } from "next";
import BackgroundParticles from "@/components/BackgroundParticles";
import CurtainEffect from "@/components/CurtainEffect";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ali Kamal | Full Stack Web Developer",
  description: "Portfolio of Ali Kamal, a junior Full Stack Web Developer based in Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Simple inline script to prevent theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var d = document.documentElement;
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    d.setAttribute('data-theme', 'dark');
                  } else {
                    d.removeAttribute('data-theme');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <CurtainEffect />
        <BackgroundParticles />
        {children}
      </body>
    </html>
  );
}
