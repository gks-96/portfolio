import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from "react-hot-toast";
import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Gurkirat | Personal Portfolio',
  description: 'Gurkirat is a full-stack developer with 5 years of experience. Software engineer at Amazon, working in Java, Spring Boot, Apache Kafka, and Apache Flink.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-9EYJCTFJ7L"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-9EYJCTFJ7L');
        `}
      </Script>
      {/* concatenating multiple classes */}
      <body className={`${inter.className} antialiased`}>
          {children}
          <Toaster position="top-right"/>
          <Analytics />
        </body>
    </html>
  )
}
