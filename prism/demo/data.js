/* PRISM demo data. Every person, account and price here is made up. */
const PEOPLE = { sarah: 'Sarah Whitfield, CFA', mark: 'Mark Thompson', margaret: 'Margaret Harrington' };

const ASSETS = [
  { id: 'us', name: 'US shares', target: 38, w: 41.2, c: 'var(--us)' },
  { id: 'intl', name: 'International shares', target: 18, w: 15.8, c: '#2155c6' },
  { id: 'fi', name: 'Fixed income', target: 25, w: 23.4, c: '#0891b2' },
  { id: 'alt', name: 'Alternatives and property', target: 15, w: 15.9, c: '#b45309' },
  { id: 'cash', name: 'Cash', target: 4, w: 3.7, c: '#64748b' }
];

const ACCOUNTS = [
  ['4821', 'General Investment Account', 'Margaret Harrington', 9820000, 9.1],
  ['7703', 'Joint Investment Account', 'Margaret and Edward', 6740000, 8.8],
  ['3156', 'Family Trust', 'Harrington Family Trust', 8960000, 7.6],
  ['8892', 'Charitable Foundation', 'Harrington Foundation', 2820000, 6.2],
  ['2201', 'SIPP', 'Margaret Harrington', 1685000, 8.9],
  ['5544', 'SIPP', 'Edward Harrington', 1220000, 7.4]
];

/* name, ticker, type, quantity, price, today %, total return %, can go late */
const HOLDINGS = [
  ['Vanguard S&P 500 UCITS ETF', 'VUSA', 'Shares', 10500, 248.32, 0.31, 12.1],
  ['iShares Core UK Gilts UCITS ETF', 'IGLT', 'Fixed income', 17000, 98.76, -0.08, 2.4],
  ['Microsoft Corp', 'MSFT', 'Shares', 3400, 412.88, 0.87, 38.7],
  ['Apple Inc.', 'AAPL', 'Shares', 6250, 187.44, 1.24, 42.3],
  ['NVIDIA Corp', 'NVDA', 'Shares', 1750, 487.20, -1.42, 124.8],
  ['iShares £ Index-Linked Gilts UCITS ETF', 'INXG', 'Fixed income', 6000, 108.44, 0.02, 1.8],
  ['Vanguard FTSE Developed Europe UCITS ETF', 'VEUR', 'Shares', 9750, 62.14, -0.34, 4.2, true],
  ['Berkshire Hathaway B', 'BRK.B', 'Shares', 1400, 428.60, 0.44, 18.2],
  ['JPM Global Equity Premium Income UCITS ETF', 'JEGP', 'Shares', 9000, 56.42, 0.15, 8.9, true],
  ['Alphabet Inc Class A', 'GOOGL', 'Shares', 2100, 178.92, 2.18, 28.4]
];

const GOALS = [
  ['Retirement income', '£600,000 a year', 92, 'On track'],
  ['Passing on the estate', '£20,000,000', 78, 'On track'],
  ['Charitable legacy', '£5,000,000', 56, 'In progress'],
  ['Property portfolio', '£2,500,000', 72, 'Behind']
];

/* name, household, value, this year %, benchmark %, risk, last review, next review, level, flag */
const NAMED = [
  ['Margaret and Edward Harrington', 'Harrington Family Trust', 31245000, 8.4, 7.9, 'Moderate', '15 Jun 2026', '27 Aug 2026', 'soon', 'US shares above target'],
  ['Dr. Priya Kapoor', 'Kapoor Family Office', 26780000, 6.1, 7.3, 'Conservative', '15 May 2025', '24 Aug 2026', 'now', 'Yearly review overdue'],
  ['Sir Geoffrey Ashworth III', 'Ashworth Dynasty Trust', 51870000, 5.9, 5.6, 'Conservative', '12 Feb 2026', '21 Aug 2026', 'now', 'Apple over its limit'],
  ['Catherine Moreau-Dubois', 'Moreau-Dubois Family', 9210000, 4.5, 4.4, 'Income', '3 Mar 2026', '25 Aug 2026', 'soon', 'Large withdrawal asked for'],
  ['Victoria Okonkwo', 'Okonkwo Foundation', 7835000, -1.2, 2.2, 'Conservative', '19 Jan 2026', '21 Aug 2026', 'soon', 'Behind its benchmark'],
  ['James Chen-Watanabe', 'Chen-Watanabe Holdings', 18920000, 11.2, 10.4, 'Growth', '8 Apr 2026', '4 Sep 2026', 'soon', 'Holding breaks ethical rules'],
  ['The Al-Rashidi Family', 'Al-Rashidi Multi-Gen Trust', 42310000, 7.3, 7.1, 'Balanced', '20 Mar 2026', '1 Sep 2026', 'soon', 'Investment policy expiring'],
  ['Robert and Susan Blackwell', 'Blackwell Charitable Trust', 14560000, 9.7, 8.8, 'Moderate', '2 May 2026', '11 Sep 2026', '', ''],
  ['Henrik and Lars Johansson', 'Johansson Estate', 15690000, 10.8, 10.1, 'Growth', '14 May 2026', '1 Oct 2026', '', ''],
  ['Thomas and Angela Rivera', 'Rivera Joint Account', 3420000, 12.6, 12.0, 'Aggressive', '6 Jun 2026', '15 Sep 2026', 'aware', 'Losses that could offset gains'],
  ['Patricia Wong-Nakamura', 'Wong-Nakamura Trust', 20140000, 8.1, 7.7, 'Moderate', '22 Apr 2026', '8 Sep 2026', '', ''],
  ['Michael and David Thornton-Clarke', 'Thornton-Clarke Trust', 12850000, 7.8, 7.6, 'Balanced', '1 Jul 2026', '18 Sep 2026', '', '']
];
const EXTRA = ['Amelia Hartwell', 'Oluwaseun Adeyemi', 'Fiona MacAllister', 'Rajan Mehta', 'Beatrice Lindqvist', 'Tomasz Zielinski', 'Hannah Goldberg', 'Yusuf Demir', 'Clara Whitmore', 'Daniel Osei', 'Ingrid Solberg', 'Marcus Pemberton', 'Leila Farahani', 'George Castellanos', 'Nadia Petrova', 'Owen Llewellyn', 'Sofia Marchetti', 'Vikram Iyer', 'Eleanor Ashby', 'Kwame Boateng', 'Julia Fontaine', 'Samuel Hargreaves', 'Mei Tanaka', 'Patrick Donnelly', 'Isabel Navarro', 'Theo Kallas', 'Ruth Abernathy', 'Imran Qureshi', 'Charlotte Penrose', 'Lukas Brandt', 'Grace Mbeki', 'Edmund Fairfax', 'Anya Kowalska', 'Joseph Bellamy', 'Rosalind Keane'];
const BOOK_TOTAL = 428600000;
const CLIENTS = (() => {
  const list = NAMED.map(n => ({ name: n[0], house: n[1], value: n[2], ytd: n[3], bench: n[4], risk: n[5], last: n[6], next: n[7], level: n[8], flag: n[9] }));
  const left = BOOK_TOTAL - list.reduce((s, c) => s + c.value, 0);
  const raw = EXTRA.map((_, i) => 3 + ((i * 37) % 19) / 3);
  const sum = raw.reduce((a, b) => a + b, 0);
  let used = 0;
  const risks = ['Moderate', 'Balanced', 'Growth', 'Conservative', 'Income'];
  EXTRA.forEach((n, i) => {
    let v = Math.round(left * raw[i] / sum / 10000) * 10000;
    if (i === EXTRA.length - 1) v = left - used;
    used += v;
    const b = 4.2 + ((i * 13) % 50) / 10, y = +(b + (((i * 7) % 17) - 7) / 10).toFixed(1);
    list.push({ name: n, house: n.split(' ').slice(-1)[0] + ' Household', value: v, ytd: y, bench: +b.toFixed(1), risk: risks[i % 5], last: `${1 + (i * 5) % 28} ${['Mar', 'Apr', 'May', 'Jun', 'Jul'][i % 5]} 2026`, next: `${1 + (i * 11) % 28} ${['Sep', 'Oct', 'Nov', 'Dec'][i % 4]} 2026`, level: '', flag: '' });
  });
  list.forEach((c, i) => { c.id = c.house.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-(family-trust|family-office|household)$/, ''); c.ref = 'CL-' + (1204 + i * 37); });
  return list;
})();

/* What Sarah's inbox starts with. Alerts and notifications live in one list. */
const INBOX = [
  { id: 'a1', level: 'now', client: 'ashworth-dynasty-trust', title: 'Apple is over its limit', text: 'Apple is now 6.2% of the trust, worth £3.22M. The agreed limit for one company is 5%.', when: 'Today, 9:14 AM', act: 'Plan a part sale, or ask Sir Geoffrey to change the limit.' },
  { id: 'a2', level: 'now', client: 'kapoor', title: 'Yearly review is 3 months overdue', text: 'The last review was on 15 May 2025. It goes to the Chief Compliance Officer in 5 days.', when: '14 Aug', act: 'Book the review today.' },
  { id: 'a3', level: 'soon', client: 'harrington', title: 'US shares are above target', text: 'US shares are 41.2% of the portfolio against an agreed 38.0%. The limit is 2.5 points either way.', when: '18 Aug', act: 'An AI suggestion is ready for you to check.', go: 'review' },
  { id: 'a4', level: 'soon', client: 'moreau-dubois-family', title: 'Asked to withdraw £250K', text: 'That is about three times her usual quarterly amount of £80K.', when: 'Today, 8:40 AM', act: 'Call Catherine to confirm it was her and why.' },
  { id: 'a5', level: 'soon', client: 'okonkwo-foundation', title: 'Behind its benchmark for two quarters', text: 'Down 1.2% this year while its benchmark is up 2.2%.', when: '19 Aug', act: 'Check the asset mix before the review.' },
  { id: 'a6', level: 'soon', client: 'chen-watanabe-holdings', title: 'A new holding breaks the ethical rules', text: 'Northrop Grumman was bought in a model portfolio change. This client excludes weapons makers.', when: '20 Aug', act: 'Sell within 30 days if confirmed.' },
  { id: 'a7', level: 'soon', client: 'al-rashidi-multi-gen-trust', title: 'Investment policy needs renewing', text: 'It was last updated in October 2024 and should be refreshed every 24 months.', when: '17 Aug', act: 'Send the updated risk questionnaire.' },
  { id: 'a8', level: 'soon', client: 'harrington', title: 'Edward’s pension income is not set', text: 'Planned amount: £48,600 for the 2026/27 tax year, which ends on 5 April 2027.', when: '14 Aug', act: 'Confirm the amount with Edward.' },
  { id: 'a9', level: 'aware', client: 'rivera-joint-account', title: 'Losses that could offset gains', text: 'Three holdings show losses totalling £12,800.', when: '19 Aug', act: 'Raise it before the tax year ends.' },
  { id: 'a10', level: 'aware', client: 'kapoor', title: 'Two unread messages', text: 'Dr. Kapoor has waited 48 hours for a reply.', when: '19 Aug', act: 'Reply today.', go: 'messages' },
  { id: 'a11', level: 'aware', client: '', title: 'Quarterly reports are ready', text: 'Q2 2026 reports have been made for 12 client accounts.', when: '15 Jul', act: 'Check and send them.', go: 'documents' },
  { id: 'a12', level: 'aware', client: '', title: 'Dividends reinvested for 12 clients', text: 'Total reinvested: £31,240. Everything has settled.', when: '14 Aug', act: 'Nothing to do.', go: 'transactions' }
];

const TASKS = [
  { id: 't1', text: 'Review the rebalancing suggestion', client: 'harrington', due: '24 Aug', level: 'soon', owner: 'Sarah', go: 'review' },
  { id: 't2', text: 'Book the yearly review', client: 'kapoor', due: '14 Aug', level: 'now', owner: 'Sarah' },
  { id: 't3', text: 'Call to confirm the £250K withdrawal', client: 'moreau-dubois-family', due: '21 Aug', level: 'soon', owner: 'Sarah' },
  { id: 't4', text: 'Prepare the review pack', client: 'harrington', due: '25 Aug', level: 'aware', owner: 'Sarah' },
  { id: 't5', text: 'Collect identity documents', client: 'kapoor', due: '28 Aug', level: 'soon', owner: 'Daniel' },
  { id: 't6', text: 'Send the risk questionnaire', client: 'al-rashidi-multi-gen-trust', due: '28 Aug', level: 'soon', owner: 'Daniel' },
  { id: 't7', text: 'Write the quarterly report', client: 'moreau-dubois-family', due: '2 Sep', level: 'aware', owner: 'Sarah' }
];

const DOCS = [
  ['Investment Policy Statement', 'harrington', 'Agreement', '12 Oct 2025', '3.2 MB', 'Current'],
  ['Q2 2026 performance report', 'harrington', 'Report', '15 Jul 2026', '4.2 MB', 'Viewed'],
  ['Monthly statement, July 2026', 'harrington', 'Statement', '1 Aug 2026', '2.4 MB', 'New'],
  ['Estate plan summary', 'harrington', 'Agreement', '20 Mar 2026', '1.1 MB', 'Viewed'],
  ['Costs and charges, yearly', '', 'Regulatory', '20 Jul 2026', '890 KB', 'Needs action'],
  ['Investment Policy Statement, renewal', 'okonkwo-foundation', 'Agreement', '15 Jun 2026', '1.2 MB', 'Needs action'],
  ['Capital gains report, first half', 'chen-watanabe-holdings', 'Tax', '31 Jul 2026', '3.1 MB', 'New'],
  ['Q2 2026 performance report', 'al-rashidi-multi-gen-trust', 'Report', '15 Jul 2026', '4.2 MB', 'Viewed'],
  ['Monthly statement, July 2026', 'ashworth-dynasty-trust', 'Statement', '1 Aug 2026', '1.8 MB', 'New'],
  ['Charitable giving summary', 'kapoor', 'Report', '30 Jul 2026', '1.9 MB', 'Viewed'],
  ['Fee schedule change', 'johansson-estate', 'Agreement', '31 Dec 2025', '540 KB', 'Expired'],
  ['Yearly trust review', 'harrington', 'Agreement', '15 May 2026', '5.8 MB', 'Viewed']
];

const THREADS = [
  { id: 'chen', client: 'chen-watanabe-holdings', name: 'James Chen-Watanabe', subject: 'Fee schedule', when: '9:05 AM', unread: true, msgs: [['them', 'Thank you for the updated fee schedule. Does the new rate start this quarter or next?', 'Today, 9:05 AM']] },
  { id: 'kapoor', client: 'kapoor', name: 'Dr. Priya Kapoor', subject: 'Meeting next week', when: '19 Aug', unread: true, msgs: [['them', 'Could we meet next week? I would like to go through the Q3 plan.', '17 Aug, 4:20 PM'], ['them', 'Following up on this. Tuesday or Wednesday would suit me.', '19 Aug, 8:15 AM']] },
  { id: 'ashworth', client: 'ashworth-dynasty-trust', name: 'Sir Geoffrey Ashworth III', subject: 'Estate planning', when: '20 Aug', unread: false, msgs: [['them', 'My solicitor has reviewed the trust deed and has no changes.', '20 Aug, 11:02 AM'], ['me', 'Good news. I will add it to your file and send the signed copy.', '20 Aug, 11:40 AM']] },
  { id: 'okonkwo', client: 'okonkwo-foundation', name: 'Victoria Okonkwo', subject: 'Grant payments', when: '18 Aug', unread: false, msgs: [['them', 'Could we discuss the timing of the Q4 grants?', '18 Aug, 2:10 PM'], ['me', 'Yes. I have put it on the agenda for Friday.', '18 Aug, 3:00 PM']] }
];
const HARRINGTON_MSGS = [
  ['client', 'Hi Sarah, with the market changes this quarter, should we bring down our US shares? Could you also look at more fixed income?', '18 Aug, 2:14 PM'],
  ['adviser', 'Thank you, Margaret. I agree a change may be right for you. I will prepare a proposal with the costs and tax effect by the end of the week.', '18 Aug, 3:45 PM'],
  ['client', 'That sounds great. Please compare it with the targets we agreed.', '19 Aug, 9:30 AM']
];

const MARKETS = [
  ['FTSE 100', 8267.40, 0.72, 2], ['STOXX 600', 550.82, 0.28, 2], ['S&P 500', 6481.40, 0.41, 2, 'close'], ['Nasdaq', 21590.33, 0.96, 2, 'close'],
  ['UK 10-year gilt', 4.44, 0.68, 3, '%'], ['GBP/USD', 1.3437, 0.31, 4], ['GBP/EUR', 1.1477, 0.07, 4], ['Gold', 3422, 0.40, 1, '$'], ['Brent crude', 71.82, 0.80, 2, '$'], ['Copper', 4.52, -0.20, 3, '$']
].map(m => ({ name: m[0], base: m[1] / (1 + m[2] / 100), px: m[1], dp: m[3], kind: m[4] || '' }));
const SECTORS = [['Technology', 1.4], ['Financials', 0.6], ['Health care', 0.3], ['Industrials', 0.2], ['Consumer', -0.2], ['Energy', -0.5]];

const PERF = {
  'This year': { a: [0, 1.1, .6, 2.4, 3.6, 5.1, 6.9, 8.4], b: [0, .9, .7, 2.1, 3.3, 4.6, 6.4, 7.9], x: ['1 Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', '20 Aug'] },
  '1 year': { a: [0, 1.4, 2.1, 1.3, 3.6, 4.7, 4.2, 6.0, 7.2, 8.7, 10.6, 12.1], b: [0, 1.2, 1.9, 1.4, 3.2, 4.1, 3.9, 5.4, 6.6, 7.9, 9.7, 11.2], x: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', '20 Aug'] },
  '3 years': { a: [0, 2.6, 1.2, 5.9, 8.8, 7.4, 11.9, 14.6, 16.2, 20.4, 24.9, 30.2], b: [0, 2.3, 1.4, 5.1, 7.9, 6.9, 10.8, 13.2, 14.9, 18.6, 22.8, 27.6], x: ['Sep 23', 'Dec', 'Mar 24', 'Jun', 'Sep', 'Dec', 'Mar 25', 'Jun', 'Sep', 'Dec', 'Apr 26', '20 Aug'] }
};

/* 847 transactions: the first ones tell the story, the rest fill 30 days. */
const TX = (() => {
  const n = i => CLIENTS[i].name, rows = [
    ['21 Aug', 'Buy: iShares Core UK Gilts, 2,500 shares', n(10), 'Buy', -246900, 'Pending'], ['21 Aug', 'Quarterly adviser fee', n(5), 'Fee', -21285, 'Settled'],
    ['20 Aug', 'Sell: iShares Core MSCI Europe, 500 shares', n(4), 'Sell', 39200, 'Pending'], ['20 Aug', 'Dividend: Apple Inc.', n(2), 'Dividend', 1248, 'Settled'],
    ['19 Aug', 'Bank transfer in', n(7), 'Deposit', 50000, 'Settled'], ['18 Aug', 'Pension withdrawal', n(0), 'Withdrawal', -31200, 'Settled'],
    ['14 Aug', 'Dividends reinvested, 8 holdings', n(0), 'Dividend', 4280, 'Settled'], ['7 Aug', 'Quarterly adviser fee', n(0), 'Fee', -35150, 'Settled'],
    ['5 Aug', 'Buy: iShares Core UK Gilts, 2,500 shares', n(0), 'Buy', -246900, 'Settled'], ['4 Aug', 'Contribution received', n(0), 'Deposit', 85000, 'Settled']];
  const kinds = [['Dividend', 'Dividend received', 1], ['Buy', 'Buy: monthly investment', -1], ['Fee', 'Platform fee', -1], ['Deposit', 'Regular contribution', 1], ['Sell', 'Sell: part of a holding', 1], ['Withdrawal', 'Income payment', -1]];
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const out = rows.map(x => ({ d: x[0], t: x[1], c: x[2], k: x[3], v: x[4], s: x[5] }));
  for (let i = 0; out.length < 847; i++) {
    const day = 21 - Math.floor(i / 28), k = kinds[Math.floor(r() * 6)], d = day > 0 ? `${day} Aug` : `${31 + day} Jul`;
    const v = k[0] === 'Fee' ? 40 + r() * 900 : k[0] === 'Dividend' ? 60 + r() * 4000 : 500 + r() * 24000;
    out.push({ d, t: k[1], c: n(1 + Math.floor(r() * 46)), k: k[0], v: Math.round(v) * k[2], s: day >= 20 && /Buy|Sell/.test(k[0]) ? 'Pending' : 'Settled' });
  }
  const key = d => { const [a, m] = d.split(' '); return (m === 'Aug' ? 100 : 0) + +a; };
  return out.map((x, i) => ({ ...x, i })).sort((a, b) => key(b.d) - key(a.d) || a.i - b.i);
})();

const ANSWERS = [
  { q: 'What changed in my portfolio this month?', k: /chang|month|grow|why|up/i, a: 'Your portfolio grew by £842,000, or 2.8%, since 21 July. Almost all of it came from rising markets.', rows: [['Markets rising', 819070], ['Dividends reinvested', 4280], ['Your contribution on 4 Aug', 85000], ['Adviser fee on 7 Aug', -35150], ['Pension withdrawal on 18 Aug', -31200]], total: 842000, src: 'Transaction records and portfolio values, 21 July to 21 August' },
  { q: 'How is my money split?', k: /split|alloc|where|mix|share/i, a: 'Just over half your money is in shares. US shares have grown to 41.2%, a little above the 38% you agreed with Sarah.', split: true, src: 'Portfolio values, this morning' },
  { q: 'Am I on track to retire?', k: /retire|track|goal|pension/i, a: 'Yes. Your retirement goal of £600,000 a year is 92% funded. Your property goal is behind, at 72%.', goals: true, src: 'Goal plan, updated 15 June 2026. This is a projection, not a promise.' },
  { q: 'What do I pay in fees?', k: /fee|cost|pay|charge/i, a: 'You pay 0.45% a year for advice. At today’s value that is about £140,603 a year, taken every quarter.', src: 'Fee agreement, October 2025' }
];
