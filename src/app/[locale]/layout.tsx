import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

const commissioner = Commissioner({
  subsets: ["latin"],
  variable: "--next-font-commissioner",
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

export const metadata: Metadata = {
  title: "Creative Agency",
  description:
    "We specialize in visual storytelling by creating cohesive brand and website design solutions for small businesses, giving lasting impressions to audiences in a digital world.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  // Validate the locale
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // This is important for static rendering & caching
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang="en"
      className={`${commissioner.variable} h-full antialiased`}
    >
      <NextIntlClientProvider messages={messages}>
        <body className="">
          <Header />
          {children}
          <Footer />
          {/* <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cmsData.jsonLD).replace(
              /</g,
              "\\u003c"
            ),
          }}
        /> */}
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
