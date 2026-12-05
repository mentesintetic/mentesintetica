"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { ANALYTICS, TRACKING_ENABLED } from "@/lib/site";
import { CONSENT_EVENT, getConsent, track, type ConsentState } from "@/lib/analytics";

/**
 * Carrega as ferramentas de métricas SOMENTE depois do consentimento do visitante
 * e registra os cliques nos botões de WhatsApp e Instagram (atributo data-track = onde está o botão).
 */
export function Analytics() {
  const [consent, setConsentState] = useState<ConsentState | null>(null);

  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    setConsentState(getConsent());
    const onConsent = (e: Event) => setConsentState((e as CustomEvent<ConsentState>).detail);
    window.addEventListener(CONSENT_EVENT, onConsent);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const where = a.dataset.track ?? "outro";
      if (href.includes("wa.me/")) track("whatsapp_click", { cta_location: where });
      else if (href.includes("instagram.com")) track("instagram_click", { cta_location: where });
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  if (!TRACKING_ENABLED || !consent) return null;
  const { gaId, metaPixelId, vercel } = ANALYTICS;

  return (
    <>
      {consent.analytics && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {consent.analytics && vercel && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      {consent.marketing && metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('consent','grant');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
