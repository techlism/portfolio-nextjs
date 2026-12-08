import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { everythingElse, faq, features, neatsms } from "./neatsms-data";

export const metadata: Metadata = {
  title: { absolute: neatsms.title },
  description: neatsms.description,
  alternates: { canonical: neatsms.siteUrl },
  openGraph: {
    title: neatsms.title,
    description: neatsms.description,
    url: neatsms.siteUrl,
    type: "website",
    images: [{ url: "/neatsms/feature-graphic-1024x500.png", width: 1024, height: 500, alt: "NeatSMS: Your SMS, sorted." }],
  },
  twitter: {
    card: "summary_large_image",
    title: neatsms.title,
    description: neatsms.description,
    images: ["/neatsms/feature-graphic-1024x500.png"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: neatsms.name,
    operatingSystem: "Android",
    applicationCategory: "CommunicationApplication",
    description:
      "Private SMS app that sorts text messages into tabs, puts verification codes on top, summarises bank alerts and filters spam, entirely on your phone.",
    url: neatsms.siteUrl,
    image: "https://techlism.com/neatsms/icon-512.png",
    softwareVersion: neatsms.version,
    ...(neatsms.onPlayStore ? { downloadUrl: neatsms.playUrl } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Organization", name: neatsms.developer, url: "https://techlism.com" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

function PlayButton() {
  if (!neatsms.onPlayStore) {
    return (
      <span className="inline-flex items-center rounded-lg border px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400">
        Coming soon to Google Play
      </span>
    );
  }
  return (
    <a
      href={neatsms.playUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85 dark:bg-neutral-100 dark:text-neutral-900"
    >
      Get it on Google Play
    </a>
  );
}

export default function NeatSmsPage() {
  return (
    <article className="max-w-3xl py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <Image
          src="/neatsms/icon-512.png"
          alt="NeatSMS app icon"
          width={96}
          height={96}
          priority
          className="rounded-[22px] shadow-sm"
        />
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            {neatsms.name}: your SMS, sorted
          </h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            A free, private SMS app for Android by {neatsms.developer}.
          </p>
        </div>
      </header>

      <p className="mt-6 text-base lg:text-lg">
        NeatSMS sorts your text messages for you. Verification codes on top, bank alerts in one place, promotions and
        spam out of your way. Everything happens on your phone.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <PlayButton />
        <Link href="/apps/neatsms/privacy" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
          Privacy policy
        </Link>
      </div>

      <div className="mt-10 space-y-14">
        {features.map((feature, i) => (
          <section
            key={feature.title}
            className={`flex flex-col items-center gap-6 md:flex-row ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
          >
            <div className="md:w-1/2">
              <h2 className="text-2xl font-semibold tracking-tight">{feature.title}</h2>
              <p className="mt-3 opacity-90">{feature.body}</p>
            </div>
            {feature.image && (
              <div className="md:w-1/2 flex justify-center">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  width={1080}
                  height={2400}
                  sizes="(min-width: 768px) 240px, 60vw"
                  className="h-auto w-[60vw] max-w-[240px] rounded-2xl border shadow-sm"
                />
              </div>
            )}
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Everything you expect from a messaging app</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {everythingElse.map((item) => (
            <li key={item} className="rounded-md bg-neutral-100 px-3 py-2 text-sm dark:bg-neutral-800">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
        <dl className="mt-4 space-y-5">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-semibold">{q}</dt>
              <dd className="mt-1 opacity-90">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="mt-14 border-t pt-6 text-sm text-neutral-600 dark:text-neutral-400">
        NeatSMS is made by {neatsms.developer}. Contact:{" "}
        <a href={`mailto:${neatsms.supportEmail}`} className="hover:underline">
          {neatsms.supportEmail}
        </a>
        {" · "}
        <Link href="/apps/neatsms/privacy" className="hover:underline">
          Privacy policy
        </Link>
      </footer>
    </article>
  );
}
