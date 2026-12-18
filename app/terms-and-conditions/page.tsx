import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { restaurant } from "@/config/restaurant";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${restaurant.name}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPage title="Terms & Conditions" lastUpdated="December 2026">
      <p>
        These Terms &amp; Conditions govern your use of the {restaurant.name}{" "}
        website. This is placeholder text and should be reviewed and adapted to
        the restaurant&rsquo;s actual terms before publication.
      </p>

      <section className="space-y-3">
        <h2>Use of This Website</h2>
        <p>
          This website is provided for general information about {restaurant.name}.
          By using it, you agree to use it lawfully and not to misuse or disrupt
          the site. [Add any specific usage conditions here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Information Accuracy</h2>
        <p>
          We aim to keep information such as descriptions and contact details
          accurate and up to date, but we do not warrant that all content is
          error-free or current. [Clarify your position on accuracy here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Reservations &amp; Enquiries</h2>
        <p>
          Contact made through WhatsApp is subject to availability and
          confirmation by the restaurant. A message does not constitute a
          guaranteed reservation until confirmed by us. [Insert your reservation
          policy here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Intellectual Property</h2>
        <p>
          All branding, text and images on this site are owned by or licensed to{" "}
          {restaurant.name} and may not be reused without permission. [Confirm
          image licensing and ownership before publishing.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Limitation of Liability</h2>
        <p>
          To the extent permitted by law, {restaurant.name} is not liable for any
          loss arising from the use of this website. [Have this clause reviewed by
          a legal professional.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Changes to These Terms</h2>
        <p>
          We may update these Terms &amp; Conditions from time to time. Continued
          use of the website constitutes acceptance of the updated terms. [Add an
          effective-date policy here.]
        </p>
      </section>

      <section className="space-y-3">
        <h2>Contact Us</h2>
        <p>
          For questions about these Terms &amp; Conditions, please contact us via
          the WhatsApp button on our homepage. [Add a business address and email
          before publishing.]
        </p>
      </section>
    </LegalPage>
  );
}
