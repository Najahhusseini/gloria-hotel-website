import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gloria Hotel - Authentic Hospitality in Jerusalem",
  description: "Experience authentic hospitality at Gloria Hotel in the heart of Jerusalem's Old City. Comfortable rooms near major religious sites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        {/* Navigation Bar - Dark Navy Theme */}
        <nav className="bg-[#061228]/95 backdrop-blur-md fixed w-full top-0 z-50 transition-all duration-300 border-b border-[#D4AF37]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex-shrink-0">
                <Link href="/" className="text-2xl font-serif font-bold text-[#D4AF37] tracking-wide">
                  Gloria Hotel
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  <Link href="/" className="text-gray-200 hover:text-[#D4AF37] px-3 py-2 text-sm uppercase tracking-wide font-semibold transition">
                    Home
                  </Link>
                  <Link href="/rooms" className="text-gray-200 hover:text-[#D4AF37] px-3 py-2 text-sm uppercase tracking-wide font-semibold transition">
                    Rooms
                  </Link>
                  <a 
                    href="https://neo.cultbooking.com/CPC/?agentcode=58078&hotelcode=82276&token=2JXPZYd9RlfyiLxMApWG0LRi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-[#D4AF37] text-[#061228] px-6 py-2 rounded-full text-sm uppercase tracking-wide font-semibold hover:bg-[#C59B27] transition shadow-md inline-block"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content with padding for fixed navbar */}
        <main className="pt-20">
          {children}
        </main>

        {/* Footer has been removed from layout.tsx - Now only in page.tsx */}
      </body>
    </html>
  );
}