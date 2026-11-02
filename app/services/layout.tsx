import Header from "@/components/Header/page";  
import GlobalFooter from "@/components/Footer/page";
import "../(site)/globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: 'SEO & Digital Marketing Services | IGR Digital',
  description: 'Explore comprehensive SEO, AI search optimization, PPC advertising, and digital marketing services offered by IGR Digital.',
  alternates: {
    canonical: 'https://igrdigital.com/services/',
  },
  openGraph: {
    title: 'SEO & Digital Marketing Services | IGR Digital',
    description: 'Explore comprehensive SEO, AI search optimization, PPC advertising, and digital marketing services offered by IGR Digital.',
    url: 'https://igrdigital.com/services/',
    siteName: 'IGR Digital',
    type: 'website',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans h-full antialiased`}>
      <body className="font-sans min-h-full flex flex-col">
        <Header />  
        <main className="flex-1">
          {children}
        </main>
        <GlobalFooter />
      </body>
    </html>
  );
}
