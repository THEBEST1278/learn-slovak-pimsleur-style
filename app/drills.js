// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Slovak, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Volám sa Jana.", "My name is Jana."], ["Mám sa dobre, ďakujem.", "I'm fine, thank you."], ["Dobrý deň, ako sa máte?", "Hello, how are you?"], ["Dobrú noc, vidíme sa!", "Good night, see you!"]),
  S("getting-by", ["Prepáčte, nerozumiem.", "Excuse me, I don't understand."], ["Hovoríte trochu po anglicky?", "Do you speak a little English?"], ["Ešte raz a pomaly, prosím.", "Once more and slowly, please."], ["Viem, čo to znamená.", "I know what it means."]),
  S("numbers", ["Dvadsaťpäť.", "Twenty-five."], ["Tridsaťosem.", "Thirty-eight."], ["Mám päťdesiat rokov.", "I'm fifty years old."], ["Dvetisíc tristo.", "Two thousand three hundred."]),
  S("money", ["Koľko stojí káva?", "How much is the coffee?"], ["Je to veľmi drahé.", "It's very expensive."], ["Nemám kartu.", "I don't have a card."], ["Kde je tu bankomat?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Chcem čaj.", "I want tea."], ["Nemám čas na kávu.", "I don't have time for coffee."], ["Môžem dostať vodu?", "Can I have some water?"], ["Musíš ísť?", "Do you have to go?"]),
  S("question-words", ["Kto je tam?", "Who is there?"], ["Kedy ideš domov?", "When are you going home?"], ["Prečo nevieš?", "Why don't you know?"], ["Odkiaľ je Jana?", "Where is Jana from?"]),
  S("cafe", ["Dve kávy, prosím.", "Two coffees, please."], ["Čaj s mliekom a bez cukru.", "Tea with milk and without sugar."], ["Ešte jedno pivo.", "One more beer."], ["Stôl pre troch, prosím.", "A table for three, please."]),
  S("food", ["Nejem ryby.", "I don't eat fish."], ["Mám {rád|rada} polievku.", "I like soup."], ["Máte zeleninu?", "Do you have vegetables?"], ["Chlieb a syr, prosím.", "Bread and cheese, please."]),
  S("market", ["Koľko stojí tento?", "How much is this one?"], ["Máte menšiu veľkosť?", "Do you have a smaller size?"], ["Kilo cibule, prosím.", "A kilo of onions, please."], ["Obchod je zatvorený.", "The shop is closed."]),
  S("directions", ["Banka je vpravo.", "The bank is on the right."], ["Je hotel ďaleko?", "Is the hotel far?"], ["Choďte rovno a potom doprava.", "Go straight on and then right."], ["Kostol je oproti stanici.", "The church is opposite the station."]),
  S("transport", ["Kedy ide autobus do Bratislavy?", "When does the bus to Bratislava leave?"], ["Tri lístky, prosím.", "Three tickets, please."], ["Autobus mešká.", "The bus is late."], ["Kde je zastávka električky?", "Where is the tram stop?"]),
  S("airport", ["Kde je môj kufor?", "Where is my suitcase?"], ["Zostanem jeden týždeň.", "I'm staying one week."], ["Som tu s rodinou.", "I'm here with my family."], ["Potrebujem taxík do hotela.", "I need a taxi to the hotel."]),
  S("hotel", ["Izba na dve noci.", "A room for two nights."], ["Kde je môj kľúč?", "Where is my key?"], ["Nefunguje výťah.", "The lift isn't working."], ["O koľkej sú raňajky?", "What time is breakfast?"]),
  S("about-you", ["Bývam v Bratislave.", "I live in Bratislava."], ["Môj manžel je učiteľ.", "My husband is a teacher."], ["Učíš sa po slovensky?", "Are you learning Slovak?"], ["Moja sestra býva v Londýne.", "My sister lives in London."]),
  S("family", ["Môj brat má dve deti.", "My brother has two children."], ["To je môj dedko.", "This is my grandpa."], ["Máš sestru?", "Do you have a sister?"], ["Moja mama je z Košíc.", "My mum is from Košice."]),
  S("free-time", ["Vieš variť?", "Can you cook?"], ["Cez víkend hrám futbal.", "At the weekend I play football."], ["{Rád|Rada} plávam.", "I like swimming."], ["Poďme do kina!", "Let's go to the cinema!"]),
  S("days", ["Zajtra je sobota.", "Tomorrow is Saturday."], ["V pondelok pracujem.", "On Monday I work."], ["Včera bola nedeľa.", "Yesterday was Sunday."], ["Vidíme sa v piatok večer.", "See you on Friday evening."]),
  S("telling-time", ["Je päť hodín.", "It's five o'clock."], ["Film je o ôsmej.", "The film is at eight."], ["Prídem o dvadsať minút.", "I'll come in twenty minutes."], ["Je pol druhej.", "It's half past one."]),
  S("weather", ["Zajtra bude pekne.", "Tomorrow it will be nice."], ["Dnes nesneží.", "It isn't snowing today."], ["V zime je tu veľká zima.", "In winter it's very cold here."], ["Kde mám dáždnik?", "Where is my umbrella?"]),
  S("feelings", ["Prečo si {>smutný|smutná}?", "Why are you sad?"], ["Dnes som veľmi {unavený|unavená}.", "I'm very tired today."], ["Bojíš sa?", "Are you scared?"], ["Chýbate mi.", "I miss you."]),
  S("health", ["Bolí ťa hlava?", "Does your head hurt?"], ["Bolí ma ruka.", "My hand hurts."], ["Potrebujem liek.", "I need medicine."], ["Dnes mi je lepšie.", "I'm better today."]),
  S("phone", ["Zavolaj mi zajtra.", "Call me tomorrow."], ["Pošli mi správu.", "Send me a message."], ["Kde je môj telefón?", "Where is my phone?"], ["Anna nie je doma.", "Anna is not at home."]),
  S("city", ["Kde je tu nemocnica?", "Where is there a hospital here?"], ["Bratislava je krásne mesto.", "Bratislava is a beautiful city."], ["Jeden lístok do múzea, prosím.", "One ticket to the museum, please."], ["Most je blízko.", "The bridge is near."]),
  S("faith", ["Čítam Bibliu každý deň.", "I read the Bible every day."], ["Boh je láska.", "God is love."], ["Modlíme sa spolu.", "We pray together."], ["Veselé Vianoce celej rodine!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Myslím, že nie.", "I don't think so."], ["To je super nápad!", "That's a super idea!"], ["Možno máš pravdu.", "Maybe you're right."], ["Naozaj to nevieš?", "You really don't know?"]),
  S("home", ["Mama je v kuchyni.", "Mum is in the kitchen."], ["Chceš ešte čaj?", "Do you want more tea?"], ["Obed bol výborný.", "Lunch was delicious."], ["Kde je svetlo?", "Where is the light?"]),
  S("problems", ["Telefón nefunguje.", "The phone isn't working."], ["{Stratil|Stratila} som kľúč.", "I've lost my key."], ["Pomôžte mi, prosím.", "Help me, please."], ["Zavolajte políciu!", "Call the police!"]),
  S("opinions", ["To nie je veľmi dôležité.", "It isn't very important."], ["Slovenčina nie je ľahká.", "Slovak isn't easy."], ["Myslím, že je to pravda.", "I think it's true."], ["Čo si myslíš ty?", "What do you think?"]),
  S("work", ["Môj šéf je z Ameriky.", "My boss is from America."], ["Zajtra nepracujem.", "I'm not working tomorrow."], ["Stretnutie je o desiatej.", "The meeting is at ten."], ["Potrebujem nový počítač.", "I need a new computer."]),
  S("describing", ["Máš nové auto?", "Do you have a new car?"], ["Voda je studená.", "The water is cold."], ["Ten hrad je veľmi starý.", "That castle is very old."], ["Mám {rád|rada} modrú farbu.", "I like the colour blue."]),
  S("past", ["Včera pršalo.", "It rained yesterday."], ["Kde si {>bol|bola}?", "Where were you?"], ["{Videl|Videla} som hrad.", "I saw the castle."], ["Vlani som {pracoval|pracovala} v Bratislave.", "Last year I worked in Bratislava."]),
  S("future", ["Zajtra budem pracovať.", "I'll be working tomorrow."], ["Budúci rok pôjdem na Slovensko.", "Next year I'll go to Slovakia."], ["Prídeš v nedeľu?", "Will you come on Sunday?"], ["Budeme čakať tu.", "We'll wait here."]),
  S("doing-now", ["Pijem kávu.", "I'm drinking coffee."], ["Deti spia.", "The children are sleeping."], ["Čo čítaš?", "What are you reading?"], ["Teraz nemôžem hovoriť.", "I can't talk now."]),
  S("comparing", ["Táto káva je lepšia.", "This coffee is better."], ["Môj brat je vyšší ako otec.", "My brother is taller than dad."], ["Vlak je rýchlejší ako autobus.", "The train is faster than the bus."], ["Kde je najlepšie pivo?", "Where is the best beer?"]),
  S("connectors", ["Chcem prísť, ale nemám čas.", "I want to come, but I have no time."], ["Som {hladný|hladná} aj {smädný|smädná}.", "I'm both hungry and thirsty."], ["Ak máš čas, zavolaj mi.", "If you have time, call me."], ["Neprídem, lebo prší.", "I won't come, because it's raining."]),
  S("story", ["Jedného dňa pôjdem do Bratislavy.", "One day I'll go to Bratislava."], ["Nakoniec bolo pekne.", "In the end the weather was nice."], ["Potom sme išli domov.", "After that we went home."], ["To je dlhá rozprávka.", "That's a long fairy tale."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
