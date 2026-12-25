import type { Metadata } from "next";

const PDF = "/Bryan-Joseph-Resume.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Bryan Djenabia Joseph, CS @ San Diego State '28. Mobile App Developer at Faith in Action, CEO & CTO of Certified Automations. StayFit, Gauntlet, a real-time futures data pipeline and WebMARS.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume · Bryan Djenabia Joseph",
    images: [{ url: "/resume-og.png", width: 1200, height: 630, alt: "Bryan Djenabia Joseph resume" }],
  },
};

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <p className="font-mono text-sm text-[var(--accent)]">~/resume</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Resume</h1>
      <p className="mt-3 text-[var(--fg-muted)]">
        One page, updated December 2026. Click the preview or open the PDF for clickable links.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={PDF}
          download="Bryan-Joseph-Resume.pdf"
          className="rounded-md bg-[var(--accent)] px-4 py-2 font-medium text-[var(--bg)]"
        >
          Download PDF
        </a>
        <a
          href={PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-[var(--border)] px-4 py-2 font-medium"
        >
          Open in a new tab
        </a>
      </div>
      <a href={PDF} target="_blank" rel="noopener noreferrer" className="mt-8 block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/resume-preview.png"
          alt="Page one of Bryan Djenabia Joseph's resume. Open the PDF for clickable links."
          width={1275}
          height={1650}
          className="w-full rounded-md border border-[var(--border)] bg-white"
        />
      </a>
    </main>
  );
}
