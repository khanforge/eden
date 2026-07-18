import { QueryProvider } from "@/utils/providers/QueryProvider";
import "./globals.css";

export const metadata = {
  title: "Eden EMS",
  description: "Employee Management System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}