// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Slovak, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["otvorené", null, "Open"],
    ["dnes zatvorené", null, "Closed today"],
    ["východ", null, "Exit"],
    ["záchod", null, "Toilet"],
    ["lekáreň", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Zuzana introduces herself", kind: "An introduction", lines: [
    ["dobrý deň! volám sa Zuzana.", null, "Hello! My name is Zuzana."],
    ["bývam v Bratislave.", null, "I live in Bratislava."],
    ["mám tridsať rokov a som učiteľka.", null, "I'm thirty, and I'm a teacher."],
    ["som vydatá a mám dve deti.", null, "I'm married and I have two children."],
    ["mám rada hudbu.", null, "I like music."],
  ], questions: [
    ["How old is Zuzana?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["ahoj! prepáč, meškám.", null, "Hi! Sorry, I'm late."],
    ["veľmi prší.", null, "It's raining a lot."],
    ["som v autobuse.", null, "I'm on the bus."],
    ["o desať minút som v kaviarni.", null, "I'll be at the café in ten minutes."],
    ["som veľmi hladný! vidíme sa!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["choď na trh, prosím.", null, "Please go to the market."],
    ["potrebujeme chlieb, mlieko a vajcia.", null, "We need bread, milk and eggs."],
    ["a kilo paradajok.", null, "And a kilo of tomatoes."],
    ["nekupuj ryby: sú veľmi drahé.", null, "Don't buy fish: it's too expensive."],
    ["ďakujem! vidíme sa večer.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Košice", kind: "A message", lines: [
    ["ahoj! teraz som v Košiciach.", null, "Hi! I'm in Košice now."],
    ["som tu prvýkrát a je tu veľmi krásne.", null, "This is my first time here, and it's very beautiful."],
    ["včera som išla do múzea.", null, "Yesterday I went to the museum."],
    ["jedlo je výborné a je lacné.", null, "The food is very good, and it's cheap."],
    ["zajtra bude pršať, preto zostanem v hoteli.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["chýbaš mi!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["ahoj, zlatko! ako sa dnes máš?", null, "Hello, my dear! How are you today?"],
    ["mama hovorí, že máš horúčku.", null, "Your mum says you have a fever."],
    ["pi čaj a veľa spi.", null, "Drink tea and sleep a lot."],
    ["zajtra nechoď do práce.", null, "Don't go to work tomorrow."],
    ["modlím sa za teba.", null, "I'm praying for you."],
    ["skoro sa uzdrav! nech ťa Boh žehná!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["jedného dňa išla Jana na trh.", null, "One day Jana went to the market."],
    ["zrazu povedala: \"kde je moja peňaženka?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["veľmi sa bála.", null, "She was very worried."],
    ["jeden muž povedal: \"je to vaša peňaženka?\"", null, "A man said: “Is this your wallet?”"],
    ["\"áno! ďakujem!\" povedala Jana.", null, "“Yes! Thank you!” said Jana."],
    ["nakoniec bola šťastná. \"vďaka Bohu!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Jana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
