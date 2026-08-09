import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: {
    default: "NextOra - Launch Your US Business",
    template: "%s | NextOra"
  },
  description:
    "US LLC formation assistance, EIN support and business launch services for entrepreneurs in Morocco.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}