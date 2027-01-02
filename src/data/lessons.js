/**
 * Short lessons in the Learn2Trade sidebar, written for TradeStep. Each opens at /learning/<id>.
 * Sections open one at a time, like an accordion, and use the same blocks as the eBooks.
 * Worked examples use round, made-up numbers to show the arithmetic. They are not prices or forecasts.
 * Regulatory figures name their source in `sources`, checked in January 2027.
 */

export const sources = {
  esma: { label: 'ESMA: restrictions on CFDs for retail investors (2018)', url: 'https://www.esma.europa.eu/node/84933' },
  fca: { label: 'FCA: permanent restrictions on CFDs for retail consumers (2019)', url: 'https://www.fca.org.uk/news/press-releases/fca-confirms-permanent-restrictions-sale-cfds-and-cfd-options-retail-consumers' },
  bis: { label: 'BIS Triennial Survey: FX turnover in April 2025', url: 'https://www.bis.org/media-releases/20250930-global-fx-trading-hits-96-trillion-day-april-2025-and-otc-interest-rate-derivatives-surge-79' },
  gold: { label: 'World Gold Council: gold trading volumes', url: 'https://www.gold.org/goldhub/data/gold-trading-volumes' },
  candles: { label: 'StockCharts ChartSchool: introduction to candlesticks', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks' },
  candleDictionary: { label: 'StockCharts ChartSchool: candlestick pattern dictionary', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/candlestick-pattern-dictionary' },
  rsi: { label: 'StockCharts ChartSchool: Relative Strength Index (RSI)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/relative-strength-index-rsi' },
  macd: { label: 'StockCharts ChartSchool: MACD', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/macd-moving-average-convergence-divergence-oscillator' },
  ma: { label: 'StockCharts ChartSchool: moving averages', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/moving-averages-simple-and-exponential' },
  bollinger: { label: 'StockCharts ChartSchool: Bollinger Bands', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/bollinger-bands' },
  sr: { label: 'StockCharts ChartSchool: support and resistance', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance' },
  trend: { label: 'StockCharts ChartSchool: trend lines', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/trend-lines' },
  fib: { label: 'StockCharts ChartSchool: Fibonacci retracements', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/fibonacci-retracements' },
  esmaInvestors: { label: 'ESMA: investor corner', url: 'https://www.esma.europa.eu/investor-corner' },
};

export const lessons = [
  {
    id: 'risk-management',
    title: 'Risk management',
    subtitle: 'Decide what you could lose before you trade, and keep one bad trade from becoming a bad month.',
    quiz: [
      {
        q: 'An account falls by 20%. What gain does it need to get back to where it started?',
        options: ['+20%', '+25%', '+40%'],
        answer: 1,
        why: '$1,000 falls 20% to $800. To get from $800 back to $1,000 you need $200, which is 25% of $800.',
      },
      {
        q: 'You risk 1% of a $2,000 account with a 25-pip stop on EUR/USD (about $10 a pip per lot). What size fits?',
        options: ['0.08 lots', '0.8 lots', '0.02 lots'],
        answer: 0,
        why: '1% of $2,000 is $20. $20 ÷ (25 pips × $10) = 0.08 lots.',
      },
      {
        q: 'Which is true about a stop loss?',
        options: ['It always closes at exactly your price', 'It can close at a worse price when prices jump', 'It is only needed on big trades'],
        answer: 1,
        why: 'In fast markets, or when the market opens after a weekend, the price can jump past your stop. This is called slippage.',
      },
    ],
    sections: [
      {
        title: 'Why risk comes first',
        blocks: [
          { p: 'Every trade has two numbers: what it could make and what it could lose. Only one of them is in your control. You choose where you get out if you are wrong and how big the trade is. Managing risk means choosing those two things before you press buy or sell.' },
          { p: 'Losses are harder to recover from than they look, because each gain is worked out on a smaller account.' },
          { example: { title: 'The recovery you need after a loss', lines: ['Down 10%: you need +11% to get back', 'Down 20%: you need +25%', 'Down 50%: you need +100%', 'Down 75%: you need +300%'] } },
          { warn: 'Regulators in Europe found that 74% to 89% of retail CFD accounts lose money. Brokers must show their own figure on their website.' },
        ],
      },
      {
        title: 'Risk per trade: a small, fixed share',
        blocks: [
          { p: 'Many traders risk a small, fixed share of their account on each trade, often 1% or 2%. As the account grows or shrinks, the amount changes with it, so a losing run takes a smaller bite each time.' },
          { example: { title: 'Risking 1% of a $1,000 account', lines: ['Account balance: $1,000', 'Risk on this trade at 1%: $10', 'Stop loss: 20 pips from the entry', 'EUR/USD pays about $10 per pip for 1 lot', 'Size: $10 ÷ (20 pips × $10) = 0.05 lots'] } },
          { note: 'The position size calculator under Tools does this sum for you.' },
        ],
      },
      {
        title: 'Where to place the stop loss',
        blocks: [
          { p: 'Put the stop where the reason for your trade would be proven wrong, for example just beyond a recent low for a buy, or just beyond a recent high for a sell. Then size the trade to fit that stop. Do not move the stop closer just to trade a bigger size.' },
          { list: ['Leave room for normal movement and the spread, so small swings do not close the trade.', 'Avoid round numbers where many other stops may sit.', 'Never widen a stop once the trade is open to avoid taking the loss.'] },
          { p: 'A stop loss is not a guarantee. When prices jump, for example over a weekend or after big news, your trade can close at a worse price than the stop.' },
        ],
      },
      {
        title: 'Take profit and the risk-to-reward ratio',
        blocks: [
          { p: 'The risk-to-reward ratio compares the distance to your stop with the distance to your target. At 1:2 you aim to make twice what you risk. That means you can be right less than half the time and still come out ahead, as long as you follow the plan.' },
          { diagram: 'risk-reward', caption: 'A trade that risks 20 pips to aim for 40 pips has a risk-to-reward ratio of 1:2.' },
          { example: { title: 'Ten trades at 1:2, risking $10 each', lines: ['4 winners × $20 = +$80', '6 losers × $10 = −$60', 'Result: +$20, before costs'] } },
          { note: 'Costs such as the spread and swaps come off every trade, so count them in your plan.' },
        ],
      },
      {
        title: 'Working out lot size from your equity',
        blocks: [
          { p: 'Use your equity, which is your balance plus or minus open trades, rather than the balance you started the month with. The sum is always the same: money at risk divided by the stop distance times the value of one pip.' },
          { example: { title: 'Gold, risking 1% of $5,000', lines: ['Money at risk: $50', 'Stop loss: $5 away from the entry', 'One lot of gold is usually 100 ounces, so $1 of movement = $100 per lot', 'Size: $50 ÷ ($5 × $100) = 0.1 lots'] } },
          { p: 'Contract sizes differ between brokers and instruments. Check the contract specifications on your broker’s platform before you trade.' },
        ],
      },
      {
        title: 'Leverage and margin',
        blocks: [
          { p: 'Leverage lets you open a large position with a small deposit, called margin. It does not change how far the market moves, but every move counts for more in your account, both gains and losses. Use your position size, not the highest leverage on offer, to decide your risk.' },
          { p: 'In the EU and the UK, retail clients are limited to leverage between 30:1 for major currency pairs and 2:1 for cryptocurrencies. Brokers regulated elsewhere may offer much higher leverage, which also means much faster losses.' },
          { example: { title: 'Margin on 1 lot of EUR/USD at 1.10', lines: ['Position value: 100,000 × 1.10 = $110,000', 'At 30:1 the margin is about $3,667', 'At 500:1 the margin is about $220', 'Either way, a 1-pip move is worth about $10'] } },
        ],
      },
      {
        title: 'Losing streaks and drawdown',
        blocks: [
          { p: 'Even a careful plan has runs of losses. Drawdown is how far your account has fallen from its highest point. The size of each loss decides whether a streak is a setback or the end of the account.' },
          { example: { title: 'Ten losses in a row', lines: ['Risking 1% each time: the account falls about 10%', 'Risking 5% each time: the account falls about 40%', 'Risking 10% each time: the account falls about 65%'] } },
          { list: ['Set a daily or weekly loss limit and stop trading when you reach it.', 'After a run of losses, trade smaller or take a break. Do not trade bigger to win it back.', 'Write every trade down, so you can see whether losses come from the plan or from breaking it.'] },
          { warn: 'CFDs are complex and most retail accounts lose money trading them. Only trade with money you can afford to lose.' },
        ],
      },
    ],
    sources: ['esma', 'fca'],
  },
  {
    id: 'candlestick-patterns',
    title: 'Candlestick patterns',
    subtitle: 'How to read a candle, and the common shapes traders watch for.',
    quiz: [
      {
        q: 'A candle has a small body near the top and a long lower wick, after a fall. What is it called?',
        options: ['Shooting star', 'Hammer', 'Doji'],
        answer: 1,
        why: 'A hammer shows that sellers pushed the price down during the period, but buyers pushed it back up before the close.',
      },
      {
        q: 'When should you judge a candle pattern?',
        options: ['As soon as it starts to form', 'After the candle has closed', 'Only on one-minute charts'],
        answer: 1,
        why: 'Until the period ends, the candle can still change shape completely.',
      },
      {
        q: 'What does the body of a candle show?',
        options: ['The gap between the open and the close', 'The highest and lowest price', 'The volume traded'],
        answer: 0,
        why: 'The body runs from the open to the close. The wicks show the high and the low.',
      },
    ],
    sections: [
      {
        title: 'How to read a candle',
        blocks: [
          { p: 'A candlestick chart shows four prices for each period, such as one hour or one day: the open, the high, the low and the close. The thick part is the body, between the open and the close. The thin lines, called wicks or shadows, show how far the price reached above and below the body.' },
          { diagram: 'candle-anatomy', caption: 'A rising candle closes above its open. A falling candle closes below its open.' },
          { p: 'A long body shows that one side was in control for the whole period. Long wicks show that the price moved a long way and was then pushed back.' },
        ],
      },
      {
        title: 'Single-candle patterns',
        blocks: [
          { list: ['Doji: the open and close are almost the same. Buyers and sellers were balanced, which can come before a change of direction.', 'Hammer: a small body near the top and a long lower wick, after a fall. Sellers pushed the price down, but buyers pushed it back up.', 'Shooting star: a small body near the bottom and a long upper wick, after a rise. Buyers pushed up, but sellers pushed it back down.', 'Marubozu: a long body with little or no wick. One side was in control from open to close.'] },
        ],
      },
      {
        title: 'Two- and three-candle patterns',
        blocks: [
          { diagram: 'candle-patterns', caption: 'Six patterns traders often look for. Colours show rising and falling candles.' },
          { list: ['Bullish engulfing: a rising candle whose body covers the whole body of the falling candle before it.', 'Bearish engulfing: a falling candle whose body covers the whole body of the rising candle before it.', 'Morning star: a fall, a small candle, then a strong rise. It can mark the end of a fall.', 'Evening star: a rise, a small candle, then a strong fall. It can mark the end of a rise.', 'Inside bar: a candle that stays within the high and low of the one before. It shows a pause.'] },
        ],
      },
      {
        title: 'Using patterns with care',
        blocks: [
          { list: ['Context matters. A hammer at a level where the price has turned before means more than one in the middle of nowhere.', 'Wait for the candle to close. A pattern can disappear in the last minutes of the period.', 'Longer time frames, such as daily candles, tend to give fewer false signals than one-minute candles.', 'No pattern works every time. Always use a stop loss.'] },
          { warn: 'Patterns describe what the price has done. They do not tell you what it will do next.' },
        ],
      },
    ],
    sources: ['candles', 'candleDictionary'],
  },
  {
    id: 'divergences',
    title: 'Divergences',
    subtitle: 'When the price and a momentum indicator disagree: strong, medium, weak and hidden.',
    intro: 'A divergence happens when the price and a momentum indicator, such as the RSI or the MACD, tell different stories. Compare two lows for a bullish divergence, or two highs for a bearish one, on the same time frame. The dotted lines show which points to compare.',
    // Points are heights from 0 (bottom) to 1 (top). Points 1 and 3 are the two lows or highs being compared.
    cards: [
      { bias: 'bullish', strength: 'strong', title: 'Strong bullish divergence', rule: 'Price: lower low · Indicator: higher low', text: 'The price falls to a new low, but the indicator does not. Sellers are losing strength. This is the clearest warning that a fall may be ending.', price: [0.85, 0.35, 0.65, 0.1, 0.75], indicator: [0.75, 0.15, 0.55, 0.4, 0.65] },
      { bias: 'bullish', strength: 'medium', title: 'Medium bullish divergence', rule: 'Price: equal lows (double bottom) · Indicator: higher low', text: 'The price stops at the same low twice, while the indicator makes a higher low. Buyers step in with more force at the same price.', price: [0.85, 0.2, 0.65, 0.2, 0.75], indicator: [0.75, 0.15, 0.55, 0.4, 0.65] },
      { bias: 'bullish', strength: 'weak', title: 'Weak bullish divergence', rule: 'Price: lower low · Indicator: equal lows', text: 'The price makes a lower low, but momentum is no worse than last time. A mild sign that needs other confirmation.', price: [0.85, 0.35, 0.65, 0.1, 0.75], indicator: [0.75, 0.2, 0.55, 0.2, 0.65] },
      { bias: 'bullish', strength: 'hidden', title: 'Hidden bullish divergence', rule: 'Price: higher low · Indicator: lower low', text: 'In a rising market, a pullback stays above the last low while the indicator dips lower. Traders read it as a sign the rise may carry on.', price: [0.75, 0.1, 0.55, 0.35, 0.9], indicator: [0.75, 0.4, 0.65, 0.1, 0.6] },
      { bias: 'bearish', strength: 'strong', title: 'Strong bearish divergence', rule: 'Price: higher high · Indicator: lower high', text: 'The price climbs to a new high, but the indicator does not. Buyers are losing strength. This is the clearest warning that a rise may be ending.', price: [0.15, 0.65, 0.35, 0.9, 0.25], indicator: [0.25, 0.85, 0.45, 0.6, 0.35] },
      { bias: 'bearish', strength: 'medium', title: 'Medium bearish divergence', rule: 'Price: equal highs (double top) · Indicator: lower high', text: 'The price stalls at the same high twice, while the indicator makes a lower high. Sellers defend the same price with more force.', price: [0.15, 0.8, 0.35, 0.8, 0.25], indicator: [0.25, 0.85, 0.45, 0.6, 0.35] },
      { bias: 'bearish', strength: 'weak', title: 'Weak bearish divergence', rule: 'Price: higher high · Indicator: equal highs', text: 'The price makes a higher high, but momentum is no stronger than last time. A mild sign that needs other confirmation.', price: [0.15, 0.65, 0.35, 0.9, 0.25], indicator: [0.25, 0.8, 0.45, 0.8, 0.35] },
      { bias: 'bearish', strength: 'hidden', title: 'Hidden bearish divergence', rule: 'Price: lower high · Indicator: higher high', text: 'In a falling market, a bounce stays below the last high while the indicator pushes higher. Traders read it as a sign the fall may carry on.', price: [0.25, 0.9, 0.45, 0.65, 0.1], indicator: [0.25, 0.6, 0.35, 0.9, 0.4] },
    ],
    sections: [
      {
        title: 'Which indicator to use',
        blocks: [
          { p: 'The RSI and the MACD are the most common choices. The RSI moves between 0 and 100 and is often read with its default setting of 14 periods. The MACD compares two moving averages. Pick one and use it the same way every time, so you compare like with like.' },
        ],
      },
      {
        title: 'The limits of divergence',
        blocks: [
          { list: ['A divergence can last a long time while the price keeps going the same way.', 'It shows weakening momentum, not an exact turning point.', 'Many traders wait for the price itself to confirm a turn, for example by breaking a recent high or low.', 'Compare highs with highs and lows with lows, on the same time frame.'] },
          { warn: 'Indicators are calculated from past prices. They can help you understand a move, but they cannot predict one.' },
        ],
      },
    ],
    sources: ['rsi', 'macd'],
  },
];

export const findLesson = (id) => lessons.find((lesson) => lesson.id === id);

/** Plain-English meanings, in alphabetical order, with the usual Arabic and Urdu terms. */
export const glossary = [
  { term: 'Ask', ar: 'سعر الطلب', ur: 'آسک (خرید کی قیمت)', meaning: 'The price at which you can buy. It is slightly higher than the bid.' },
  { term: 'Balance', ar: 'الرصيد', ur: 'بیلنس', meaning: 'The money in your account, not counting trades that are still open.' },
  { term: 'Base currency', ar: 'العملة الأساسية', ur: 'بیس کرنسی', meaning: 'The first currency in a pair. In EUR/USD, the euro is the base currency.' },
  { term: 'Bear market', ar: 'سوق هابط', ur: 'مندی کی مارکیٹ', meaning: 'A market where prices have been falling for some time.' },
  { term: 'Bid', ar: 'سعر العرض', ur: 'بِڈ (فروخت کی قیمت)', meaning: 'The price at which you can sell. It is slightly lower than the ask.' },
  { term: 'Bollinger Bands', ar: 'نطاقات بولينجر', ur: 'بولنجر بینڈز', meaning: 'Lines above and below a moving average that widen when prices move a lot and narrow when they are calm.' },
  { term: 'Breakout', ar: 'الاختراق', ur: 'بریک آؤٹ', meaning: 'When the price moves clearly through a support or resistance level.' },
  { term: 'Bull market', ar: 'سوق صاعد', ur: 'تیزی کی مارکیٹ', meaning: 'A market where prices have been rising for some time.' },
  { term: 'Candlestick', ar: 'الشمعة اليابانية', ur: 'کینڈل اسٹک', meaning: 'A chart shape showing the open, high, low and close for one period.' },
  { term: 'Central bank', ar: 'البنك المركزي', ur: 'مرکزی بینک', meaning: 'The institution that sets interest rates for a currency, such as the US Federal Reserve or the European Central Bank.' },
  { term: 'CFD', ar: 'عقد الفروقات', ur: 'سی ایف ڈی', meaning: 'Contract for difference: an agreement to exchange the change in a price, without owning the asset.' },
  { term: 'Commission', ar: 'العمولة', ur: 'کمیشن', meaning: 'A fee some accounts charge for each trade, on top of the spread.' },
  { term: 'Correlation', ar: 'الارتباط', ur: 'باہمی تعلق (کوریلیشن)', meaning: 'How closely two markets tend to move together, or in opposite directions.' },
  { term: 'CPI', ar: 'مؤشر أسعار المستهلك', ur: 'سی پی آئی (مہنگائی کا اشاریہ)', meaning: 'Consumer Price Index: a monthly measure of inflation that can move currencies strongly.' },
  { term: 'Demo account', ar: 'حساب تجريبي', ur: 'ڈیمو اکاؤنٹ', meaning: 'A practice account with pretend money and real prices.' },
  { term: 'Divergence', ar: 'الانفراج (الدايفرجنس)', ur: 'ڈائیورجنس', meaning: 'When the price and a momentum indicator move in different directions.' },
  { term: 'Drawdown', ar: 'التراجع في الحساب', ur: 'ڈرا ڈاؤن', meaning: 'How far an account has fallen from its highest point, usually shown as a percentage.' },
  { term: 'Economic calendar', ar: 'المفكرة الاقتصادية', ur: 'اکنامک کیلنڈر', meaning: 'A list of upcoming reports and announcements that can move prices.' },
  { term: 'Equity', ar: 'حقوق الملكية (الرصيد العائم)', ur: 'ایکویٹی', meaning: 'Your balance plus or minus the profit or loss on your open trades.' },
  { term: 'Fibonacci retracement', ar: 'تصحيح فيبوناتشي', ur: 'فبوناچی ریٹریسمنٹ', meaning: 'Levels such as 38.2%, 50% and 61.8% of a move, where traders watch for a pullback to pause.' },
  { term: 'Free margin', ar: 'الهامش الحر', ur: 'فری مارجن', meaning: 'The part of your equity not being used as margin, available for new trades.' },
  { term: 'Fundamental analysis', ar: 'التحليل الأساسي', ur: 'بنیادی تجزیہ', meaning: 'Judging a market from the economy, interest rates and news, rather than from the chart.' },
  { term: 'Gap', ar: 'الفجوة السعرية', ur: 'گیپ', meaning: 'A jump between one price and the next with no trading in between, often over a weekend.' },
  { term: 'Hedging', ar: 'التحوط', ur: 'ہیجنگ', meaning: 'Opening a trade to offset the risk of another one.' },
  { term: 'Interest rate', ar: 'سعر الفائدة', ur: 'شرح سود', meaning: 'The cost of borrowing money. Changes to it are one of the biggest drivers of currencies.' },
  { term: 'Leverage', ar: 'الرافعة المالية', ur: 'لیوریج', meaning: 'Trading a position larger than your deposit. It makes gains and losses bigger.' },
  { term: 'Limit order', ar: 'أمر محدد', ur: 'لمٹ آرڈر', meaning: 'An order to buy or sell at a better price than the current one.' },
  { term: 'Liquidity', ar: 'السيولة', ur: 'لیکویڈیٹی', meaning: 'How easily a market can be bought or sold without moving the price much.' },
  { term: 'Long', ar: 'مركز شراء', ur: 'لانگ (خرید)', meaning: 'A buy position. It gains if the price rises.' },
  { term: 'Lot', ar: 'اللوت', ur: 'لاٹ', meaning: 'A standard trade size. One lot of a currency pair is usually 100,000 units of the base currency.' },
  { term: 'MACD', ar: 'مؤشر الماكد', ur: 'ایم اے سی ڈی', meaning: 'Moving Average Convergence Divergence: an indicator built from the gap between two moving averages.' },
  { term: 'Margin', ar: 'الهامش', ur: 'مارجن', meaning: 'The deposit your broker holds to keep a leveraged position open.' },
  { term: 'Margin call', ar: 'نداء الهامش', ur: 'مارجن کال', meaning: 'A warning that your equity is getting too low to support your open trades.' },
  { term: 'Margin level', ar: 'مستوى الهامش', ur: 'مارجن لیول', meaning: 'Equity divided by used margin, shown as a percentage.' },
  { term: 'Market order', ar: 'أمر السوق', ur: 'مارکیٹ آرڈر', meaning: 'An order to buy or sell straight away at the best price available.' },
  { term: 'Moving average', ar: 'المتوسط المتحرك', ur: 'موونگ ایوریج', meaning: 'The average price over a set number of periods, drawn as a line to smooth out the noise.' },
  { term: 'Negative balance protection', ar: 'الحماية من الرصيد السالب', ur: 'منفی بیلنس سے تحفظ', meaning: 'A rule at some brokers that stops your account going below zero.' },
  { term: 'Non-farm payrolls (NFP)', ar: 'الوظائف غير الزراعية', ur: 'نان فارم پے رولز', meaning: 'A monthly US jobs report, usually on the first Friday, that often moves the dollar and gold sharply.' },
  { term: 'Overbought', ar: 'تشبع شرائي', ur: 'اوور باٹ', meaning: 'When a price has risen fast, for example an RSI above 70. It does not mean the price must fall.' },
  { term: 'Oversold', ar: 'تشبع بيعي', ur: 'اوور سولڈ', meaning: 'When a price has fallen fast, for example an RSI below 30. It does not mean the price must rise.' },
  { term: 'Pip', ar: 'النقطة (البيب)', ur: 'پِپ', meaning: 'A small unit of price movement. For most currency pairs it is the fourth decimal place, 0.0001.' },
  { term: 'Pullback', ar: 'الارتداد', ur: 'پل بیک', meaning: 'A short move against the main trend before it carries on.' },
  { term: 'Quote currency', ar: 'عملة التسعير', ur: 'کوٹ کرنسی', meaning: 'The second currency in a pair. In EUR/USD, the US dollar is the quote currency.' },
  { term: 'Resistance', ar: 'المقاومة', ur: 'رزسٹنس', meaning: 'A price level where rises have stalled before.' },
  { term: 'RSI', ar: 'مؤشر القوة النسبية', ur: 'آر ایس آئی', meaning: 'Relative Strength Index: a momentum indicator from 0 to 100.' },
  { term: 'Short', ar: 'مركز بيع', ur: 'شارٹ (فروخت)', meaning: 'A sell position. It gains if the price falls.' },
  { term: 'Slippage', ar: 'الانزلاق السعري', ur: 'سلپیج', meaning: 'When an order fills at a different price from the one you asked for, usually in fast markets.' },
  { term: 'Spread', ar: 'السبريد (فارق السعر)', ur: 'اسپریڈ', meaning: 'The gap between the bid and the ask. It is one of the costs of trading.' },
  { term: 'Stop loss', ar: 'وقف الخسارة', ur: 'اسٹاپ لاس', meaning: 'An order that closes a trade at a chosen price to limit a loss.' },
  { term: 'Stop out', ar: 'الإغلاق القسري', ur: 'اسٹاپ آؤٹ', meaning: 'When the broker closes your trades automatically because your margin level fell too low.' },
  { term: 'Support', ar: 'الدعم', ur: 'سپورٹ', meaning: 'A price level where falls have stalled before.' },
  { term: 'Swap', ar: 'السواب (رسوم التبييت)', ur: 'سواپ', meaning: 'A small charge or credit for keeping a position open overnight.' },
  { term: 'Take profit', ar: 'جني الأرباح', ur: 'ٹیک پرافٹ', meaning: 'An order that closes a trade at a chosen price to lock in a gain.' },
  { term: 'Time frame', ar: 'الإطار الزمني', ur: 'ٹائم فریم', meaning: 'The period each candle or bar covers, such as 15 minutes, 1 hour or 1 day.' },
  { term: 'Trend', ar: 'الاتجاه', ur: 'رجحان (ٹرینڈ)', meaning: 'The general direction of the price: up, down or sideways.' },
  { term: 'Volatility', ar: 'التقلب', ur: 'اتار چڑھاؤ', meaning: 'How much and how quickly a price moves.' },
];
