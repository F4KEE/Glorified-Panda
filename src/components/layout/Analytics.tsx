import Script from "next/script";
import { site } from "@/config/site";

/**
 * Google Analytics 4 — only loaded when NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 * Note: in regions that require consent (e.g. EU/UK), add a consent banner before enabling.
 */
export function Analytics() {
  const id = site.gaMeasurementId;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
