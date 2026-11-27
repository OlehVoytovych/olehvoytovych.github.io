// Chat replays. Sources: assets-raw/chat-replays.md (Oleh's Telegram screenshots, 2026-11-25).
// Real exchanges, anonymised: no retailer, store brands or bot names; Ukrainian translated to English.
// Lists are shortened on the page; the omitted count is stated in the bubble.
import type { Msg } from '../components/Chat.astro';

const looking: Msg = { from: 'bot', kind: 'status', html: 'Looking…' };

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

// Source: 13036-13037 (2026-11-26). Brand and store names removed; the first answer's sentence
// "This is already a smaller version than for 12 people, so the budget has room to spare" is cut and
// marked "…" (context left over from an earlier run in the same chat).
export const agent: Msg[] = [
  { from: 'you', time: '16:24', html: 'Fika for the team of 8 tomorrow, under 1000 UAH. One colleague is gluten-free.' },
  {
    from: 'bot', time: '16:24',
    html: `<p>Gluten-free fika for 8: two kinds of cookies, crispbread with hummus, pineapple rings, and bananas with kiwi. There are enough portions for everyone, and the packs of cookies go round the whole team. …</p>
<ol>
<li>Gluten-free cookies, cranberry and lime — 2 pcs · 198.00&nbsp;₴</li>
<li>Chocolate chip cookies, gluten- and sugar-free — 2 pcs · 198.00&nbsp;₴</li>
<li>Crispbread with sea salt — 2 pcs · 99.98&nbsp;₴</li>
<li>Hummus, classic — 2 pcs · 167.98&nbsp;₴</li>
<li>Pineapple rings in light syrup — 2 pcs · 153.98&nbsp;₴ (discounted)</li>
<li>Bananas — 1.2 kg · 104.82&nbsp;₴</li>
</ol>
<p><b>Total: 922.76&nbsp;₴ (of 1000&nbsp;₴ budget)</b><br /><i>store prices now</i></p>
<p>Didn't fit the budget: kiwi basket</p>`,
    buttons: ['🛒 1', '🛒 2', '🛒 3', '🛒 4', '🛒 5', '🛒 6', '🛒 Add all'],
  },
  { from: 'you', time: '16:24', html: 'Make it 12 people, same budget.' },
  {
    from: 'bot', time: '16:25',
    html: `<p>Gluten-free fika for 12: the same cookies, crispbread with hummus, pineapple rings, bananas and kiwi. More cookies and hummus than for 8, so there is enough for everyone. The budget is the same, so we keep some room.</p>
<ol>
<li>Gluten-free cookies, cranberry and lime — 3 pcs · 297.00&nbsp;₴</li>
<li>Chocolate chip cookies, gluten- and sugar-free — 2 pcs · 198.00&nbsp;₴</li>
<li>Crispbread with sea salt — 2 pcs · 99.98&nbsp;₴</li>
<li>Hummus, classic — 3 pcs · 251.97&nbsp;₴</li>
<li>Bananas — 1.6 kg · 139.76&nbsp;₴</li>
</ol>
<p><b>Total: 986.71&nbsp;₴ (of 1000&nbsp;₴ budget)</b><br /><i>store prices now</i></p>
<p>Didn't fit the budget: pineapple rings in light syrup, kiwi basket</p>`,
    buttons: ['🛒 1', '🛒 2', '🛒 3', '🛒 4', '🛒 5', '🛒 Add all'],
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
