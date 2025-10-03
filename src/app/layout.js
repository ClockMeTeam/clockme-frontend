import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ClockMe",
  description: "Tracking your unproductivity",
  icons: {
    icon: 'logo-clockme.ico'
  }
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          <main className="flex-1 bg-gray-100">
            {children}
          </main>
      </body>
    </html>
  );
}
