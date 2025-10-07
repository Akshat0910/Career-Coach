import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";




export const metadata = {
  title: "Career Coach",
  description: "Give guidance on your career path using AI",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>
        <body>
         
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

         
        </body>
      </html>
    </ClerkProvider>
  );
}
