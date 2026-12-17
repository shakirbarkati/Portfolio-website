import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shakir Barkati | Software Developer & Business Technology Partner",
    template: "%s | Shakir Barkati",
  },
  description:
    "I help businesses turn operational challenges into practical digital solutions. Think. Design. Develop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
