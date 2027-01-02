/**
 * Learn2Trade courses: short lessons in three levels, each read on one page and then checked with
 * three questions. Written for TradeStep in our own words. Worked examples use round, made-up numbers.
 * Regulatory and market figures name their source (see `sources` in lessons.js), checked January 2027.
 */

export const levels = [
  { id: 'beginner', title: 'Beginner', intro: 'How the market works, what a trade costs and how to choose a broker.' },
  { id: 'intermediate', title: 'Intermediate', intro: 'Reading charts, the main indicators and the news that moves prices.' },
  { id: 'advanced', title: 'Advanced', intro: 'Plans, psychology and measuring your own results.' },
];

const q = (question, options, answer, why) => ({ q: question, options, answer, why });

export const courses = [
  // Beginner
  {
    id: 'what-is-forex', level: 'beginner', title: 'What the currency market is',
    blocks: [
      { p: 'The foreign exchange market, often called forex or FX, is where currencies are swapped for one another. Banks, companies, governments and individual traders all take part. It has no single building or exchange: prices are agreed between banks and brokers around the world.' },
      { p: 'It is the largest financial market in the world. In April 2025 about $9.6 trillion changed hands on an average day, according to the Bank for International Settlements.' },
      { list: ['It runs 24 hours a day from Monday morning in Asia to Friday evening in New York.', 'The busiest hours are when London and New York are both open.', 'Most retail traders do not swap real currencies. They trade CFDs, which follow the price.'] },
      { warn: 'A big, busy market is not a safe one. Prices can still move fast, especially around news.' },
    ],
    quiz: [
      q('Where is the currency market based?', ['In one exchange in London', 'Nowhere single: it runs between banks and brokers worldwide', 'Only in New York'], 1, 'FX is traded over the counter, between banks and brokers, not on one exchange.'),
      q('When is the market usually busiest?', ['At the weekend', 'When London and New York are both open', 'At midnight in London'], 1, 'The overlap of the two biggest centres brings the most trading.'),
      q('What do most retail traders actually trade?', ['Bank notes', 'CFDs that follow the price', 'Gold bars'], 1, 'Retail brokers usually offer CFDs, which pay out the change in the price.'),
    ],
    sources: ['bis'],
  },
  {
    id: 'currency-pairs', level: 'beginner', title: 'Currency pairs and prices',
    blocks: [
      { p: 'Currencies are always quoted in pairs, such as EUR/USD. The first is the base currency and the second is the quote currency. A price of 1.1000 means one euro costs 1.10 US dollars.' },
      { p: 'If you buy EUR/USD you expect the euro to rise against the dollar. If you sell, you expect it to fall.' },
      { diagram: 'quote' },
      { list: ['Majors: pairs with the US dollar and another large currency, such as EUR/USD, GBP/USD and USD/JPY.', 'Minors or crosses: pairs without the dollar, such as EUR/GBP.', 'Exotics: a major currency against a smaller one, such as USD/TRY. Spreads are usually wider.'] },
      { note: 'You always see two prices: the bid, where you can sell, and the ask, where you can buy.' },
    ],
    quiz: [
      q('In GBP/USD, which is the base currency?', ['GBP', 'USD', 'Both equally'], 0, 'The base currency is always the first one.'),
      q('EUR/USD is 1.2000. What does that mean?', ['One dollar costs 1.20 euros', 'One euro costs 1.20 dollars', 'The pair rose 1.2%'], 1, 'The price tells you how much of the quote currency buys one unit of the base.'),
      q('Which is usually true of exotic pairs?', ['Tighter spreads', 'Wider spreads', 'No spread'], 1, 'Less trading means wider spreads and sharper moves.'),
    ],
  },
  {
    id: 'pips-and-lots', level: 'beginner', title: 'Pips, lots and pip value',
    blocks: [
      { p: 'A pip is the usual small step in a currency price. For most pairs it is the fourth decimal place, 0.0001. For pairs with the Japanese yen it is the second decimal place, 0.01.' },
      { diagram: 'pip-ladder' },
      { p: 'A lot is a trade size. One standard lot is 100,000 units of the base currency. A mini lot is 0.1 and a micro lot is 0.01.' },
      { example: { title: 'Pip value on EUR/USD', lines: ['1 lot: about $10 per pip', '0.1 lots: about $1 per pip', '0.01 lots: about $0.10 per pip'] } },
      { note: 'The pip value calculator under Tools works this out for other pairs and gold.' },
    ],
    quiz: [
      q('EUR/USD moves from 1.1000 to 1.1025. How many pips is that?', ['2.5 pips', '25 pips', '250 pips'], 1, '0.0025 is 25 steps of 0.0001.'),
      q('How many units of the base currency are in one standard lot?', ['1,000', '10,000', '100,000'], 2, 'A standard lot is 100,000 units.'),
      q('About how much is one pip worth on 0.1 lots of EUR/USD?', ['$0.10', '$1', '$10'], 1, 'One lot is about $10 a pip, so 0.1 lots is about $1.'),
    ],
  },
  {
    id: 'leverage-margin', level: 'beginner', title: 'Leverage and margin',
    blocks: [
      { p: 'Leverage lets you control a large position with a smaller deposit, called margin. With leverage of 30:1, a $30,000 position needs about $1,000 of margin.' },
      { diagram: 'leverage' },
      { p: 'Leverage does not change how far the price moves. It changes how much each move is worth compared with the money in your account. That works for you and against you.' },
      { p: 'In the EU and the UK, retail leverage is capped between 30:1 and 2:1 depending on the market. Brokers regulated elsewhere may offer much more.' },
      { diagram: 'margin-levels' },
      { warn: 'If your losses eat into your margin, the broker can close your trades automatically. This is called a stop out.' },
    ],
    quiz: [
      q('What does leverage change?', ['How far the price moves', 'How much each move is worth against your deposit', 'The spread'], 1, 'The market moves the same. Your exposure to it is bigger.'),
      q('With 30:1 leverage, about how much margin does a $60,000 position need?', ['$200', '$2,000', '$6,000'], 1, '$60,000 ÷ 30 = $2,000.'),
      q('What is a stop out?', ['An order you place to take profit', 'The broker closing trades when margin runs too low', 'A type of chart'], 1, 'It protects the broker and you from losing more than the account holds.'),
    ],
    sources: ['esma', 'fca'],
  },
  {
    id: 'trading-costs', level: 'beginner', title: 'What a trade costs',
    blocks: [
      { p: 'Every trade has costs, even when it wins. Knowing them helps you compare brokers and set realistic targets.' },
      { diagram: 'costs' },
      { list: ['Spread: the gap between the bid and the ask. You pay it each time you open a trade.', 'Commission: a fixed fee per lot on some accounts, usually with tighter spreads.', 'Swap: a small charge or credit for holding a trade overnight. It depends on interest rates.', 'Other fees: some brokers charge for inactivity, deposits or withdrawals.'] },
      { example: { title: 'The spread on one trade', lines: ['EUR/USD bid 1.10000, ask 1.10012', 'Spread: 1.2 pips', 'On 1 lot that costs about $12 the moment you open'] } },
    ],
    quiz: [
      q('When do you pay the spread?', ['Only if the trade loses', 'Every time you open a trade', 'Once a month'], 1, 'You buy at the ask and sell at the bid, so the gap is paid straight away.'),
      q('What decides the swap on an overnight trade?', ['The colour of the candle', 'Interest rates of the two currencies', 'Your account size'], 1, 'Swaps reflect the interest rate difference between the currencies.'),
      q('A 1.5-pip spread on 1 lot of EUR/USD costs about…', ['$1.50', '$15', '$150'], 1, '1.5 pips × $10 a pip = $15.'),
    ],
  },
  {
    id: 'order-types', level: 'beginner', title: 'Order types',
    blocks: [
      { p: 'An order tells your broker what to do and at what price. Using the right one keeps you in control when you are not watching the screen.' },
      { diagram: 'orders' },
      { list: ['Market order: buy or sell now at the best price available.', 'Limit order: buy below or sell above the current price, at a better level.', 'Stop order: buy above or sell below the current price, once the market moves that way.', 'Stop loss: closes a trade to limit a loss.', 'Take profit: closes a trade to lock in a gain.'] },
      { diagram: 'gap', caption: 'When the price gaps, a stop order can fill at a worse price than you set.' },
    ],
    quiz: [
      q('You want to buy only if the price drops to a lower level. Which order?', ['Buy limit', 'Buy stop', 'Market order'], 0, 'A buy limit waits below the current price.'),
      q('Which order fills straight away?', ['Limit order', 'Market order', 'Take profit'], 1, 'A market order trades at the current best price.'),
      q('Can a stop loss fill at a worse price than you set?', ['Never', 'Yes, when the price gaps', 'Only on gold'], 1, 'A gap skips over prices, so the order fills at the next available one.'),
    ],
  },
  {
    id: 'choosing-a-broker', level: 'beginner', title: 'Choosing and checking a broker',
    blocks: [
      { p: 'Your broker holds your money, so check who they are before you deposit. A good-looking website says nothing about safety.' },
      { steps: ['Find the company name and licence number in the website footer.', 'Look the number up on the regulator’s own website, not through a link the broker gives you.', 'Check that the company on the licence is the one that will hold your account.', 'Read what protection applies to you: client money rules, negative balance protection and any compensation scheme.'] },
      { diagram: 'brand-entities' },
      { warn: 'Clone firms copy the name and details of real, licensed companies. Always contact the firm using the details on the regulator’s register.' },
      { note: 'Our eBook “Check who you would deal with” goes through each step in detail.' },
    ],
    quiz: [
      q('Where should you check a broker’s licence?', ['On the broker’s own website only', 'On the regulator’s own register', 'In social media reviews'], 1, 'Only the regulator’s register is independent.'),
      q('What is a clone firm?', ['A broker with two offices', 'A scam copying a real firm’s details', 'A broker that uses the same platform'], 1, 'Clones pretend to be licensed firms.'),
      q('Why check which company holds your account?', ['Brands often have several companies with different licences', 'It changes the spread', 'It is not important'], 0, 'One brand can use companies in different countries with very different protection.'),
    ],
    sources: ['esmaInvestors'],
  },

  // Intermediate
  {
    id: 'reading-charts', level: 'intermediate', title: 'Charts and time frames',
    blocks: [
      { p: 'A chart shows how a price has moved over time. Line charts join the closing prices. Bar and candlestick charts also show the open, high and low of each period.' },
      { p: 'The time frame is how long each candle covers, from one minute to one month. Longer time frames show the bigger picture and have less noise. Shorter ones show detail but more false moves.' },
      { list: ['Start with a higher time frame, such as the daily chart, to see the main direction.', 'Then use a lower one, such as the 1-hour chart, to plan the entry.', 'Stick to the same few time frames so you compare like with like.'] },
      { note: 'The live charts page lets you switch time frames on any market.' },
    ],
    quiz: [
      q('What does the time frame of a chart mean?', ['How long each candle covers', 'How long you hold a trade', 'The hours the market is open'], 0, 'A 1-hour chart has one candle for each hour.'),
      q('Which time frame usually has the most noise?', ['Monthly', 'Daily', 'One minute'], 2, 'Very short periods are full of small random moves.'),
      q('What is a common way to use two time frames?', ['Higher for direction, lower for entry', 'Lower for direction, higher for entry', 'Never use two'], 0, 'The bigger picture first, then the detail.'),
    ],
  },
  {
    id: 'support-resistance', level: 'intermediate', title: 'Trends, support and resistance',
    blocks: [
      { p: 'An uptrend makes higher highs and higher lows. A downtrend makes lower highs and lower lows. When neither happens, the market is moving sideways in a range.' },
      { p: 'Support is a price area where falls have stopped before, because buyers stepped in. Resistance is an area where rises have stopped, because sellers stepped in. They are zones, not exact lines.' },
      { list: ['The more times a level has held, the more traders watch it.', 'When resistance breaks, it often becomes support, and the other way round.', 'Round numbers, such as 1.1000 or 2,000 on gold, often act as levels.'] },
      { warn: 'Levels break. Always decide where you are wrong before you trade a bounce.' },
    ],
    quiz: [
      q('What does an uptrend make?', ['Lower highs and lower lows', 'Higher highs and higher lows', 'Equal highs'], 1, 'Each swing goes higher than the last.'),
      q('What often happens after resistance breaks?', ['It disappears', 'It can act as support', 'The trend must reverse'], 1, 'Old resistance is often tested again from above.'),
      q('Why treat support as a zone, not a line?', ['Prices rarely turn at the exact same tick', 'Lines are hard to draw', 'Regulators require it'], 0, 'Markets overshoot slightly, so a zone is more realistic.'),
    ],
    sources: ['sr', 'trend'],
  },
  {
    id: 'moving-averages', level: 'intermediate', title: 'Moving averages',
    blocks: [
      { p: 'A moving average is the average closing price over a set number of periods, such as 20, 50 or 200. It smooths the price into one line so the direction is easier to see.' },
      { list: ['Simple moving average (SMA): every period counts the same.', 'Exponential moving average (EMA): recent prices count more, so it reacts faster.', 'Price above a rising average suggests an uptrend. Below a falling one suggests a downtrend.'] },
      { p: 'Some traders watch two averages. When the shorter one crosses above the longer one, it shows momentum turning up. Crosses come late, because averages are built from past prices.' },
    ],
    quiz: [
      q('Which reacts faster to new prices?', ['SMA', 'EMA', 'They are the same'], 1, 'The EMA gives more weight to recent closes.'),
      q('Price is above a rising 200-period average. What does that suggest?', ['A downtrend', 'An uptrend', 'Nothing at all'], 1, 'It is a common sign of a longer-term uptrend.'),
      q('Why do moving average crosses come late?', ['They use past prices', 'Brokers delay them', 'They only work weekly'], 0, 'An average needs several closes to change direction.'),
    ],
    sources: ['ma'],
  },
  {
    id: 'rsi', level: 'intermediate', title: 'RSI (Relative Strength Index)',
    blocks: [
      { p: 'The RSI measures how strong recent rises are compared with recent falls. It moves between 0 and 100 and is usually set to 14 periods.' },
      { list: ['Above 70 is often called overbought: the price has risen fast.', 'Below 30 is often called oversold: the price has fallen fast.', 'In a strong trend the RSI can stay overbought or oversold for a long time.', 'Divergence between the RSI and the price can warn that a move is tiring.'] },
      { warn: 'Overbought does not mean the price must fall. Selling just because the RSI is above 70 is a common beginner mistake in a strong uptrend.' },
    ],
    quiz: [
      q('What range does the RSI move in?', ['−100 to 100', '0 to 100', '0 to 1'], 1, 'It is scaled from 0 to 100.'),
      q('An RSI of 25 is usually called…', ['Overbought', 'Oversold', 'Neutral'], 1, 'Below 30 is the usual oversold area.'),
      q('In a strong uptrend, the RSI can…', ['Never go above 70', 'Stay above 70 for a long time', 'Only fall'], 1, 'Strong trends keep momentum high.'),
    ],
    sources: ['rsi'],
  },
  {
    id: 'macd', level: 'intermediate', title: 'MACD',
    blocks: [
      { p: 'The MACD shows the gap between two exponential moving averages, usually the 12-period and the 26-period. A third line, the 9-period average of the MACD, is called the signal line. The bars, called the histogram, show the distance between the two.' },
      { list: ['MACD above zero: the shorter average is above the longer one, so momentum is up.', 'MACD crossing above its signal line: momentum is turning up.', 'Shrinking histogram bars: the move is losing speed.'] },
      { note: 'The MACD is built from moving averages, so it follows the price rather than leading it.' },
    ],
    quiz: [
      q('What are the usual MACD settings?', ['5, 10, 20', '12, 26, 9', '14 only'], 1, '12 and 26 for the averages, 9 for the signal line.'),
      q('What does the MACD above zero tell you?', ['The shorter average is above the longer one', 'The price must rise', 'The spread is low'], 0, 'Positive values mean upward momentum.'),
      q('Shrinking histogram bars suggest…', ['The move is speeding up', 'The move is losing speed', 'A gap is coming'], 1, 'The lines are getting closer together.'),
    ],
    sources: ['macd'],
  },
  {
    id: 'bollinger-bands', level: 'intermediate', title: 'Bollinger Bands',
    blocks: [
      { p: 'Bollinger Bands are three lines: a 20-period moving average in the middle, and bands two standard deviations above and below it. The bands widen when prices move a lot and narrow when they are calm.' },
      { list: ['A squeeze, when the bands are very narrow, often comes before a bigger move. It does not show the direction.', 'In a range, prices often turn near the bands.', 'In a strong trend, prices can ride along one band for a long time.'] },
      { warn: 'Touching a band is not a signal on its own. Look at the trend and the levels first.' },
    ],
    quiz: [
      q('What is the middle band?', ['A 20-period moving average', 'Yesterday’s close', 'The spread'], 0, 'The outer bands are measured from it.'),
      q('What does a squeeze often come before?', ['A quiet week', 'A bigger move', 'A stop out'], 1, 'Calm periods tend to be followed by more movement.'),
      q('Does a squeeze show the direction of the next move?', ['Yes, always up', 'Yes, always down', 'No'], 2, 'It shows volatility, not direction.'),
    ],
    sources: ['bollinger'],
  },
  {
    id: 'fibonacci', level: 'intermediate', title: 'Fibonacci retracement',
    blocks: [
      { p: 'After a strong move, prices often pull back before carrying on. Fibonacci retracement levels mark common places for that pullback to pause: 23.6%, 38.2%, 50%, 61.8% and 78.6% of the move.' },
      { example: { title: 'Drawing the levels', lines: ['Gold rises from 2,000 to 2,100', '38.2% pullback: 2,100 − 38.2 = 2,061.8', '50% pullback: 2,050', '61.8% pullback: 2,038.2'] } },
      { p: 'The levels work best where they line up with something else, such as old support or a moving average. On their own they are just lines.' },
    ],
    quiz: [
      q('What do Fibonacci retracement levels mark?', ['Where a pullback may pause', 'Where the trend must end', 'The spread'], 0, 'They are common pause areas within a trend.'),
      q('A move runs from 100 to 200. Where is the 50% level?', ['50', '150', '175'], 1, 'Halfway back is 150.'),
      q('When are the levels most useful?', ['When they line up with other levels', 'On their own', 'Only at weekends'], 0, 'Several reasons at one price make it more watched.'),
    ],
    sources: ['fib'],
  },
  {
    id: 'economic-news', level: 'intermediate', title: 'Economic news and the calendar',
    blocks: [
      { p: 'Currencies react to news about the economy, especially anything that could change interest rates. The economic calendar lists these reports in advance, with the time, the forecast and the previous figure.' },
      { list: ['Interest rate decisions by central banks.', 'Inflation (CPI).', 'Jobs reports, such as US non-farm payrolls.', 'Growth (GDP) and business surveys (PMI).'] },
      { p: 'Prices move most when the result differs from the forecast. Around big releases, spreads can widen and stops can slip.' },
      { note: 'Check the economic calendar under Markets before every trade.' },
    ],
    quiz: [
      q('What usually moves a currency most on news day?', ['The result matching the forecast', 'The result differing from the forecast', 'The time of the release'], 1, 'Markets price in the forecast. Surprises move them.'),
      q('What often happens to spreads around big news?', ['They widen', 'They disappear', 'They stay fixed'], 0, 'Liquidity drops for a moment, so spreads widen.'),
      q('Which report is about inflation?', ['NFP', 'CPI', 'PMI'], 1, 'The Consumer Price Index measures inflation.'),
    ],
  },
  {
    id: 'trading-gold', level: 'intermediate', title: 'Trading gold',
    blocks: [
      { p: 'Gold is quoted in US dollars per troy ounce as XAU/USD. It is one of the most traded markets, with many billions of dollars changing hands each day, according to the World Gold Council.' },
      { list: ['A stronger US dollar and higher real interest rates often weigh on gold.', 'Worry about the economy or politics often supports it.', 'It can move several dollars in minutes around US data.'] },
      { example: { title: 'Pip and lot on gold', lines: ['One lot is usually 100 ounces', 'A $1 move is about $100 per lot', 'A $10 move is about $100 on 0.1 lots'] } },
      { warn: 'Gold moves further than most currency pairs. Size your trades for that, and check your broker’s contract size.' },
    ],
    quiz: [
      q('What is the usual size of one lot of gold?', ['1 ounce', '100 ounces', '1,000 ounces'], 1, 'Most brokers use 100 ounces per lot.'),
      q('What often weighs on gold?', ['A weaker dollar', 'A stronger dollar and higher real rates', 'Economic worry'], 1, 'Gold pays no interest, so higher real rates make it less attractive.'),
      q('Gold moves $5 on 0.1 lots. About how much is that?', ['$5', '$50', '$500'], 1, '$5 × 100 ounces × 0.1 = $50.'),
    ],
    sources: ['gold'],
  },
  {
    id: 'fundamental-analysis', level: 'intermediate', title: 'Fundamental analysis',
    blocks: [
      { p: 'Fundamental analysis judges a market by the economy behind it rather than the chart. For currencies, the most important question is usually where interest rates are heading.' },
      { list: ['Higher interest rates tend to attract money into a currency.', 'Strong growth and jobs can lead to higher rates.', 'High inflation can push a central bank to raise rates.', 'Political risk can push money out of a currency.'] },
      { p: 'Many traders combine both: fundamentals for the direction, the chart for the timing and the stop.' },
    ],
    quiz: [
      q('What matters most for a currency in fundamental analysis?', ['Its colour on the chart', 'Where interest rates are heading', 'The broker’s spread'], 1, 'Rates drive where money flows.'),
      q('High inflation can push a central bank to…', ['Raise rates', 'Close the market', 'Print candles'], 0, 'Raising rates is the usual tool against inflation.'),
      q('How do many traders combine the two styles?', ['Fundamentals for direction, chart for timing', 'Chart only', 'News only'], 0, 'Each answers a different question.'),
    ],
  },

  // Advanced
  {
    id: 'trading-plan', level: 'advanced', title: 'Your trading plan and psychology',
    blocks: [
      { p: 'A trading plan is a written set of rules you follow every time. It takes decisions out of the heat of the moment.' },
      { list: ['Which markets and time frames you trade.', 'What must happen before you enter.', 'Where the stop and target go.', 'How much you risk per trade and per day.', 'When you do not trade, for example around big news.'] },
      { p: 'The hardest part is following it. Fear makes traders close winners too early. Hope makes them hold losers too long. Frustration after a loss leads to bigger, rushed trades.' },
      { warn: 'If you find yourself trading to win back a loss, stop for the day.' },
    ],
    quiz: [
      q('Why write a trading plan?', ['To decide before emotions take over', 'Because brokers ask for it', 'To trade more often'], 0, 'Rules made in advance are calmer than choices made mid-trade.'),
      q('What is “revenge trading”?', ['Trading bigger to win back a loss', 'Trading a news release', 'Using a demo account'], 0, 'It usually makes a bad day worse.'),
      q('Fear often makes traders…', ['Hold losers too long', 'Close winners too early', 'Use wider stops'], 1, 'Fear of giving back a profit cuts winners short.'),
    ],
  },
  {
    id: 'journal-and-results', level: 'advanced', title: 'Measuring your results',
    blocks: [
      { p: 'A trading journal records every trade: the market, the reason, the entry, stop, target, result and how you felt. Over time it shows what really works for you.' },
      { p: 'Win rate alone is not enough. Expectancy combines how often you win with how much you win and lose.' },
      { example: { title: 'Expectancy', lines: ['Win rate 40%, average win $30', 'Loss rate 60%, average loss $15', '(0.4 × $30) − (0.6 × $15) = $12 − $9 = +$3 per trade, before costs'] } },
      { list: ['Review at least 20 to 30 trades before judging a method.', 'Compare trades that followed the plan with those that did not.', 'Count costs: spreads, commission and swaps.'] },
    ],
    quiz: [
      q('What does expectancy combine?', ['Win rate and the size of wins and losses', 'Leverage and margin', 'Spread and swap'], 0, 'It tells you the average result per trade.'),
      q('Win rate 50%, average win $20, average loss $20. Expectancy before costs?', ['+$10', '$0', '−$10'], 1, '(0.5 × 20) − (0.5 × 20) = 0. Costs would make it negative.'),
      q('Why review many trades before judging a method?', ['A few trades can be luck', 'Brokers require it', 'It lowers the spread'], 0, 'Small samples can be misleading.'),
    ],
  },
  {
    id: 'correlation-risk', level: 'advanced', title: 'Correlation and total risk',
    blocks: [
      { p: 'Some markets tend to move together. EUR/USD and GBP/USD often rise and fall at the same time. USD/CHF often moves the opposite way to EUR/USD.' },
      { p: 'If you buy EUR/USD and GBP/USD at 1% risk each, you may really have one 2% bet against the dollar. If the dollar jumps, both can hit their stops together.' },
      { list: ['Add up the risk on trades that share a currency.', 'Set a limit for total open risk, for example 3% to 5% of the account.', 'Correlations change over time, so check them again now and then.'] },
    ],
    quiz: [
      q('You buy EUR/USD and GBP/USD, 1% risk each. What is the hidden risk?', ['None', 'Both are bets against the dollar', 'They cancel out'], 1, 'A dollar move can hit both at once.'),
      q('USD/CHF often moves…', ['With EUR/USD', 'Opposite to EUR/USD', 'Only at weekends'], 1, 'The dollar is on the other side of the pair.'),
      q('Do correlations stay fixed?', ['Yes, always', 'No, they change over time', 'Only on gold'], 1, 'Relationships between markets shift.'),
    ],
  },
];

export const coursesByLevel = levels.map((level) => ({ ...level, lessons: courses.filter((c) => c.level === level.id) }));
export const findCourse = (id) => courses.find((c) => c.id === id);
