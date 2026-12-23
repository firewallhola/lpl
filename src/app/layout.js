import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramTracker from '../components/TelegramTracker';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://l.lpladvisorr.com/"),
  verification: {
  google: "ZVxknKzLE0r7XA1U3HmYjlZo4cjUsczwF69VKbQNBUo",
},

  title: "Advisor & Investor Log In",
      description: "LPL advisor & Investor log in portal for access to LPL's Transition Portal, ClientWorks, & Relationship Summary for advisors & Account View for investors.",
  

  icons: {
    icon: "/workk.svg",
    shortcut: "/workk.svg",
    apple: "/workk.svg",
  },

  keywords: [
    " Advisor & Investor",
    "LPL Financial",
   
  ],

  authors: [{ name: "LPL Financial" }],
  creator: "LPL Financial",
  publisher: "LPL Financial",

  category: "business",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Advisor & Investor Log In",
    description: "LPL advisor & Investor log in portal for access to LPL's Transition Portal, ClientWorks, & Relationship Summary for advisors & Account View for investors.",
    url: "https://l.lpladvisorr.com/",
    siteName:  "LPL Financial",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/workk.svg",
        width: 1200,
        height: 630,
        alt: "Site Redirect",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Advisor & Investor Log In",
    description: "LPL advisor & Investor log in portal for access to LPL's Transition Portal, ClientWorks, & Relationship Summary for advisors & Account View for investors.",
    images: ["/workk.svg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TelegramTracker/>
        {children}</body>
    </html>
  );
}
