import type { Metadata } from "next";
// import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Inter } from 'next/font/google';
import { notFound } from "next/navigation";
import { Locale, routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

// const interr = localFont({
//   src: "./fonts/Inter_28pt-SemiBold.ttf",
//   variable: "--font-inter"
// });

export const metadata: Metadata = {
  title: "Golden Albums",
  description: "Find the best albums of all time",
};

const inter = Inter({ 
  weight: '500',
  subsets: ['latin'] 
})

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string}
}>) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params; 
  if (!routing.locales.includes(locale as unknown as Locale)) {
    notFound();
  }

    // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  
  return (
    <html lang={locale}>
      <body
        className={inter.className}
      >
        <NextIntlClientProvider messages={messages}>
        <Navbar locale={locale} />
        {children}
        <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
