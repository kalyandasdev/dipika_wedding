import { Cormorant_Garamond, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata = {
  title: "Dipika's Wedding Invitation | দীপীকাৰ শুভ বিবাহ",
  description:
    "You are cordially invited to the wedding of Dipika Das — Monday, 1st February 2027, Uttar Ganak Gari, Sarbhog, Barpeta, Assam.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${notoBengali.variable} bg-paper antialiased`}>
        {children}
      </body>
    </html>
  );
}
