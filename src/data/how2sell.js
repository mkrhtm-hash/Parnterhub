/**
 * How2Sell: a short course for IBs and introducers. General training only, not legal advice.
 * Every example is an illustration. Nothing here promises income or results.
 */
export const modules = [
  {
    id: 'know-the-broker',
    title: 'Know what you introduce',
    minutes: 6,
    summary: 'Before you mention a broker to anyone, understand who it is, who regulates it and what a client actually signs up for.',
    points: [
      'Find the broker’s regulator and licence number, and check it on the regulator’s own register.',
      'Note which company the client will contract with. One brand can run several companies in different countries.',
      'Know the products, the account types, the costs and the client protections that apply.',
      'Read the broker’s risk warning and retail loss percentage, so you can point people to it.',
    ],
    exampleLabel: 'Example check',
    example: 'A broker’s website says “regulated”. You search the licence number on the regulator’s register and see that clients from your country are served by a different company, under another regulator. That is what you tell people, not the headline.',
  },
  {
    id: 'your-role',
    title: 'Your role and the rules',
    minutes: 7,
    summary: 'You introduce. You do not advise, manage money or make decisions for anyone. Know the rules where you and your clients live.',
    points: [
      'In many countries, promoting or introducing clients to CFD brokers needs authorisation or follows strict marketing rules. Check yours first.',
      'Tell every person, before they sign up, that the broker pays you for the introduction.',
      'Never handle client money, trading passwords or ID documents, and never trade on someone’s behalf.',
      'Follow your partner agreement with the broker. If something in it worries you, ask before you start.',
    ],
    exampleLabel: 'Example disclosure',
    example: '“I am an introducing broker for this broker. If you open an account through my link, the broker pays me a fee. Please read the broker’s own terms and risk warning before you decide.”',
  },
  {
    id: 'finding-people',
    title: 'Finding the right people',
    minutes: 6,
    summary: 'Good introductions start with people who want to learn, not with lists of strangers.',
    points: [
      'Share education first: what leverage is, what trading costs, how to check a broker.',
      'Only contact people who agreed to hear from you, and stop when they ask you to.',
      'Never buy contact lists or send messages to people you do not know.',
      'Trading is not for everyone. Be ready to tell someone it may not suit them.',
    ],
    exampleLabel: 'Example approach',
    example: 'You run a free 30-minute online session called “How leverage works” for your community, with time for questions. People who want to go further ask you afterwards.',
  },
  {
    id: 'first-conversation',
    title: 'The first conversation',
    minutes: 8,
    summary: 'Ask, listen and explain. The aim is understanding, not a quick sign-up.',
    points: [
      'Ask what they already know, what they want to trade and why.',
      'Ask where they live, because that decides which regulator and protections apply.',
      'Explain how the broker works and what it costs, then let them decide in their own time.',
      'Do not recommend trades, predict markets or suggest how much they could make.',
    ],
    exampleLabel: 'Example questions',
    example: '“Have you traded before? What made you interested? Do you know how leverage changes the size of a loss? Which country do you live in?”',
  },
  {
    id: 'explaining-risk',
    title: 'Explaining risk honestly',
    minutes: 7,
    summary: 'People should understand how they could lose money before they ever open an account.',
    points: [
      'Explain leverage with a simple worked example, including the loss side.',
      'Point to the broker’s retail loss percentage and risk warning.',
      'Explain margin calls and stop-outs in plain words.',
      'Never promise profits or say that trading has no risk.',
    ],
    exampleLabel: 'Example explanation',
    example: '“With 1:30 leverage, a €30,000 position needs about €1,000 of margin. If the price moves 1% against you, you lose about €300. That is 30% of your margin, from a 1% move.”',
  },
  {
    id: 'objections',
    title: 'Handling objections',
    minutes: 8,
    summary: 'Questions and doubts are a good sign. Answer them truthfully, even when the honest answer is “it may not be for you”.',
    points: [
      '“Is it safe?” Explain regulation, client money rules and that trading risk is still real.',
      '“Can I make money quickly?” Say clearly that many people lose money, and that fast gains usually mean high risk.',
      '“Why this broker?” Explain what you checked, and that you are paid by them.',
      '“I lost money before.” Listen first. Suggest learning before trading again, or not trading at all.',
    ],
    exampleLabel: 'Example answer',
    example: 'Prospect: “My friend made money fast. Can I?” You: “Some people make money and many lose it. Most retail CFD accounts lose money. Let me show you how the risk works first, then you decide.”',
  },
  {
    id: 'follow-up',
    title: 'Follow-up and records',
    minutes: 6,
    summary: 'Keep in touch in a helpful way, and keep simple records of what you said and agreed.',
    points: [
      'Note each conversation in a CRM or a simple sheet: the date, what you explained, and what they asked.',
      'Keep a record that you disclosed your fee and that they agreed to be contacted.',
      'Follow up with something useful, such as a lesson or a checklist, not pressure.',
      'Send complaints about the account to the broker’s own complaints process, and help the client find it.',
    ],
    exampleLabel: 'Example follow-up',
    example: '“Hi Sara, here is the short guide on trading costs we talked about. Take your time with it. If you have questions about the broker’s account terms, I am happy to go through them.”',
  },
];

export const doList = [
  'Check the licence on the regulator’s own register',
  'Disclose that the broker pays you',
  'Explain the risk before anything else',
  'Keep records of what you said',
];

export const dontList = [
  'Promise profits or say there is no risk',
  'Give trade ideas or investment advice',
  'Handle client money, passwords or documents',
  'Contact people who did not agree to it',
];
