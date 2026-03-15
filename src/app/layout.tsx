'use client';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { PageTransition } from '@/components/page-transition';
import { usePathname } from 'next/navigation';
import AuthGuard from '@/components/auth/auth-guard';
import { FirebaseClientProvider } from '@/firebase/client-provider';

// Metadata can't be exported from a client component.
// We can define it here or in a separate metadata file if needed.
// export const metadata: Metadata = {
//   title: 'QuantAxis AI',
//   description: 'AI-powered stock trading analytics platform',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <title>QuantAxis AI</title>
        <meta name="description" content="AI-powered stock trading analytics platform" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            {isAuthPage ? (
              <div className="flex min-h-screen w-full items-center justify-center bg-background">
                {children}
              </div>
            ) : (
              <AuthGuard>
                <div className="flex h-screen w-full">
                  <AppSidebar />
                  <div className="flex flex-1 flex-col overflow-auto">
                    <Header />
                    <main className="flex-1 p-4 sm:p-6 lg:p-8">
                      <PageTransition>{children}</PageTransition>
                    </main>
                  </div>
                </div>
              </AuthGuard>
            )}
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
