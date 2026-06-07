import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sreesankar S — AI & Robotics Engineer",
  description: "Portfolio of Sreesankar S — AI & Robotics Enthusiast, Embedded Systems Developer, and Python Programmer from Ernakulam, Kerala, India.",
  keywords: ["Sreesankar", "AI", "Robotics", "Embedded Systems", "Python", "Portfolio", "Machine Learning", "NLP", "Arduino", "ESP32"],
  authors: [{ name: "Sreesankar S" }],
  openGraph: {
    title: "Sreesankar S — AI & Robotics Engineer",
    description: "AI & Robotics Enthusiast | Embedded Systems Developer | Python Programmer",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sreesankar S — AI & Robotics Engineer",
    description: "AI & Robotics Enthusiast | Embedded Systems Developer | Python Programmer",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
