import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for the Glorified Panda website: what data is collected, how it is used, analytics, and your rights as a visitor or Skyforge player.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const analytics = Boolean(site.gaMeasurementId);
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="30 November 2026">
      <p>
        This policy explains how Glorified Panda (“we”, “us”) handles information when you visit this website. We aim to collect as little as possible.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>This website has no user accounts, sign-up forms or comment sections, and does not ask for personal information.</li>
        <li>
          If you email us, we receive your email address and whatever you choose to include, and use it only to reply to you.
        </li>
        <li>
          Our hosting provider may keep standard technical server logs (such as IP address, browser type and the pages requested) for security and
          reliability.
        </li>
        {analytics ? (
          <li>
            We use Google Analytics to understand, in aggregate, how visitors use the site (for example which pages are viewed). Google Analytics uses
            cookies and processes data as described in{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google’s Privacy Policy
            </a>
            . IP anonymisation is enabled.
          </li>
        ) : (
          <li>We do not use analytics or advertising cookies on this website.</li>
        )}
      </ul>

      <h2>Local storage</h2>
      <p>
        The site stores one small flag in your browser’s session storage so the animated introduction plays only once per visit. It contains no personal
        information and is deleted when you close the tab.
      </p>

      <h2>Downloads</h2>
      <p>
        When Skyforge is available, downloading it may be served by a third-party file host. That host may log the download request under its own privacy
        policy. Skyforge stores its saves and settings locally on your PC.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct or delete personal data we hold about you. To make a request, please{" "}
        <Link href="/contact">contact us</Link>.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy as the website changes. The date at the top shows when it was last updated.</p>
    </LegalPage>
  );
}
