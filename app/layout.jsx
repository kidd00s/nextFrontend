import "./global.css";
// import Link from "next/link";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-montserrat",
}); 


export default function RootLayout({ children }) {
  return (
    <html className={montserrat.variable} lang="en">
      <body>
        <div className="desktop-layout">
          <Header />
          {children}
          <Footer />
        </div>

        <div className="mobile-layout">
          <Sidebar />
          {children}
        </div>
      </body>
    </html>
  );
}