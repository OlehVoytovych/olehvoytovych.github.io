// Fact registry: every figure the page states, exactly as written, with its source on the current AI CV.
// scripts/check-page.mjs fails the build when a figure is not here, or a fact appears more or less than once.
// Text inside [data-nofacts] (chat replays, sample invoice, dates) is excluded: those numbers are part of an exchange or a sample.
export const FACTS = [
  { text: '15–30 minutes a day', source: 'CV p1, XLNT: time reporting before' },
  { text: '5–10 hours a month', source: 'CV p1, XLNT: saved per contractor' },
  { text: 'about 10×', source: 'CV p1, XLNT: invoicing' },
  { text: '15 tables', source: 'CV p2, TimeToTrack' },
  { text: '$6–8k a year', source: 'CV p1, XLNT: replaced SaaS' },
  { text: '650+', source: 'CV p2, TimeToTrack tests' },
  { text: '60 database migrations', source: 'CV p2, TimeToTrack' },
  { text: '12 tools', source: 'CV p2, TimeToTrack MCP connector' },
  { text: 'about 120', source: 'CV p3, market data shortlist' },
  { text: 'more than 20,000', source: 'CV p3, knowledge base postings' },
  { text: 'a team of 8 under 1000 UAH', source: 'CV p3, agent example request (quoted)' },
  { text: '70k → 7k', source: 'brief 9.0: agent tokens per call, shown so it is not confused with invoicing 10×' },
  { text: '157 requirements', source: 'CV p2, document verification POC' },
  { text: '47 candidate sites', source: 'CV p2, wind analysis' },
  { text: '472 MW / €480M', source: 'CV p2, wind analysis' },
];

// Tokens with digits that are names, not figures.
export const NOT_FIGURES = ['n8n', '2FA', '24/7'];
