// Chat replays. Sources: assets-raw/chat-replays.md (Oleh's Telegram screenshots, 2026-11-25).
// Real exchanges, anonymised: no retailer, store brands or bot names; Ukrainian translated to English.
// Lists are shortened on the page; the omitted count is stated in the bubble.
import type { Msg } from '../components/Chat.astro';

const looking: Msg = { from: 'bot', kind: 'status', html: 'Looking… (about 2–3 min)' };

export const frontEnd: Msg[] = [
  { from: 'you', html: 'How many front-end postings were posted in November?', time: '14:04' },
  { ...looking, time: '14:04' },
  {
    from: 'bot', time: '14:05',
    html: `<p><b>83 postings</b> have front-end, frontend, front end, react, angular or vue in the title and were posted 1–30 November 2026. Only the 40 newest are shown below, posted 12–25 November. The other 43 aren't in the results.</p>
<ol>
<li><span class="ln">Hands-on Software Engineering Manager (C#/Vue)</span>, Miaplaza, $8500-12900</li>
<li><span class="ln">Staff React Native Engineer</span>, Patrianna Limited</li>
<li><span class="ln">Senior Full-Stack Developer (React/Node.js)</span>, Adaptiq, $6500-7500</li>
<li><span class="ln">Full-stack developer (Angular + NestJS)</span>, SemperTeam</li>
</ol>
<p class="more">… 36 more lines, each a link to the posting.</p>
<p>Salary is listed only where the posting gave one.</p>`,
  },
];

export const seniorQa: Msg[] = [
  { from: 'you', html: 'What do senior QA roles pay?', time: '14:06' },
  { ...looking, time: '14:06' },
  {
    from: 'bot', time: '14:07',
    html: `<p><b>16 postings</b> with "senior" or "lead" and a QA-type word (qa, aqa, tester, quality) in the title list a salary. All 16 are shown below. All figures are in USD. The results don't say whether the period is monthly, so I haven't assumed it. Postings without a salary are not counted.</p>
<p><b>Range:</b></p>
<ul>
<li>Lowest: <span class="ln">Senior Manual QA Engineer</span> at $700-1800.</li>
<li>Highest: <span class="ln">QA Automation and AI Lead</span> at $3650-5450. The next highest top ends are $4500.</li>
<li>Typical: most postings sit at roughly $2500-4500. Senior engineer roles are mostly about $2300-4000, and lead roles are higher.</li>
</ul>
<p class="more">… all 16 postings, each with its salary and a link.</p>
<p>Two of these are the same job posted on both sites. The salary figures therefore rest on 14 distinct roles.</p>`,
  },
];

export const voice: Msg[] = [
  { from: 'you', kind: 'voice', html: '🎤 Voice message · 0:06', time: '16:03' },
  { ...looking, time: '16:03' },
  {
    from: 'bot', time: '16:05',
    html: `<p>🎙 <i>how many .NET postings were posted in November.</i></p>
<p><b>39 postings</b> with .NET, dotnet or dot net in the title were posted 1-30 November. The list has 39 entries, so all of them are shown, newest first:</p>
<ol>
<li><span class="ln">Senior .NET Developer</span>, Adaptiq</li>
<li><span class="ln">.NET Technical Lead in Engineering Team</span>, ZONE3000</li>
<li><span class="ln">Solution Architect (.NET / Azure)</span>, N-iX</li>
<li><span class="ln">C# / .NET Software Engineer</span>, SkillSquare, $3000-4000</li>
</ol>
<p class="more">… 35 more lines, each a link to the posting.</p>
<p>Some postings appear on both DOU and Djinni, so the count includes these duplicates.</p>`,
  },
  { from: 'bot', kind: 'audio', html: '▶ <b>Voice summary</b> · spoken answer', time: '16:05' },
];

export const agent: Msg[] = [
  { from: 'you', time: '16:18', html: 'Offer some ingredients to make a cocktail evening with friends. We are 6 people, want to squeeze in 2000 UAH budget. Budget should include alcohol.' },
  {
    from: 'bot', time: '16:18',
    html: `<ol>
<li>Gin — 1 pc · 489.00 ₴ (discounted)</li>
<li>Gin, second bottle — 1 pc · 299.00 ₴ (discounted)</li>
<li>Vodka — 2 pcs · 129.80 ₴ (discounted)</li>
<li>Vermouth bianco — 1 pc · 239.00 ₴ (discounted)</li>
<li>Indian tonic, non-alcoholic — 2 pcs · 113.98 ₴</li>
<li>Cola — 2 pcs · 75.98 ₴</li>
<li>Lemons — 0.45 kg · 39.60 ₴</li>
<li>Limes — 0.2 kg · 71.80 ₴</li>
<li>Mint — 1 pc · 46.49 ₴</li>
<li>Ice cubes — 1 pc · 41.99 ₴</li>
<li>Orange juice — 1 pc · 99.00 ₴ (discounted)</li>
<li>Paprika crisps — 1 pc · 109.00 ₴ (discounted)</li>
</ol>
<p><b>Total: 1754.64 ₴ (of 2000 ₴ budget)</b><br /><i>store prices now</i></p>`,
    buttons: ['🛒 1', '🛒 2', '🛒 3', '🛒 4', '🛒 5', '🛒 6', '🛒 7', '🛒 8', '🛒 9', '🛒 10', '🛒 11', '🛒 12', '🛒 Add all'],
  },
  { from: 'you', time: '16:30', html: 'Which cocktails do you suggest with these ingredients?' },
  {
    from: 'bot', time: '16:30',
    html: 'Gin &amp; Tonic, a gin-tonic with mint and lime, a Negroni-style drink with vermouth bianco and gin, a Mojito-like drink with mint, lime and soda, a Bianco Spritz, and a Screwdriver with the vodka and orange juice. Everything is quick: ice, citrus, mint, a mix for each guest.',
  },
  { from: 'you', time: '16:32', html: 'Put together a set of ingredients for a Negroni in the same budget.' },
  {
    from: 'bot', time: '16:32',
    html: `<p>Campari isn't in stock in this store, so I suggest a Negroni style: gin, vermouth rosso and an orange instead of the bitter Campari. The taste will be softer and sweeter, but the idea and aroma are close. If you find Campari in another store, add it instead of the orange for the classic version.</p>
<ol>
<li>Gin — 1 pc · 579.00 ₴ (discounted)</li>
<li>Vermouth rosso — 1 pc · 239.00 ₴ (discounted)</li>
<li>Orange — 0.5 kg · 49.00 ₴</li>
</ol>
<p><b>Total: 867.00 ₴ (of 2000 ₴ budget)</b></p>`,
    buttons: ['🛒 1', '🛒 2', '🛒 3'],
  },
];

// C2 is shown as an illustration of the flow (decision 2026-11-23), not as a recorded exchange.
// Projects and hours are from the demo company in the screenshots.
export const logHours: Msg[] = [
  { from: 'you', html: 'Log my hours for yesterday.' },
  {
    from: 'bot',
    html: `<p>From your commits and Jira tickets yesterday:</p>
<ul>
<li>Partner API (INI-API) · Development · 5.5 h · rate-limit middleware, tests</li>
<li>Partner API (INI-API) · Code review · 1.0 h · two pull requests</li>
<li>Warehouse management system (INI-WMS) · Meetings · 1.5 h · sprint planning</li>
</ul>
<p>Logged 3 entries, 8.0 h, waiting for approval.</p>`,
  },
];
