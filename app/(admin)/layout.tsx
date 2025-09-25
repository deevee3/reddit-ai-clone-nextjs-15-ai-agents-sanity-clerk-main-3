import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glenride Admin Panel",
  description: "Glenride Admin Panel",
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
