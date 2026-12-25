import localFont from "next/font/local";
import { personSchema, websiteSchema, toJsonLd } from "../src/utils/structuredData";
import { GoogleAnalytics } from "@next/third-parties/google";
import Providers from "./Providers";
import "../src/styles/globals.css";

const googleSans = localFont({
  src: [
    {
      path: "../public/fonts/GoogleSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://aryankr.in"),
  title: "Aryan Kumar | Data Engineer",
  description:
    "Official portfolio of Aryan Kumar, AWS Data Engineer specializing in PySpark, SQL, ETL/ELT, data lakes, and Amazon Redshift.",
  keywords:
    "aryan kumar, aryan kumar data engineer, aws data engineer, pyspark, python, sql, aws glue, amazon redshift, amazon athena, data lake, aryan kumar portfolio",
  authors: [{ name: "Aryan Kumar" }],
  creator: "aryan kumar",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/manifest.json",
  verification: {
    google: [
      "qGQzl78dYX4EIXhyvMpsobnn5Z1dvz1lv5Gq45smSCE",
      "kKoA_bu1dIXSUlTsCLD335y9QhOM3fHqM8cBO7J22Ak",
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryankr.in",
    siteName: "Aryan Kumar Portfolio",
    title: "Aryan Kumar | Data Engineer",
    description:
      "Official portfolio of Aryan Kumar, AWS Data Engineer specializing in PySpark, SQL, ETL/ELT, data lakes, and Amazon Redshift.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aryanjsx",
    site: "@aryanjsx",
  },
  other: {
    "google-adsense-account": "ca-pub-3385842186855848",
    "p:domain_verify": "418e0f35dde54082f7dbadfd645efa36",
    "msapplication-TileColor": "#0b0b0c",
    "msapplication-TileImage": "/icons/icon-192.png",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

// Runs before paint so the saved theme is applied without a flash.
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");t=(t==="light"||t==="dark")?t:"dark";d.setAttribute("data-theme",t);d.style.colorScheme=t}catch(e){d.setAttribute("data-theme","dark");d.style.colorScheme="dark"}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={googleSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="me" href="https://github.com/aryanjsx" />
        <link rel="me" href="https://www.linkedin.com/in/aryanjsx" />
        <link rel="me" href="https://x.com/aryanjsx" />
        <link rel="me" href="https://aryanjsx.medium.com" />
        <link rel="me" href="https://dev.to/aryanjsx" />
        <link rel="me" href="https://www.npmjs.com/~aryanjsx" />
        <link rel="me" href="https://app.daily.dev/aryanjsx" />
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://api.github.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://api.github.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(websiteSchema) }}
        />
      </head>
      <body>
        <noscript>
          <div className="noscript">
            <h1>Aryan Kumar</h1>
            <p>Data Engineer</p>
            <p>
              Please enable JavaScript to view this portfolio at{" "}
              <a href="https://aryankr.in">aryankr.in</a>.
            </p>
          </div>
        </noscript>
        <Providers>{children}</Providers>
        <GoogleAnalytics gaId="G-FC0PX75F4B" />
      </body>
    </html>
  );
}
