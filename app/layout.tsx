// @ts-expect-error Next.js handles CSS side-effect imports at build time.
import "./globals.css";

export const metadata = {
  title: "Student Management System",
  description: "Student CRUD App",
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