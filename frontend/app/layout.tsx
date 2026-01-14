import type { Metadata } from "next";
import ThemeProvider from '../src/components/ThemeProvider';

export const metadata: Metadata = {
  title: "Property List Dynamic UI",
  description: "Dynamic property listings with multiple UI approaches",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}