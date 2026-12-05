import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/features/legal/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[date]">
      <LegalSection title="1. Who we are">
        <p>
          [Company legal name] (&ldquo;Streetwise&rdquo;) decides how and why your personal data is used, which makes us the &ldquo;data controller&rdquo;. Contact: [privacy email address], [address].
        </p>
      </LegalSection>
      <LegalSection title="2. What we collect">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Account details:</strong> your name, email address, and password (which we store in a protected, scrambled form, never as plain text).
          </li>
          <li>
            <strong>Location:</strong> your device&apos;s location when you use the app, so we can show spots near you and check that you are close to a spot when you start a trip.
          </li>
          <li>
            <strong>Photos and spot details:</strong> what you submit when you contribute a spot.
          </li>
          <li>
            <strong>Payments and payouts:</strong> records of what you paid or were paid. Card payments are handled by our payment provider; we do not store your card number.
            For withdrawals we may collect identity and bank details to verify you.
          </li>
          <li>
            <strong>Technical data:</strong> your device, browser, and how you use the app, to keep it working and secure.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Locations and photos">
        <p>
          The exact location of a spot is protected: other people see only an approximate position until they start a trip. Photos taken on phones can contain hidden location
          data; we remove it from photos before they are shown to anyone else.
        </p>
      </LegalSection>
      <LegalSection title="4. How we use your data">
        <p>
          To run your account, show nearby spots, review and reward contributions, take and pay out money, prevent fraud and abuse, answer your questions, and improve
          Streetwise. [Lawyer to list the legal basis for each use.]
        </p>
      </LegalSection>
      <LegalSection title="5. Who we share it with">
        <p>
          Only the companies that help us run the service, and only what they need: hosting and database ([Supabase]), email ([Resend]), payments ([Paystack / Flutterwave]), and
          mapping ([provider]). We may also share data when the law requires it. We do not sell your personal data. [Confirm final provider list before launch.]
        </p>
      </LegalSection>
      <LegalSection title="6. How long we keep it">
        <p>We keep data for as long as your account is open and for as long as the law requires us to keep financial records. [Lawyer to set periods.]</p>
      </LegalSection>
      <LegalSection title="7. Your rights">
        <p>
          You can ask to see, correct, or delete your data, object to some uses, or withdraw consent, and you can complain to the Nigeria Data Protection Commission.
          Email [privacy email address]. [Lawyer to confirm.]
        </p>
      </LegalSection>
      <LegalSection title="8. Security, children, and transfers">
        <p>
          We use industry-standard protections, but no system is perfectly secure. Streetwise is not for people under [18]. Some of our providers may process data outside
          Nigeria; where they do, we require appropriate protections. [Lawyer to confirm.]
        </p>
      </LegalSection>
      <LegalSection title="9. Changes">
        <p>If we change this policy in a way that matters, we will tell you in the app or by email.</p>
      </LegalSection>
    </LegalPage>
  );
}