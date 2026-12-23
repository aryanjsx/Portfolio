import localFont from "next/font/local";
import { personSchema, websiteSchema } from "../src/utils/structuredData";
import { GoogleAnalytics } from "@next/third-parties/google";
import Providers from "./Providers";
import "../src/styles/globals.css";
import "../src/styles/social-icons.css";

const montserrat = localFont({
  src: "../public/fonts/Montserrat-Regular.ttf",
  variable: "--font-montserrat",
  display: "swap",
});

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
    icon: "/logo.png",
    apple: "/logo.png",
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
    images: [
      {
        url: "/seo/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Aryan Kumar — Data Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aryanjsx",
    site: "@aryanjsx",
  },
  other: {
    "google-adsense-account": "ca-pub-3385842186855848",
    "p:domain_verify": "418e0f35dde54082f7dbadfd645efa36",
    "msapplication-TileColor": "#000000",
    "msapplication-TileImage": "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${googleSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}else{document.documentElement.setAttribute("data-theme","dark");document.documentElement.style.colorScheme="dark"}}catch(e){document.documentElement.setAttribute("data-theme","dark");document.documentElement.style.colorScheme="dark"}})()`,
          }}
        />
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <noscript>
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              fontFamily: "sans-serif",
            }}
          >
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
