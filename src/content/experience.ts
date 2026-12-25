import type { ExperienceGroup } from "@/content/schema";

/**
 * THREE discrete Discovery Partners Institute roles with exact LinkedIn
 * dates, per CONFLICT 1's resolution. The resume's merged Jun 2022 to Aug
 * 2024 span is deliberately NOT used anywhere.
 */
export const experience: ExperienceGroup[] = [
  {
    organization: "Faith in Action",
    location: "Remote",
    combinedSummary:
      "Mobile app developer for the national faith-based community organizing network, part time through April 2027.",
    roles: [
      {
        organization: "Faith in Action",
        title: "Mobile App Developer",
        location: "Remote",
        startDate: "2027-01",
        endDate: null,
        description:
          "Building the mobile experience for the network's organizing work, working directly with leadership on requirements and a phased delivery plan.",
        skills: ["Mobile development", "Product requirements", "Stakeholder communication"],
      },
    ],
  },
  {
    organization: "Certified Automations",
    location: "Chicago, IL",
    combinedSummary:
      "Founded an AI automation company that audits local businesses for lost revenue, then builds the AI systems and websites that recover it.",
    roles: [
      {
        organization: "Certified Automations",
        title: "CEO & CTO",
        location: "Chicago, IL",
        startDate: "2026-11",
        endDate: null,
        description:
          "Run the business and build everything it sells. Shipped the marketing site (Next.js, Supabase-backed audit form) and the internal CRM: 29 modules including pipeline, dialer, inbox, proposals, invoices, commissions and compliance, with 50+ database migrations, 180+ test files and two-step sign-in.",
        skills: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "AI automation", "Sales"],
      },
    ],
  },
  {
    organization: "Discovery Partners Institute (University of Illinois System)",
    program: "Digital Scholars",
    location: "Chicago, IL",
    combinedSummary:
      "Selected three times across two years for the University of Illinois System's competitive Digital Scholars program, training in iOS development and applied data science, and teaching Swift to 100+ middle-school students across all cohorts.",
    roles: [
      {
        organization: "Discovery Partners Institute (University of Illinois System)",
        program: "Digital Scholars",
        title: "Student Intern",
        location: "Chicago, IL",
        startDate: "2023-06",
        endDate: "2023-08",
        description:
          "Worked across the data science track (data gathering, preparation, visualization, and machine learning), applying each on real projects rather than exercises, with an emphasis on ethical and responsible data practice.",
        skills: ["Python", "Data analysis", "Data visualization", "Machine learning"],
      },
      {
        organization: "Discovery Partners Institute (University of Illinois System)",
        program: "Digital Scholars",
        title: "Youth Mentor",
        location: "Chicago, IL",
        startDate: "2023-01",
        endDate: "2023-05",
        description:
          "Mentored a cohort of 25 middle-school students from zero programming experience to a working iOS app of their own. Teaching Swift and Python fundamentals to beginners forced a clarity in how I explain technical ideas that I've relied on ever since.",
        skills: ["Swift", "Python", "Mentorship", "Technical communication"],
      },
      {
        organization: "Discovery Partners Institute (University of Illinois System)",
        program: "Digital Scholars",
        title: "Summer Intern",
        location: "Chicago, IL",
        startDate: "2022-06",
        endDate: "2022-07",
        description:
          "First exposure to iOS development: Swift fundamentals and building user-facing applications end to end. This is where the mobile work started.",
        skills: ["Swift", "iOS development"],
      },
    ],
  },
];
