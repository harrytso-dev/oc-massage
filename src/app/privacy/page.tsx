import type { Metadata } from "next";
import config from "@/config";
import { getBuildDateString } from "@/lib/build-time";

export const metadata: Metadata = {
  title: `Privacy Policy — ${config.business.name}`,
  description: `Privacy policy for ${config.business.name}.`,
};

export default async function PrivacyPage() {
  const name = config.business.name;
  const email = config.contact.email;
  const address = config.contact.address;
  const lastUpdated = await getBuildDateString();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl font-bold text-ink">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink/60">Last updated: {lastUpdated}</p>

      <div className="mt-8 flex flex-col gap-6 text-ink/80">
        <p>
          {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting your
          privacy. This policy explains what personal information we collect, how we use it, and
          your rights under the UK General Data Protection Regulation (UK GDPR) and the Data
          Protection Act 2018.
        </p>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">Who we are</h2>
          <p className="mt-2">
            {name}, {address}. You can contact us at{" "}
            <a href={`mailto:${email}`} className="text-primary underline">
              {email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">What we collect</h2>
          <p className="mt-2">
            When you book a treatment, contact us, or sign up for gift vouchers, we may collect
            your name, email address, phone number, and details of the services you book.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">How we use it</h2>
          <p className="mt-2">
            We use your information to manage bookings, respond to enquiries, process payments for
            treatments and gift vouchers, and, where you have agreed, to send you occasional
            updates about the business.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">Who we share it with</h2>
          <p className="mt-2">
            We may share limited information with third parties who help us run the business, such
            as our booking and payment providers, strictly for the purpose of delivering our
            services. We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">Your rights</h2>
          <p className="mt-2">
            Under UK GDPR, you have the right to access, correct, or delete your personal
            information, and to object to or restrict certain processing. To exercise these
            rights, contact us at the email address above. You also have the right to complain to
            the Information Commissioner&apos;s Office (ICO) at{" "}
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              ico.org.uk
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">Cookies</h2>
          <p className="mt-2">
            This website does not use tracking or advertising cookies. Any cookies set are strictly
            necessary for the site to function.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-ink">Changes to this policy</h2>
          <p className="mt-2">
            We may update this policy from time to time. Any changes will be posted on this page.
          </p>
        </section>

        <p className="rounded-card border border-black/10 bg-black/[0.02] p-4 text-xs text-ink/50">
          This is a template policy, not legal advice. Please have it reviewed to confirm it matches
          how your business actually collects and uses data before publishing.
        </p>
      </div>
    </div>
  );
}
