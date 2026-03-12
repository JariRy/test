import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CS2 Performance Analyzer",
  description: "Track and improve your Counter-Strike 2 performance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-cs2-border bg-cs2-card/50 backdrop-blur sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-cs2-orange flex items-center justify-center text-black font-black text-xs">
              CS
            </div>
            <span className="font-semibold text-white tracking-tight">CS2 Analyzer</span>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
