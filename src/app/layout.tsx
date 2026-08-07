import type { Metadata } from "next";
import "../styles/index.css";
import { Providers } from "./providers";
import { Toaster } from "@/app/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://your-portfolio-domain.com"),
  title: "Frontend Developer Portfolio",
  description:
    "Showcase your skills and projects with a visually striking frontend developer portfolio featuring a modern dark theme and interactive elements.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
