/**
 * Every question students asked at the AI-fluency workshop, verbatim, mapped to where
 * it is answered on this site.
 *
 * `to` is a site-relative path WITHOUT the base prefix — run it through href().
 * `status: 'planned'` means the question is acknowledged but not yet answered. Showing
 * the unanswered ones is deliberate: a visibly incomplete list is more honest than a
 * curated one, and it tells students their question was not dropped.
 */

export type QuestionStatus = 'answered' | 'planned';

export interface Question {
  q: string;
  status: QuestionStatus;
  /** Where the answer lives. Omitted when status is 'planned'. */
  to?: string;
  /** Shown when planned, to say which tier it will land in and roughly when. */
  note?: string;
}

export interface QuestionTheme {
  theme: string;
  questions: Question[];
}

export const questionThemes: QuestionTheme[] = [
  {
    theme: 'Background & role',
    questions: [
      {
        q: 'How has your background and perspective on design evolved since starting your career, and how did that lead you into being a design technologist?',
        status: 'planned',
        note: 'Going on the About page — this one is mine to write, not something I can outline.',
      },
      {
        q: 'How are you applying AI in your workflow at Illumina — both for big research tasks and day-to-day work? Could you explain a real example?',
        status: 'planned',
        note: 'About page. Needs a real example I can share without disclosing internal work.',
      },
    ],
  },
  {
    theme: 'Learning AI & staying current',
    questions: [
      {
        q: 'For someone with little to no AI knowledge, where should they start — and what resources or places do you recommend for keeping up with AI/tech over time?',
        status: 'answered',
        to: '/ai/where-to-start-with-ai',
      },
      {
        q: 'Any tips for trying and learning a new tool or skill quickly?',
        status: 'answered',
        to: '/ai/where-to-start-with-ai',
      },
      {
        q: "Are there any AI tools you wouldn't recommend for a specific purpose?",
        status: 'planned',
        note: 'Time-sensitive tier. Naming tools I would avoid needs care and a review date.',
      },
      {
        q: 'How would you recommend starting to use AI to automate repetitive tasks and optimize workflow?',
        status: 'answered',
        to: '/ai/where-to-start-with-ai',
      },
    ],
  },
  {
    theme: "Skills AI can't replace",
    questions: [
      {
        q: "What skills should we be building that AI can't cover — is that mostly a matter of experience?",
        status: 'answered',
        to: '/durable/skills-ai-cant-replace',
      },
      {
        q: 'Anyone can prompt-engineer now — how do you keep a "human touch" when AI use is so widespread?',
        status: 'answered',
        to: '/durable/human-touch',
      },
      {
        q: 'How do we avoid becoming overly dependent on AI in the product development process, even with effective prompting?',
        status: 'answered',
        to: '/durable/human-touch',
      },
      {
        q: 'How much context should we be giving AI in design work — pain points, reasoning behind decisions — versus just layout/brand guidelines? Where is the line between the "human" side of design and what AI can handle?',
        status: 'answered',
        to: '/durable/context-in-design-work',
      },
    ],
  },
  {
    theme: 'Design & AI in broader fields',
    questions: [
      {
        q: 'How far does UX reach beyond tech companies — into fields like biotech, for example?',
        status: 'answered',
        to: '/durable/design-outside-tech',
      },
      {
        q: 'How can nonprofits use AI effectively when they have limited audience research or data?',
        status: 'answered',
        to: '/durable/design-outside-tech',
      },
      {
        q: 'How do you see AI changing the role of marketers over the next five years, and what should students start developing now?',
        status: 'planned',
        note: 'Time-sensitive tier.',
      },
      {
        q: "Besides AI, what's been the biggest change in the design industry this past year?",
        status: 'planned',
        note: 'Time-sensitive tier by definition — this answer expires annually.',
      },
    ],
  },
  {
    theme: 'Future predictions & impact',
    questions: [
      {
        q: 'Where do you see AI and design heading in 5, 10, 15 years — especially given rising token costs and AI usage trends?',
        status: 'planned',
        note: 'Time-sensitive tier. Predictions get a review date and an honest confidence level.',
      },
      {
        q: 'How do you feel about the environmental impact of AI?',
        status: 'planned',
        note: 'Time-sensitive tier — the underlying numbers move every year.',
      },
      {
        q: 'Could you expand on context models and where you see that heading?',
        status: 'planned',
        note: 'Time-sensitive tier.',
      },
    ],
  },
  {
    theme: 'Hiring & careers',
    questions: [
      {
        q: "What's most important to you in the hiring process — what traits are you looking for in an interview?",
        status: 'answered',
        to: '/durable/portfolio-and-hiring',
      },
      {
        q: "What's the best way to get past an AI resume screener, and how do we show real experience with AI on a resume or portfolio without seeming over-reliant on it?",
        status: 'answered',
        to: '/durable/portfolio-and-hiring',
      },
      {
        q: 'What are some ways to show both your skill with AI tools and your "humanity" in a portfolio?',
        status: 'answered',
        to: '/durable/portfolio-and-hiring',
      },
      {
        q: "Looking back, what's one piece of advice you'd give yourself for navigating school and job applications?",
        status: 'answered',
        to: '/durable/school-and-job-applications',
      },
    ],
  },
];

export const questionCounts = {
  get total() {
    return questionThemes.reduce((n, t) => n + t.questions.length, 0);
  },
  get answered() {
    return questionThemes.reduce(
      (n, t) => n + t.questions.filter((q) => q.status === 'answered').length,
      0
    );
  },
};
