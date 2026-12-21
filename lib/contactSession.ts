import sessionsData from "../content/sessions.json";

type SessionRecord = {
  key: string;
  aliases?: string[];
};

const sessions = sessionsData.sessions as SessionRecord[];

export interface ContactIntro {
  heading: string;
  description: string;
}

const NO_SESSION: ContactIntro = {
  heading: "Book a free Executive AI Briefing",
  description:
    "Arrange a complimentary 90-minute conversation about your organisation's AI opportunities, priorities and next steps.",
};

const BY_CANONICAL_KEY: Record<string, ContactIntro> = {
  "executive-briefing": {
    heading: "Book a free Executive AI Briefing",
    description:
      "Arrange a complimentary 90-minute executive conversation about practical AI opportunities for your organisation.",
  },
  "ai-opportunity-workshop": {
    heading: "Enquire about the AI Opportunity Workshop",
    description:
      "Discuss a one-day AI Opportunity Workshop for up to 15 participants, at a fixed fee of KSh 75,000 per organisation.",
  },
  "implementation-sprint": {
    heading: "Enquire about the Two-Week AI Implementation Sprint",
    description:
      "Discuss a two-week engagement to configure or develop, test and hand over one working AI solution for an agreed organisational problem. Fees start at KSh 135,000 per organisation.",
  },
};

/** Heading and description for /contact, including legacy ?session= aliases. */
export function resolveContactIntro(sessionParam: string | null | undefined): ContactIntro {
  if (!sessionParam) return NO_SESSION;
  const match = sessions.find(
    (session) => session.key === sessionParam || (session.aliases ?? []).includes(sessionParam),
  );
  if (!match) return NO_SESSION;
  return BY_CANONICAL_KEY[match.key] ?? NO_SESSION;
}
