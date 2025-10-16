import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import "./globals.css";

import { Header } from "@pfy-core/components/header";
import { Footer } from "@pfy-core/components/footer";

const robotoSans = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Pomofy - A simple pomodoro timer with lofi music",
  description:
    "Concentrate on your tasks with Pomofy, a simple pomodoro timer featuring relaxing lofi music to boost your productivity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${robotoSans.variable} antialiased`}>
        <div className="h-dvh bg-zinc-100 flex flex-col gap-8">
          <Header />

          {children}

          <Footer />
        </div>
      </body>
    </html>
  );
}
