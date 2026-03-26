import "./globals.css";

export const metadata = {
  title: "UnitedCouriers",
  description: "Modern logistics platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}