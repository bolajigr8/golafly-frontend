import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ProvidersClient from "@/util/providers/client";
import GoogleAnalytics from "@/components/shared/google-analytics";


export const metadata: Metadata = {
  title: {
    default: "Golafly – Football Tickets, Travel & Scouting Camps",
    template: "%s | Golafly",
  },
  description: "Book football tickets, travel packages, and join elite scouting camps with Golafly. Experience matches or get discovered by professional scouts.",
  verification: {
    google: "pjqUrMpoicx8CF-etvwTVlyTlssgRCTr3HJa06mYlZ0",
  },
  icons: {
    icon: [{ url: "/favicon-new.png", type: "image/png" }],
    apple: [{ url: "/favicon-new.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Cookiebot Consent */}
        <script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="9ffd8641-fd6e-4fef-8729-02e7f27c6874" data-blockingmode="auto" type="text/javascript"></script>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-8Z3J5PLGX0" data-cookieconsent="statistics"></script>
        <script data-cookieconsent="statistics" dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-8Z3J5PLGX0');
          `
        }}></script>
        {/* Meta Pixel Code */}
        <script data-cookieconsent="marketing" dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '987965347324439');
            fbq('track', 'PageView');
          `
        }}></script>
      </head>
      <body
        className={`font-sans antialiased`}
      >
        <noscript><img height="1" width="1" style={{display:"none"}} src="https://www.facebook.com/tr?id=987965347324439&ev=PageView&noscript=1" alt="" /></noscript>
        <div id="fb-root"></div>
        <Script
          strategy="afterInteractive"
          id="facebook-jssdk"
          dangerouslySetInnerHTML={{
            __html: `
              (function(d, s, id) {
                var js, fjs = d.getElementsByTagName(s)[0];
                if (d.getElementById(id)) return;
                js = d.createElement(s); js.id = id;
                js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0";
                fjs.parentNode.insertBefore(js, fjs);
              }(document, 'script', 'facebook-jssdk'));
            `,
          }}
        />
        <GoogleAnalytics />
        <ProvidersClient>{children}</ProvidersClient>
      </body>
    </html>
  );
}
