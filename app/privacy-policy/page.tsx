import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { restaurant } from "@/config/restaurant";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${restaurant.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="December 2026">
      <p>
        This Privacy Policy explains how {restaurant.name} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo; or &ldquo;our&rdquo;) handles information when you visit
        our website. This is placeholder text and should be tailored to the
        restaurant&rsquo;s actual practices before publication.
      </p>

      <section className="space-y-3">
        <h2>Information We Collect</h2>
        <p>
          Our website is a simple informational landing page and does not host
          accounts, carts or online payments. We do not collect personal
          information through forms on this site. If you contact us via WhatsApp,
          any details you share are processed by WhatsApp under its own terms and
          privacy policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2>How We Use Information</h2>
        <p>
          Any information you choose to send us (for example, a reservation
          request) is used solely to respond to your enquiry and to provide our
          services. [Describe your actual use of information here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Cookies &amp; Analytics</h2>
        <p>
          This site does not use cookies to track you. [If you add analytics or
          other cookies in the future, disclose them here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Third-Party Services</h2>
        <p>
          We link to WhatsApp for direct contact. We are not responsible for the
          content or privacy practices of third-party services. [List any other
          third parties here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Your Rights</h2>
        <p>
          Depending on your location, you may have rights regarding your personal
          data, including access, correction and deletion. [Insert the applicable
          rights and how to exercise them.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Contact Us</h2>
        <p>
          For any questions about this Privacy Policy, please contact us via the
          WhatsApp button on our homepage. [Add a business address and email
          before publishing.]
        </p>
      </section>
    </LegalPage>
  );
}
