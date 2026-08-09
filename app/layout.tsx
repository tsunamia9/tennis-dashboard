import "./globals.css";

export const metadata = {
  title: "Tennis Dashboard",
  description:
    "A modern tennis analytics dashboard for player statistics, rankings and match data.",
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
