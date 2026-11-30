import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of Use for the Glorified Panda website and official Skyforge downloads: content ownership, game licence, acceptable use and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms" updated="30 November 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>Our content</h2>
      <p>
        The Glorified Panda name and logo, the Skyforge name, artwork and all other content on this website belong to Glorified Panda unless stated
        otherwise. You may share links to this website and use our artwork to write about or cover our games, but you may not use our branding in a way
        that suggests endorsement or claims it as your own.
      </p>

      <h2>Game downloads</h2>
      <ul>
        <li>Official Skyforge builds are only offered on this website. We cannot vouch for copies obtained elsewhere.</li>
        <li>Skyforge is licensed to you for personal use. You may not resell, redistribute or claim ownership of the game or its files.</li>
        <li>
          Skyforge is an independent game in active development. It is provided “as is”, and we cannot guarantee it will be free of errors or run on every
          system. Please check the system requirements before installing.
        </li>
        <li>Third-party data and assets in the game are used under their own licences, listed in the game’s Credits.</li>
      </ul>

      <h2>Acceptable use</h2>
      <p>Do not attempt to disrupt, overload or gain unauthorised access to this website or its hosting.</p>

      <h2>Links</h2>
      <p>This site may link to third-party websites. We are not responsible for their content or policies.</p>

      <h2>Liability</h2>
      <p>
        To the extent permitted by law, Glorified Panda is not liable for any indirect or consequential loss arising from your use of this website or our
        games. Nothing in these terms limits rights you have under applicable consumer law.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms from time to time. Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
