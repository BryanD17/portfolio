import type { Metadata } from "next";

const PDF = "/Bryan-Joseph-Resume.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Bryan Djenabia Joseph, CS @ San Diego State '28. Mobile App Developer at Faith in Action, CEO & CTO of Certified Automations. StayFit, Gauntlet, a real-time futures data pipeline and WebMARS.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <p className="font-mono text-sm text-[var(--accent)]">~/resume</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Resume</h1>
      <p className="mt-3 text-[var(--fg-muted)]">
        One page, updated December 2026. Every link in the PDF is clickable.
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
      <object
        data={PDF}
        type="application/pdf"
        aria-label="Bryan Djenabia Joseph resume"
        className="mt-8 h-[1100px] w-full rounded-md border border-[var(--border)] bg-white"
      >
        <p className="p-6">
          Your browser can&apos;t show the PDF here.{" "}
          <a href={PDF} className="underline">
            Download it instead.
          </a>
        </p>
      </object>
    </main>
  );
}
