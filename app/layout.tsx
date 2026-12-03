import type { Metadata, Viewport } from 'next'
import { FirmProvider } from '@/lib/firm/context'
import { BrandingProvider } from '@/lib/branding/context'
import { I18nProvider } from '@/lib/i18n/context'
import { PinLockProvider } from '@/lib/lock/context'
import { InviteAutoLinker } from '@/components/auth/InviteAutoLinker'
import { APP_NAME, APP_DESCRIPTION, APP_SLOGAN, APP_VERSION, APP_COMMIT_ID } from '@/lib/utils/index'
import { ThemeProvider } from '@/lib/theme/context'
import { UpdateNotification } from '@/components/ui'
import { CookieConsent } from '@/components/ui/CookieConsent'
import './fonts.css'
import './globals.css'
export const metadata: Metadata = {
  title: {
    default: 'ChitVault | Digital Ledger & Auction Management for Chit Funds',
    template: `%s | ${APP_NAME}`,
  },
  description: 'Industrial-grade digital ledger for transparent chit fund auctions, dividend distribution, member passbooks, and instant WhatsApp receipts.',
  keywords: [
    'Chit Fund Software',
    'Auction Chit Management',
    'Chit Fund Digital Ledger',
    'Chit Fund App India',
    'Foreman Commission Calculator',
    'Chit Dividend Split',
    'Tamil Nadu Chit Fund Software',
    'Chit Passbook App'
  ],
  authors: [{ name: 'NVision Systems Pvt Ltd', url: 'https://nvisionsystems.in' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://chitvault.in'),
  openGraph: {
    title: 'ChitVault — Transparent Digital Ledger for Chit Funds',
    description: 'Automate auction bidding, dividend calculations, member passbooks, and instant WhatsApp receipts.',
    url: 'https://chitvault.in',
    siteName: 'ChitVault',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChitVault — Digital Ledger for Chit Funds',
    description: 'Automate chit fund auctions, dividends, collections, and WhatsApp receipts.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png'
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: APP_NAME,
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

import { Providers } from '@/components/Providers'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0038b8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Baloo+Thambi+2:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        {/* Blocking script to prevent theme flickering */}
        <script dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var raw = localStorage.getItem('theme');
                var theme = raw === 'mono' ? 'mono' : 'light';
                localStorage.setItem('theme', theme);
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
                document.documentElement.setAttribute('data-theme', theme);
                document.documentElement.setAttribute('data-active-theme', 'light');
              } catch (e) {}
            })();
          `
        }} />
        {/* Local Fonts are now loaded via fonts.css */}
        {/* ── Version Sync & Self-Healing (Earliest Activation) ── */}
        <script dangerouslySetInnerHTML={{
          __html: `
          (function() {
            var storageKey = 'chitvault_chunk_reload_count';
            function handleSync(errorMessage) {
              var isVersionMismatch = errorMessage && (
                errorMessage.indexOf('ChunkLoadError') !== -1 || 
                errorMessage.indexOf('Loading chunk') !== -1 ||
                errorMessage.indexOf('Failed to fetch') !== -1 ||
                errorMessage.indexOf("Unexpected token '<'") !== -1 ||
                errorMessage.indexOf("Unexpected token '{'") !== -1
              );
              
              if (isVersionMismatch) {
                var now = Date.now();
                var data = JSON.parse(sessionStorage.getItem(storageKey) || '{"count":0, "last":0}');
                
                if (now - data.last > 60000) data.count = 0;
                
                if (data.count < 3) {
                  data.count++;
                  data.last = now;
                  sessionStorage.setItem(storageKey, JSON.stringify(data));
                  
                  console.info('System Sync: New version detected, updating session components...');
                  // Dispatch to show the "Update Available" banner
                  window.dispatchEvent(new CustomEvent('app-update-available'));
                }
              }
            }
            window.addEventListener('error', function(e) { handleSync(e.message); }, true);
            window.addEventListener('unhandledrejection', function(e) { 
              var msg = (e.reason && e.reason.message) || String(e.reason);
              handleSync(msg); 
            });

            // Unregister legacy PWA Service Worker if present
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.getRegistrations().then(function(registrations) {
                for (var i = 0; i < registrations.length; i++) {
                  registrations[i].unregister();
                }
              }).catch(function(err) {
                console.warn('SW unregistration failed: ', err);
              });
            }
          })();
        `}} />
      </head>
      <body>
        <Providers>
          <ThemeProvider>
            <FirmProvider>
              <BrandingProvider>
                <I18nProvider>
                  <PinLockProvider>
                    {children}
                    <InviteAutoLinker />
                    <UpdateNotification />
                    <CookieConsent />
                  </PinLockProvider>
                </I18nProvider>
              </BrandingProvider>
            </FirmProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  )
}
