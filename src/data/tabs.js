/**
 * The four areas shown in the landing page's showcase and on the dashboard.
 * Photos: `hero` (1920x1080) from Pexels (Pexels License: free for commercial use, no attribution needed); the
 * others from StockSnap (CC0). The `hero` photos have a light navy tint so they stay bright; the others are Navy and White duotones. All kept in public/tabs. Examples are illustrations, not real clients or results.
 */
export const tabs = [
  {
    id: 'about',
    label: 'About',
    to: '/about',
    hero: '/tabs/about-hd.webp',
    // Keeps the introducer in view when the photo is cropped tall (the landing card).
    heroFocus: '42% center',
    images: ['/tabs/about-hd.webp', '/tabs/about-1.webp', '/tabs/about-2.webp'],
    title: 'An introducer you can talk to',
    intro: 'TradeStep introduces clients to regulated FX and CFD brokers and runs a free academy, guided by 15+ years in the industry. We explain your options; the decision is always yours.',
    example: 'A first-time trader in Dubai wants a broker regulated in the UAE. We show them which regulator to look for, how to check a licence on the official register, and what to ask before opening an account.',
    points: ['Who we are and how we work', 'How we are paid, stated up front', 'What we do and what we never do'],
  },
  {
    id: 'partners',
    label: 'Partners/IB',
    to: '/partners',
    hero: '/tabs/partners-hd.webp',
    // Keeps the three people in view when the photo is cropped tall (the landing card).
    heroFocus: '38% center',
    images: ['/tabs/partners-hd.webp', '/tabs/partners-1.webp', '/tabs/partners-2.webp'],
    title: 'Brokers we work with, and partners who refer',
    intro: 'See the regulated brokers we introduce clients to, each with its regulator and licence number. If you have an audience, become an introducing broker (IB) with clear rules and real support.',
    example: 'A finance educator shares a referral link with their community. Before anyone signs up, the educator tells them the broker pays an introduction fee, and points them to the broker’s own risk warning.',
    points: ['Broker partners with licence links', 'How the IB programme works', 'Commission disclosed to every client'],
  },
  {
    id: 'learn',
    label: 'Learn2Trade',
    to: '/learning',
    hero: '/tabs/learn-hd.webp',
    // Keeps the trader's face in view when the photo is cropped tall (the landing card).
    heroFocus: '18% center',
    images: ['/tabs/learn-hd.webp', '/tabs/learn-1.webp', '/tabs/learn-2.webp'],
    title: 'Learn how trading works before you risk money',
    intro: 'Short videos, eBooks and step-by-step lessons on FX and CFDs: leverage, margin, trading costs and risk, explained in plain words.',
    example: 'With 1:30 leverage, a €30,000 position needs about €1,000 of margin. A 1% move against it costs about €300, which is 30% of that margin.',
    points: ['Videos in English, Urdu and Arabic', 'eBooks with worked diagrams', 'A learning pathway from the basics'],
  },
  {
    id: 'sell',
    label: 'How2Sell',
    to: '/how2sell',
    hero: '/tabs/sell-hd.webp',
    images: ['/tabs/sell-hd.webp', '/tabs/sell-1.webp', '/tabs/sell-2.webp'],
    title: 'Introduce clients the right way',
    intro: 'A practical course for IBs and introducers: knowing what you offer, finding the right people, the first conversation, handling objections and following up, all within the rules.',
    example: 'A prospect asks: “My friend made money fast. Can I?” A good answer: “Some people make money and many lose it. Most retail CFD accounts lose money. Let me show you how the risk works first.”',
    points: ['Seven short modules', 'Example wording for real conversations', 'Compliance do’s and don’ts'],
  },
];
