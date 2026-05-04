const words = [
  { cz: "kočka", en: "cat", de: "Katze", es: "gato", ru: "кошка" },
  { cz: "pes", en: "dog", de: "Hund", es: "perro", ru: "собака" },
  { cz: "dům", en: "house", de: "Haus", es: "casa", ru: "дом" },
  { cz: "voda", en: "water", de: "Wasser", es: "agua", ru: "вода" },
  { cz: "kniha", en: "book", de: "Buch", es: "libro", ru: "книга" },
  { cz: "jablko", en: "apple", de: "Apfel", es: "manzana", ru: "яблоко" },
  { cz: "slunce", en: "sun", de: "Sonne", es: "sol", ru: "солнце" },
  { cz: "škola", en: "school", de: "Schule", es: "escuela", ru: "школа" },
  { cz: "auto", en: "car", de: "Auto", es: "coche", ru: "машина" },
  { cz: "kamarád", en: "friend", de: "Freund", es: "amigo", ru: "друг" },
  { cz: "matka", en: "mother", de: "Mutter", es: "madre", ru: "мать" },
  { cz: "otec", en: "father", de: "Vater", es: "padre", ru: "отец" },
  { cz: "sestra", en: "sister", de: "Schwester", es: "hermana", ru: "сестра" },
  { cz: "bratr", en: "brother", de: "Bruder", es: "hermano", ru: "брат" },
  { cz: "dítě", en: "child", de: "Kind", es: "niño", ru: "ребёнок" },
  { cz: "rodina", en: "family", de: "Familie", es: "familia", ru: "семья" },
  { cz: "učitel", en: "teacher", de: "Lehrer", es: "profesor", ru: "учитель" },
  { cz: "student", en: "student", de: "Schüler", es: "estudiante", ru: "ученик" },
  { cz: "muž", en: "man", de: "Mann", es: "hombre", ru: "мужчина" },
  { cz: "žena", en: "woman", de: "Frau", es: "mujer", ru: "женщина" },
  { cz: "chlapec", en: "boy", de: "Junge", es: "chico", ru: "мальчик" },
  { cz: "dívka", en: "girl", de: "Mädchen", es: "chica", ru: "девочка" },
  { cz: "miminko", en: "baby", de: "Baby", es: "bebé", ru: "младенец" },
  { cz: "jméno", en: "name", de: "Name", es: "nombre", ru: "имя" },
  { cz: "den", en: "day", de: "Tag", es: "día", ru: "день" },
  { cz: "noc", en: "night", de: "Nacht", es: "noche", ru: "ночь" },
  { cz: "ráno", en: "morning", de: "Morgen", es: "mañana", ru: "утро" },
  { cz: "večer", en: "evening", de: "Abend", es: "tarde", ru: "вечер" },
  { cz: "dnes", en: "today", de: "heute", es: "hoy", ru: "сегодня" },
  { cz: "zítra", en: "tomorrow", de: "morgen", es: "mañana", ru: "завтра" },
  { cz: "včera", en: "yesterday", de: "gestern", es: "ayer", ru: "вчера" },
  { cz: "čas", en: "time", de: "Zeit", es: "tiempo", ru: "время" },
  { cz: "hodina", en: "hour", de: "Stunde", es: "hora", ru: "час" },
  { cz: "minuta", en: "minute", de: "Minute", es: "minuto", ru: "минута" },
  { cz: "rok", en: "year", de: "Jahr", es: "año", ru: "год" },
  { cz: "týden", en: "week", de: "Woche", es: "semana", ru: "неделя" },
  { cz: "měsíc", en: "month", de: "Monat", es: "mes", ru: "месяц" },
  { cz: "jídlo", en: "food", de: "Essen", es: "comida", ru: "еда" },
  { cz: "chléb", en: "bread", de: "Brot", es: "pan", ru: "хлеб" },
  { cz: "mléko", en: "milk", de: "Milch", es: "leche", ru: "молоко" },
  { cz: "sýr", en: "cheese", de: "Käse", es: "queso", ru: "сыр" },
  { cz: "vejce", en: "egg", de: "Ei", es: "huevo", ru: "яйцо" },
  { cz: "maso", en: "meat", de: "Fleisch", es: "carne", ru: "мясо" },
  { cz: "ryba", en: "fish", de: "Fisch", es: "pescado", ru: "рыба" },
  { cz: "rýže", en: "rice", de: "Reis", es: "arroz", ru: "рис" },
  { cz: "polévka", en: "soup", de: "Suppe", es: "sopa", ru: "суп" },
  { cz: "dort", en: "cake", de: "Kuchen", es: "pastel", ru: "торт" },
  { cz: "banán", en: "banana", de: "Banane", es: "plátano", ru: "банан" },
  { cz: "pomeranč", en: "orange", de: "Orange", es: "naranja", ru: "апельсин" },
  { cz: "citron", en: "lemon", de: "Zitrone", es: "limón", ru: "лимон" },
  { cz: "brambora", en: "potato", de: "Kartoffel", es: "patata", ru: "картофель" },
  { cz: "rajče", en: "tomato", de: "Tomate", es: "tomate", ru: "помидор" },
  { cz: "káva", en: "coffee", de: "Kaffee", es: "café", ru: "кофе" },
  { cz: "čaj", en: "tea", de: "Tee", es: "té", ru: "чай" },
  { cz: "džus", en: "juice", de: "Saft", es: "zumo", ru: "сок" },
  { cz: "hrnek", en: "cup", de: "Tasse", es: "taza", ru: "чашка" },
  { cz: "talíř", en: "plate", de: "Teller", es: "plato", ru: "тарелка" },
  { cz: "stůl", en: "table", de: "Tisch", es: "mesa", ru: "стол" },
  { cz: "židle", en: "chair", de: "Stuhl", es: "silla", ru: "стул" },
  { cz: "postel", en: "bed", de: "Bett", es: "cama", ru: "кровать" },
  { cz: "dveře", en: "door", de: "Tür", es: "puerta", ru: "дверь" },
  { cz: "okno", en: "window", de: "Fenster", es: "ventana", ru: "окно" },
  { cz: "pokoj", en: "room", de: "Zimmer", es: "habitación", ru: "комната" },
  { cz: "kuchyně", en: "kitchen", de: "Küche", es: "cocina", ru: "кухня" },
  { cz: "koupelna", en: "bathroom", de: "Bad", es: "baño", ru: "ванная" },
  { cz: "zahrada", en: "garden", de: "Garten", es: "jardín", ru: "сад" },
  { cz: "ulice", en: "street", de: "Straße", es: "calle", ru: "улица" },
  { cz: "město", en: "city", de: "Stadt", es: "ciudad", ru: "город" },
  { cz: "vesnice", en: "village", de: "Dorf", es: "pueblo", ru: "деревня" },
  { cz: "země", en: "country", de: "Land", es: "país", ru: "страна" },
  { cz: "obchod", en: "shop", de: "Geschäft", es: "tienda", ru: "магазин" },
  { cz: "trh", en: "market", de: "Markt", es: "mercado", ru: "рынок" },
  { cz: "park", en: "park", de: "Park", es: "parque", ru: "парк" },
  { cz: "stanice", en: "station", de: "Bahnhof", es: "estación", ru: "станция" },
  { cz: "autobus", en: "bus", de: "Bus", es: "autobús", ru: "автобус" },
  { cz: "vlak", en: "train", de: "Zug", es: "tren", ru: "поезд" },
  { cz: "letadlo", en: "plane", de: "Flugzeug", es: "avión", ru: "самолёт" },
  { cz: "kolo", en: "bike", de: "Fahrrad", es: "bicicleta", ru: "велосипед" },
  { cz: "silnice", en: "road", de: "Straße", es: "carretera", ru: "дорога" },
  { cz: "mapa", en: "map", de: "Karte", es: "mapa", ru: "карта" },
  { cz: "jízdenka", en: "ticket", de: "Fahrkarte", es: "billete", ru: "билет" },
  { cz: "taška", en: "bag", de: "Tasche", es: "bolsa", ru: "сумка" },
  { cz: "telefon", en: "phone", de: "Telefon", es: "teléfono", ru: "телефон" },
  { cz: "počítač", en: "computer", de: "Computer", es: "ordenador", ru: "компьютер" },
  { cz: "pero", en: "pen", de: "Stift", es: "bolígrafo", ru: "ручка" },
  { cz: "tužka", en: "pencil", de: "Bleistift", es: "lápiz", ru: "карандаш" },
  { cz: "papír", en: "paper", de: "Papier", es: "papel", ru: "бумага" },
  { cz: "lavice", en: "desk", de: "Schreibtisch", es: "pupitre", ru: "парта" },
  { cz: "lekce", en: "lesson", de: "Lektion", es: "lección", ru: "урок" },
  { cz: "otázka", en: "question", de: "Frage", es: "pregunta", ru: "вопрос" },
  { cz: "odpověď", en: "answer", de: "Antwort", es: "respuesta", ru: "ответ" },
  { cz: "slovo", en: "word", de: "Wort", es: "palabra", ru: "слово" },
  { cz: "věta", en: "sentence", de: "Satz", es: "frase", ru: "предложение" },
  { cz: "jazyk", en: "language", de: "Sprache", es: "idioma", ru: "язык" },
  { cz: "hudba", en: "music", de: "Musik", es: "música", ru: "музыка" },
  { cz: "píseň", en: "song", de: "Lied", es: "canción", ru: "песня" },
  { cz: "film", en: "film", de: "Film", es: "película", ru: "фильм" },
  { cz: "hra", en: "game", de: "Spiel", es: "juego", ru: "игра" },
  { cz: "míč", en: "ball", de: "Ball", es: "pelota", ru: "мяч" },
  { cz: "hračka", en: "toy", de: "Spielzeug", es: "juguete", ru: "игрушка" },
  { cz: "barva", en: "color", de: "Farbe", es: "color", ru: "цвет" },
  { cz: "červená", en: "red", de: "rot", es: "rojo", ru: "красный" },
  { cz: "modrá", en: "blue", de: "blau", es: "azul", ru: "синий" },
  { cz: "zelená", en: "green", de: "grün", es: "verde", ru: "зелёный" },
  { cz: "žlutá", en: "yellow", de: "gelb", es: "amarillo", ru: "жёлтый" },
  { cz: "černá", en: "black", de: "schwarz", es: "negro", ru: "чёрный" },
  { cz: "bílá", en: "white", de: "weiß", es: "blanco", ru: "белый" },
  { cz: "hnědá", en: "brown", de: "braun", es: "marrón", ru: "коричневый" },
  { cz: "růžová", en: "pink", de: "rosa", es: "rosa", ru: "розовый" },
  { cz: "malý", en: "small", de: "klein", es: "pequeño", ru: "маленький" },
  { cz: "velký", en: "big", de: "groß", es: "grande", ru: "большой" },
  { cz: "dlouhý", en: "long", de: "lang", es: "largo", ru: "длинный" },
  { cz: "krátký", en: "short", de: "kurz", es: "corto", ru: "короткий" },
  { cz: "nový", en: "new", de: "neu", es: "nuevo", ru: "новый" },
  { cz: "starý", en: "old", de: "alt", es: "viejo", ru: "старый" },
  { cz: "dobrý", en: "good", de: "gut", es: "bueno", ru: "хороший" },
  { cz: "špatný", en: "bad", de: "schlecht", es: "malo", ru: "плохой" },
  { cz: "šťastný", en: "happy", de: "glücklich", es: "feliz", ru: "счастливый" },
  { cz: "smutný", en: "sad", de: "traurig", es: "triste", ru: "грустный" },
  { cz: "horký", en: "hot", de: "heiß", es: "caliente", ru: "горячий" },
  { cz: "studený", en: "cold", de: "kalt", es: "frío", ru: "холодный" },
  { cz: "snadný", en: "easy", de: "leicht", es: "fácil", ru: "лёгкий" },
  { cz: "těžký", en: "hard", de: "schwer", es: "difícil", ru: "трудный" },
  { cz: "rychlý", en: "fast", de: "schnell", es: "rápido", ru: "быстрый" },
  { cz: "pomalý", en: "slow", de: "langsam", es: "lento", ru: "медленный" },
  { cz: "čistý", en: "clean", de: "sauber", es: "limpio", ru: "чистый" },
  { cz: "špinavý", en: "dirty", de: "schmutzig", es: "sucio", ru: "грязный" },
  { cz: "otevřený", en: "open", de: "offen", es: "abierto", ru: "открытый" },
  { cz: "zavřený", en: "closed", de: "geschlossen", es: "cerrado", ru: "закрытый" },
  { cz: "vlevo", en: "left", de: "links", es: "izquierda", ru: "слева" },
  { cz: "vpravo", en: "right", de: "rechts", es: "derecha", ru: "справа" },
  { cz: "nahoru", en: "up", de: "hoch", es: "arriba", ru: "вверх" },
  { cz: "dolů", en: "down", de: "runter", es: "abajo", ru: "вниз" },
  { cz: "tady", en: "here", de: "hier", es: "aquí", ru: "здесь" },
  { cz: "tam", en: "there", de: "dort", es: "allí", ru: "там" },
  { cz: "blízko", en: "near", de: "nah", es: "cerca", ru: "близко" },
  { cz: "daleko", en: "far", de: "weit", es: "lejos", ru: "далеко" },
  { cz: "jedna", en: "one", de: "eins", es: "uno", ru: "один" },
  { cz: "dvě", en: "two", de: "zwei", es: "dos", ru: "два" },
  { cz: "tři", en: "three", de: "drei", es: "tres", ru: "три" },
  { cz: "čtyři", en: "four", de: "vier", es: "cuatro", ru: "четыре" },
  { cz: "pět", en: "five", de: "fünf", es: "cinco", ru: "пять" },
  { cz: "šest", en: "six", de: "sechs", es: "seis", ru: "шесть" },
  { cz: "sedm", en: "seven", de: "sieben", es: "siete", ru: "семь" },
  { cz: "osm", en: "eight", de: "acht", es: "ocho", ru: "восемь" },
  { cz: "devět", en: "nine", de: "neun", es: "nueve", ru: "девять" },
  { cz: "deset", en: "ten", de: "zehn", es: "diez", ru: "десять" },
  { cz: "chodit", en: "walk", de: "gehen", es: "caminar", ru: "ходить" },
  { cz: "běžet", en: "run", de: "laufen", es: "correr", ru: "бежать" },
  { cz: "sedět", en: "sit", de: "sitzen", es: "sentarse", ru: "сидеть" },
  { cz: "stát", en: "stand", de: "stehen", es: "estar de pie", ru: "стоять" },
  { cz: "číst", en: "read", de: "lesen", es: "leer", ru: "читать" },
  { cz: "psát", en: "write", de: "schreiben", es: "escribir", ru: "писать" },
  { cz: "mluvit", en: "speak", de: "sprechen", es: "hablar", ru: "говорить" },
  { cz: "poslouchat", en: "listen", de: "hören", es: "escuchar", ru: "слушать" },
  { cz: "dívat se", en: "look", de: "schauen", es: "mirar", ru: "смотреть" },
  { cz: "vidět", en: "see", de: "sehen", es: "ver", ru: "видеть" },
  { cz: "jíst", en: "eat", de: "essen", es: "comer", ru: "есть" },
  { cz: "pít", en: "drink", de: "trinken", es: "beber", ru: "пить" },
  { cz: "spát", en: "sleep", de: "schlafen", es: "dormir", ru: "спать" },
  { cz: "hrát", en: "play", de: "spielen", es: "jugar", ru: "играть" },
  { cz: "pracovat", en: "work", de: "arbeiten", es: "trabajar", ru: "работать" },
  { cz: "učit se", en: "learn", de: "lernen", es: "aprender", ru: "учиться" },
  { cz: "učit", en: "teach", de: "unterrichten", es: "enseñar", ru: "учить" },
  { cz: "koupit", en: "buy", de: "kaufen", es: "comprar", ru: "купить" },
  { cz: "prodat", en: "sell", de: "verkaufen", es: "vender", ru: "продать" },
  { cz: "dát", en: "give", de: "geben", es: "dar", ru: "дать" },
  { cz: "vzít", en: "take", de: "nehmen", es: "tomar", ru: "взять" },
  { cz: "přijít", en: "come", de: "kommen", es: "venir", ru: "прийти" },
  { cz: "jít", en: "go", de: "gehen", es: "ir", ru: "идти" },
  { cz: "vyrobit", en: "make", de: "machen", es: "hacer", ru: "сделать" },
  { cz: "dělat", en: "do", de: "tun", es: "hacer", ru: "делать" },
  { cz: "mít", en: "have", de: "haben", es: "tener", ru: "иметь" },
  { cz: "chtít", en: "want", de: "wollen", es: "querer", ru: "хотеть" },
  { cz: "potřebovat", en: "need", de: "brauchen", es: "necesitar", ru: "нуждаться" },
  { cz: "mít rád", en: "like", de: "mögen", es: "gustar", ru: "нравиться" },
  { cz: "milovat", en: "love", de: "lieben", es: "amar", ru: "любить" },
  { cz: "vědět", en: "know", de: "wissen", es: "saber", ru: "знать" },
  { cz: "myslet", en: "think", de: "denken", es: "pensar", ru: "думать" },
  { cz: "pomoci", en: "help", de: "helfen", es: "ayudar", ru: "помочь" },
  { cz: "začít", en: "start", de: "anfangen", es: "empezar", ru: "начать" },
  { cz: "zastavit", en: "stop", de: "stoppen", es: "parar", ru: "остановить" },
  { cz: "najít", en: "find", de: "finden", es: "encontrar", ru: "найти" },
  { cz: "čekat", en: "wait", de: "warten", es: "esperar", ru: "ждать" },
  { cz: "žít", en: "live", de: "leben", es: "vivir", ru: "жить" },
  { cz: "volat", en: "call", de: "rufen", es: "llamar", ru: "звонить" },
  { cz: "zeptat se", en: "ask", de: "fragen", es: "preguntar", ru: "спросить" },
  { cz: "ukázat", en: "show", de: "zeigen", es: "mostrar", ru: "показать" },
  { cz: "počasí", en: "weather", de: "Wetter", es: "tiempo", ru: "погода" },
  { cz: "déšť", en: "rain", de: "Regen", es: "lluvia", ru: "дождь" },
  { cz: "sníh", en: "snow", de: "Schnee", es: "nieve", ru: "снег" },
  { cz: "vítr", en: "wind", de: "Wind", es: "viento", ru: "ветер" },
  { cz: "mrak", en: "cloud", de: "Wolke", es: "nube", ru: "облако" },
  { cz: "nebe", en: "sky", de: "Himmel", es: "cielo", ru: "небо" },
  { cz: "strom", en: "tree", de: "Baum", es: "árbol", ru: "дерево" },
  { cz: "květina", en: "flower", de: "Blume", es: "flor", ru: "цветок" },
  { cz: "tráva", en: "grass", de: "Gras", es: "hierba", ru: "трава" },
  { cz: "řeka", en: "river", de: "Fluss", es: "río", ru: "река" },
  { cz: "hora", en: "mountain", de: "Berg", es: "montaña", ru: "гора" },
  { cz: "moře", en: "sea", de: "Meer", es: "mar", ru: "море" }
];

function czechNumber(number) {
  const units = ["", "jedna", "dvě", "tři", "čtyři", "pět", "šest", "sedm", "osm", "devět"];
  const teens = {
    10: "deset", 11: "jedenáct", 12: "dvanáct", 13: "třináct", 14: "čtrnáct",
    15: "patnáct", 16: "šestnáct", 17: "sedmnáct", 18: "osmnáct", 19: "devatenáct"
  };
  const tens = ["", "", "dvacet", "třicet", "čtyřicet", "padesát", "šedesát", "sedmdesát", "osmdesát", "devadesát"];
  const hundreds = ["", "sto", "dvě stě", "tři sta", "čtyři sta", "pět set", "šest set", "sedm set", "osm set"];

  if (number < 10) return units[number];
  if (number < 20) return teens[number];
  if (number < 100) return [tens[Math.floor(number / 10)], units[number % 10]].filter(Boolean).join(" ");

  return [hundreds[Math.floor(number / 100)], czechNumber(number % 100)].filter(Boolean).join(" ");
}

function englishNumber(number) {
  const units = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const teens = {
    10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen",
    15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen"
  };
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

  if (number < 10) return units[number];
  if (number < 20) return teens[number];
  if (number < 100) return [tens[Math.floor(number / 10)], units[number % 10]].filter(Boolean).join(" ");

  return [units[Math.floor(number / 100)], "hundred", englishNumber(number % 100)].filter(Boolean).join(" ");
}

function germanNumber(number) {
  const units = ["", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
  const unitInCompound = ["", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
  const teens = {
    10: "zehn", 11: "elf", 12: "zwölf", 13: "dreizehn", 14: "vierzehn",
    15: "fünfzehn", 16: "sechzehn", 17: "siebzehn", 18: "achtzehn", 19: "neunzehn"
  };
  const tens = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

  if (number < 10) return units[number];
  if (number < 20) return teens[number];
  if (number < 100) {
    const unit = number % 10;
    return unit ? `${unitInCompound[unit]}und${tens[Math.floor(number / 10)]}` : tens[Math.floor(number / 10)];
  }

  const hundred = Math.floor(number / 100) === 1 ? "einhundert" : `${units[Math.floor(number / 100)]}hundert`;
  return `${hundred}${number % 100 ? germanNumber(number % 100) : ""}`;
}

function spanishNumber(number) {
  const units = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const teens = {
    10: "diez", 11: "once", 12: "doce", 13: "trece", 14: "catorce", 15: "quince",
    16: "dieciséis", 17: "diecisiete", 18: "dieciocho", 19: "diecinueve"
  };
  const twenties = {
    20: "veinte", 21: "veintiuno", 22: "veintidós", 23: "veintitrés", 24: "veinticuatro",
    25: "veinticinco", 26: "veintiséis", 27: "veintisiete", 28: "veintiocho", 29: "veintinueve"
  };
  const tens = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const hundreds = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos"];

  if (number < 10) return units[number];
  if (number < 20) return teens[number];
  if (number < 30) return twenties[number];
  if (number < 100) {
    const unit = number % 10;
    return unit ? `${tens[Math.floor(number / 10)]} y ${units[unit]}` : tens[Math.floor(number / 10)];
  }
  if (number === 100) return "cien";

  return [hundreds[Math.floor(number / 100)], spanishNumber(number % 100)].filter(Boolean).join(" ");
}

function russianNumber(number) {
  const units = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
  const teens = {
    10: "десять", 11: "одиннадцать", 12: "двенадцать", 13: "тринадцать", 14: "четырнадцать",
    15: "пятнадцать", 16: "шестнадцать", 17: "семнадцать", 18: "восемнадцать", 19: "девятнадцать"
  };
  const tens = ["", "", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"];
  const hundreds = ["", "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот"];

  if (number < 10) return units[number];
  if (number < 20) return teens[number];
  if (number < 100) return [tens[Math.floor(number / 10)], units[number % 10]].filter(Boolean).join(" ");

  return [hundreds[Math.floor(number / 100)], russianNumber(number % 100)].filter(Boolean).join(" ");
}

for (let number = 11; number <= 810; number += 1) {
  words.push({
    cz: czechNumber(number),
    en: englishNumber(number),
    de: germanNumber(number),
    es: spanishNumber(number),
    ru: russianNumber(number)
  });
}

const package11Words = [
  { cz: "ten, ta, to", en: "the", de: "der, die, das", es: "el, la, lo", ru: "этот, эта, это" },
  { cz: "být", en: "be", de: "sein", es: "ser", ru: "быть" },
  { cz: "a", en: "and", de: "und", es: "y", ru: "и" },
  { cz: "z, od", en: "of", de: "von", es: "de", ru: "из, от" },
  { cz: "nějaký", en: "a", de: "ein", es: "un", ru: "какой-то" },
  { cz: "k, do", en: "to", de: "zu", es: "a", ru: "к, в" },
  { cz: "v", en: "in", de: "in", es: "en", ru: "в" },
  { cz: "mít", en: "have", de: "haben", es: "tener", ru: "иметь" },
  { cz: "to", en: "it", de: "es", es: "ello", ru: "это" },
  { cz: "já", en: "I", de: "ich", es: "yo", ru: "я" },
  { cz: "že, to", en: "that", de: "dass, das", es: "que, eso", ru: "что, то" },
  { cz: "pro", en: "for", de: "für", es: "para", ru: "для" },
  { cz: "ty", en: "you", de: "du", es: "tú", ru: "ты" },
  { cz: "on", en: "he", de: "er", es: "él", ru: "он" },
  { cz: "s", en: "with", de: "mit", es: "con", ru: "с" },
  { cz: "na", en: "on", de: "auf", es: "sobre", ru: "на" },
  { cz: "dělat", en: "do", de: "tun", es: "hacer", ru: "делать" },
  { cz: "říct", en: "say", de: "sagen", es: "decir", ru: "сказать" },
  { cz: "toto", en: "this", de: "dies", es: "esto", ru: "это" },
  { cz: "oni", en: "they", de: "sie", es: "ellos", ru: "они" },
  { cz: "u", en: "at", de: "bei", es: "en", ru: "у" },
  { cz: "ale", en: "but", de: "aber", es: "pero", ru: "но" },
  { cz: "my", en: "we", de: "wir", es: "nosotros", ru: "мы" },
  { cz: "jeho", en: "his", de: "sein", es: "su", ru: "его" },
  { cz: "z", en: "from", de: "aus", es: "de", ru: "из" },
  { cz: "ne", en: "not", de: "nicht", es: "no", ru: "не" },
  { cz: "od, vedle", en: "by", de: "von, bei", es: "por, junto a", ru: "от, рядом" },
  { cz: "ona", en: "she", de: "sie", es: "ella", ru: "она" },
  { cz: "nebo", en: "or", de: "oder", es: "o", ru: "или" },
  { cz: "jako", en: "as", de: "als, wie", es: "como", ru: "как" },
  { cz: "co", en: "what", de: "was", es: "qué", ru: "что" },
  { cz: "jít", en: "go", de: "gehen", es: "ir", ru: "идти" },
  { cz: "jejich", en: "their", de: "ihr", es: "su", ru: "их" },
  { cz: "moci", en: "can", de: "können", es: "poder", ru: "мочь" },
  { cz: "kdo", en: "who", de: "wer", es: "quién", ru: "кто" },
  { cz: "dostat", en: "get", de: "bekommen", es: "obtener", ru: "получить" },
  { cz: "jestli", en: "if", de: "wenn, ob", es: "si", ru: "если" },
  { cz: "by", en: "would", de: "würde", es: "habría", ru: "бы" },
  { cz: "její", en: "her", de: "ihr", es: "su", ru: "её" },
  { cz: "vše", en: "all", de: "alles", es: "todo", ru: "всё" },
  { cz: "můj", en: "my", de: "mein", es: "mi", ru: "мой" },
  { cz: "dělat, tvořit", en: "make", de: "machen, schaffen", es: "hacer, crear", ru: "делать, создавать" },
  { cz: "o", en: "about", de: "über", es: "sobre", ru: "о" },
  { cz: "vědět", en: "know", de: "wissen", es: "saber", ru: "знать" },
  { cz: "bude", en: "will", de: "werden", es: "será", ru: "будет" },
  { cz: "nahoru", en: "up", de: "hoch", es: "arriba", ru: "вверх" },
  { cz: "jeden", en: "one", de: "eins", es: "uno", ru: "один" },
  { cz: "čas", en: "time", de: "Zeit", es: "tiempo", ru: "время" },
  { cz: "tam", en: "there", de: "dort", es: "allí", ru: "там" },
  { cz: "rok", en: "year", de: "Jahr", es: "año", ru: "год" },
  { cz: "tak", en: "so", de: "so", es: "así", ru: "так" },
  { cz: "myslet", en: "think", de: "denken", es: "pensar", ru: "думать" },
  { cz: "kdy", en: "when", de: "wann", es: "cuándo", ru: "когда" },
  { cz: "který", en: "which", de: "welcher", es: "cuál", ru: "который" },
  { cz: "je", en: "them", de: "sie", es: "ellos", ru: "их" },
  { cz: "nějaký", en: "some", de: "einige", es: "algunos", ru: "некоторые" },
  { cz: "mě", en: "me", de: "mich", es: "me", ru: "меня" },
  { cz: "lidé", en: "people", de: "Leute", es: "gente", ru: "люди" },
  { cz: "vzít", en: "take", de: "nehmen", es: "tomar", ru: "взять" },
  { cz: "ven", en: "out", de: "hinaus", es: "fuera", ru: "наружу" },
  { cz: "do", en: "into", de: "in", es: "dentro de", ru: "внутрь" },
  { cz: "jen", en: "just", de: "nur", es: "solo", ru: "только" },
  { cz: "vidět", en: "see", de: "sehen", es: "ver", ru: "видеть" },
  { cz: "jeho", en: "him", de: "ihn", es: "lo", ru: "его" },
  { cz: "tvůj", en: "your", de: "dein", es: "tu", ru: "твой" },
  { cz: "přijít", en: "come", de: "kommen", es: "venir", ru: "прийти" },
  { cz: "mohl", en: "could", de: "konnte", es: "podría", ru: "мог" },
  { cz: "teď", en: "now", de: "jetzt", es: "ahora", ru: "сейчас" },
  { cz: "než", en: "than", de: "als", es: "que", ru: "чем" },
  { cz: "mít rád", en: "like", de: "mögen", es: "gustar", ru: "нравиться" },
  { cz: "jiný", en: "other", de: "anderer", es: "otro", ru: "другой" },
  { cz: "jak", en: "how", de: "wie", es: "cómo", ru: "как" },
  { cz: "potom", en: "then", de: "dann", es: "entonces", ru: "потом" },
  { cz: "jeho (věci)", en: "its", de: "sein", es: "su", ru: "его" },
  { cz: "náš", en: "our", de: "unser", es: "nuestro", ru: "наш" },
  { cz: "dva", en: "two", de: "zwei", es: "dos", ru: "два" },
  { cz: "více", en: "more", de: "mehr", es: "más", ru: "больше" },
  { cz: "tyto", en: "these", de: "diese", es: "estos", ru: "эти" },
  { cz: "chtít", en: "want", de: "wollen", es: "querer", ru: "хотеть" },
  { cz: "způsob", en: "way", de: "Weg, Art", es: "manera", ru: "способ" },
  { cz: "dívat se", en: "look", de: "schauen", es: "mirar", ru: "смотреть" },
  { cz: "první", en: "first", de: "erste", es: "primero", ru: "первый" },
  { cz: "také", en: "also", de: "auch", es: "también", ru: "также" },
  { cz: "nový", en: "new", de: "neu", es: "nuevo", ru: "новый" },
  { cz: "protože", en: "because", de: "weil", es: "porque", ru: "потому что" },
  { cz: "den", en: "day", de: "Tag", es: "día", ru: "день" },
  { cz: "použít", en: "use", de: "benutzen", es: "usar", ru: "использовать" },
  { cz: "ne", en: "no", de: "nein", es: "no", ru: "нет" },
  { cz: "muž", en: "man", de: "Mann", es: "hombre", ru: "мужчина" },
  { cz: "najít", en: "find", de: "finden", es: "encontrar", ru: "найти" },
  { cz: "zde", en: "here", de: "hier", es: "aquí", ru: "здесь" },
  { cz: "věc", en: "thing", de: "Ding", es: "cosa", ru: "вещь" },
  { cz: "dát", en: "give", de: "geben", es: "dar", ru: "дать" },
  { cz: "mnoho", en: "many", de: "viele", es: "muchos", ru: "много" },
  { cz: "dobře", en: "well", de: "gut", es: "bien", ru: "хорошо" },
  { cz: "pouze", en: "only", de: "nur", es: "solamente", ru: "только" },
  { cz: "tamti", en: "those", de: "jene", es: "aquellos", ru: "те" },
  { cz: "říct", en: "tell", de: "erzählen", es: "decir", ru: "сказать" },
  { cz: "velmi", en: "very", de: "sehr", es: "muy", ru: "очень" },
  { cz: "dokonce", en: "even", de: "sogar", es: "incluso", ru: "даже" }
];

const package12Words = [
  { cz: "po", en: "after", de: "nach", es: "después", ru: "после" },
  { cz: "zpět", en: "back", de: "zurück", es: "atrás", ru: "назад" },
  { cz: "použít", en: "use", de: "benutzen", es: "usar", ru: "использовать" },
  { cz: "práce / pracovat", en: "work", de: "Arbeit / arbeiten", es: "trabajo / trabajar", ru: "работа / работать" },
  { cz: "život", en: "life", de: "Leben", es: "vida", ru: "жизнь" },
  { cz: "volat", en: "call", de: "anrufen", es: "llamar", ru: "звонить" },
  { cz: "zkusit", en: "try", de: "versuchen", es: "intentar", ru: "попробовать" },
  { cz: "zeptat se", en: "ask", de: "fragen", es: "preguntar", ru: "спросить" },
  { cz: "potřebovat", en: "need", de: "brauchen", es: "necesitar", ru: "нуждаться" },
  { cz: "cítit", en: "feel", de: "fühlen", es: "sentir", ru: "чувствовать" },
  { cz: "stát se", en: "become", de: "werden", es: "convertirse", ru: "становиться" },
  { cz: "odejít", en: "leave", de: "gehen", es: "irse", ru: "уйти" },
  { cz: "dát", en: "put", de: "legen", es: "poner", ru: "положить" },
  { cz: "znamenat", en: "mean", de: "bedeuten", es: "significar", ru: "значить" },
  { cz: "držet", en: "keep", de: "behalten", es: "mantener", ru: "держать" },
  { cz: "nechat", en: "let", de: "lassen", es: "dejar", ru: "позволить" },
  { cz: "začít", en: "begin", de: "beginnen", es: "empezar", ru: "начать" },
  { cz: "zdát se", en: "seem", de: "scheinen", es: "parecer", ru: "казаться" },
  { cz: "pomoci", en: "help", de: "helfen", es: "ayudar", ru: "помочь" },
  { cz: "mluvit", en: "talk", de: "reden", es: "hablar", ru: "говорить" },
  { cz: "otočit", en: "turn", de: "drehen", es: "girar", ru: "повернуть" },
  { cz: "začít", en: "start", de: "starten", es: "empezar", ru: "начать" },
  { cz: "ukázat", en: "show", de: "zeigen", es: "mostrar", ru: "показать" },
  { cz: "slyšet", en: "hear", de: "hören", es: "oír", ru: "слышать" },
  { cz: "hrát", en: "play", de: "spielen", es: "jugar", ru: "играть" },
  { cz: "běžet", en: "run", de: "laufen", es: "correr", ru: "бежать" },
  { cz: "pohybovat se", en: "move", de: "sich bewegen", es: "moverse", ru: "двигаться" },
  { cz: "žít", en: "live", de: "leben", es: "vivir", ru: "жить" },
  { cz: "věřit", en: "believe", de: "glauben", es: "creer", ru: "верить" },
  { cz: "držet", en: "hold", de: "halten", es: "sostener", ru: "держать" },
  { cz: "přinést", en: "bring", de: "bringen", es: "traer", ru: "принести" },
  { cz: "stát se", en: "happen", de: "geschehen", es: "ocurrir", ru: "случиться" },
  { cz: "psát", en: "write", de: "schreiben", es: "escribir", ru: "писать" },
  { cz: "poskytnout", en: "provide", de: "bereitstellen", es: "proporcionar", ru: "предоставить" },
  { cz: "sedět", en: "sit", de: "sitzen", es: "sentarse", ru: "сидеть" },
  { cz: "stát", en: "stand", de: "stehen", es: "estar de pie", ru: "стоять" },
  { cz: "ztratit", en: "lose", de: "verlieren", es: "perder", ru: "потерять" },
  { cz: "platit", en: "pay", de: "bezahlen", es: "pagar", ru: "платить" },
  { cz: "setkat se", en: "meet", de: "treffen", es: "encontrarse", ru: "встретиться" },
  { cz: "zahrnovat", en: "include", de: "einschließen", es: "incluir", ru: "включать" },
  { cz: "pokračovat", en: "continue", de: "fortsetzen", es: "continuar", ru: "продолжать" },
  { cz: "nastavit", en: "set", de: "einstellen", es: "establecer", ru: "установить" },
  { cz: "učit se", en: "learn", de: "lernen", es: "aprender", ru: "учиться" },
  { cz: "změnit", en: "change", de: "ändern", es: "cambiar", ru: "изменить" },
  { cz: "vést", en: "lead", de: "führen", es: "liderar", ru: "вести" },
  { cz: "rozumět", en: "understand", de: "verstehen", es: "entender", ru: "понимать" },
  { cz: "sledovat", en: "watch", de: "beobachten", es: "ver", ru: "смотреть" },
  { cz: "následovat", en: "follow", de: "folgen", es: "seguir", ru: "следовать" },
  { cz: "zastavit", en: "stop", de: "stoppen", es: "parar", ru: "остановить" },
  { cz: "vytvořit", en: "create", de: "erschaffen", es: "crear", ru: "создать" },
  { cz: "mluvit", en: "speak", de: "sprechen", es: "hablar", ru: "говорить" },
  { cz: "číst", en: "read", de: "lesen", es: "leer", ru: "читать" },
  { cz: "dovolit", en: "allow", de: "erlauben", es: "permitir", ru: "позволить" },
  { cz: "přidat", en: "add", de: "hinzufügen", es: "añadir", ru: "добавить" },
  { cz: "utratit", en: "spend", de: "ausgeben", es: "gastar", ru: "тратить" },
  { cz: "růst", en: "grow", de: "wachsen", es: "crecer", ru: "расти" },
  { cz: "otevřít", en: "open", de: "öffnen", es: "abrir", ru: "открыть" },
  { cz: "chodit", en: "walk", de: "gehen", es: "caminar", ru: "ходить" },
  { cz: "vyhrát", en: "win", de: "gewinnen", es: "ganar", ru: "выиграть" },
  { cz: "nabídnout", en: "offer", de: "anbieten", es: "ofrecer", ru: "предложить" },
  { cz: "pamatovat si", en: "remember", de: "sich erinnern", es: "recordar", ru: "помнить" },
  { cz: "milovat", en: "love", de: "lieben", es: "amar", ru: "любить" },
  { cz: "zvážit", en: "consider", de: "erwägen", es: "considerar", ru: "рассмотреть" },
  { cz: "objevit se", en: "appear", de: "erscheinen", es: "aparecer", ru: "появиться" },
  { cz: "koupit", en: "buy", de: "kaufen", es: "comprar", ru: "купить" },
  { cz: "čekat", en: "wait", de: "warten", es: "esperar", ru: "ждать" },
  { cz: "sloužit", en: "serve", de: "dienen", es: "servir", ru: "служить" },
  { cz: "zemřít", en: "die", de: "sterben", es: "morir", ru: "умереть" },
  { cz: "poslat", en: "send", de: "senden", es: "enviar", ru: "послать" },
  { cz: "očekávat", en: "expect", de: "erwarten", es: "esperar", ru: "ожидать" },
  { cz: "stavět", en: "build", de: "bauen", es: "construir", ru: "строить" },
  { cz: "zůstat", en: "stay", de: "bleiben", es: "quedarse", ru: "остаться" },
  { cz: "spadnout", en: "fall", de: "fallen", es: "caer", ru: "упасть" },
  { cz: "řezat", en: "cut", de: "schneiden", es: "cortar", ru: "резать" },
  { cz: "dosáhnout", en: "reach", de: "erreichen", es: "alcanzar", ru: "достичь" },
  { cz: "zabít", en: "kill", de: "töten", es: "matar", ru: "убить" },
  { cz: "zůstat", en: "remain", de: "bleiben", es: "permanecer", ru: "оставаться" },
  { cz: "navrhnout", en: "suggest", de: "vorschlagen", es: "sugerir", ru: "предложить" },
  { cz: "zvednout", en: "raise", de: "heben", es: "levantar", ru: "поднять" },
  { cz: "projít", en: "pass", de: "vorbeigehen", es: "pasar", ru: "пройти" },
  { cz: "prodat", en: "sell", de: "verkaufen", es: "vender", ru: "продать" },
  { cz: "vyžadovat", en: "require", de: "erfordern", es: "requerir", ru: "требовать" },
  { cz: "oznámit", en: "report", de: "berichten", es: "informar", ru: "сообщить" },
  { cz: "rozhodnout", en: "decide", de: "entscheiden", es: "decidir", ru: "решить" },
  { cz: "táhnout", en: "pull", de: "ziehen", es: "tirar", ru: "тянуть" },
  { cz: "vrátit se", en: "return", de: "zurückkehren", es: "volver", ru: "вернуться" },
  { cz: "vysvětlit", en: "explain", de: "erklären", es: "explicar", ru: "объяснить" },
  { cz: "doufat", en: "hope", de: "hoffen", es: "esperar", ru: "надеяться" },
  { cz: "rozvíjet", en: "develop", de: "entwickeln", es: "desarrollar", ru: "развивать" },
  { cz: "nést", en: "carry", de: "tragen", es: "llevar", ru: "нести" },
  { cz: "rozbít", en: "break", de: "brechen", es: "romper", ru: "сломать" },
  { cz: "obdržet", en: "receive", de: "erhalten", es: "recibir", ru: "получить" },
  { cz: "souhlasit", en: "agree", de: "zustimmen", es: "estar de acuerdo", ru: "согласиться" },
  { cz: "podporovat", en: "support", de: "unterstützen", es: "apoyar", ru: "поддерживать" },
  { cz: "udeřit", en: "hit", de: "schlagen", es: "golpear", ru: "ударить" },
  { cz: "vyrábět", en: "produce", de: "produzieren", es: "producir", ru: "производить" },
  { cz: "jíst", en: "eat", de: "essen", es: "comer", ru: "есть" },
  { cz: "pokrýt", en: "cover", de: "bedecken", es: "cubrir", ru: "покрыть" },
  { cz: "chytit", en: "catch", de: "fangen", es: "atrapar", ru: "поймать" },
  { cz: "kreslit / táhnout", en: "draw", de: "zeichnen / ziehen", es: "dibujar / tirar", ru: "рисовать / тянуть" }
];

const package13Words = [
  { cz: "dobrý", en: "good", de: "gut", es: "bueno", ru: "хороший" },
  { cz: "vysoký", en: "high", de: "hoch", es: "alto", ru: "высокий" },
  { cz: "starý", en: "old", de: "alt", es: "viejo", ru: "старый" },
  { cz: "skvělý", en: "great", de: "großartig", es: "genial", ru: "отличный" },
  { cz: "velký", en: "big", de: "groß", es: "grande", ru: "большой" },
  { cz: "malý", en: "small", de: "klein", es: "pequeño", ru: "маленький" },
  { cz: "velký", en: "large", de: "groß", es: "grande", ru: "крупный" },
  { cz: "další", en: "next", de: "nächste", es: "siguiente", ru: "следующий" },
  { cz: "brzy", en: "early", de: "früh", es: "temprano", ru: "рано" },
  { cz: "mladý", en: "young", de: "jung", es: "joven", ru: "молодой" },
  { cz: "důležitý", en: "important", de: "wichtig", es: "importante", ru: "важный" },
  { cz: "málo (počitatelné)", en: "few", de: "wenige", es: "pocos", ru: "мало" },
  { cz: "veřejný", en: "public", de: "öffentlich", es: "público", ru: "общественный" },
  { cz: "špatný", en: "bad", de: "schlecht", es: "malo", ru: "плохой" },
  { cz: "stejný", en: "same", de: "gleich", es: "mismo", ru: "такой же" },
  { cz: "schopný", en: "able", de: "fähig", es: "capaz", ru: "способный" },
  { cz: "dlouhý", en: "long", de: "lang", es: "largo", ru: "длинный" },
  { cz: "krátký", en: "short", de: "kurz", es: "corto", ru: "короткий" },
  { cz: "jiný", en: "different", de: "anders", es: "diferente", ru: "другой" },
  { cz: "zásadní", en: "crucial", de: "entscheidend", es: "crucial", ru: "ключевой" },
  { cz: "zdarma / volný", en: "free", de: "kostenlos / frei", es: "gratis / libre", ru: "бесплатный / свободный" },
  { cz: "pravdivý", en: "true", de: "wahr", es: "verdadero", ru: "правдивый" },
  { cz: "plný", en: "full", de: "voll", es: "lleno", ru: "полный" },
  { cz: "speciální", en: "special", de: "besonders", es: "especial", ru: "особый" },
  { cz: "snadný", en: "easy", de: "leicht", es: "fácil", ru: "лёгкий" },
  { cz: "jasný", en: "clear", de: "klar", es: "claro", ru: "ясный" },
  { cz: "jistý", en: "sure", de: "sicher", es: "seguro", ru: "уверенный" },
  { cz: "lepší", en: "better", de: "besser", es: "mejor", ru: "лучше" },
  { cz: "nejlepší", en: "best", de: "beste", es: "mejor", ru: "лучший" },
  { cz: "špatný", en: "wrong", de: "falsch", es: "incorrecto", ru: "неправильный" },
  { cz: "správný / pravý", en: "right", de: "richtig / rechts", es: "correcto / derecho", ru: "правильный / правый" },
  { cz: "skutečný", en: "real", de: "wirklich", es: "real", ru: "настоящий" },
  { cz: "možný", en: "possible", de: "möglich", es: "posible", ru: "возможный" },
  { cz: "celý", en: "whole", de: "ganz", es: "entero", ru: "целый" },
  { cz: "hlavní", en: "main", de: "haupt", es: "principal", ru: "главный" },
  { cz: "jednoduchý", en: "simple", de: "einfach", es: "simple", ru: "простой" },
  { cz: "těžký", en: "hard", de: "schwer", es: "difícil", ru: "трудный" },
  { cz: "rychlý", en: "fast", de: "schnell", es: "rápido", ru: "быстрый" },
  { cz: "pomalý", en: "slow", de: "langsam", es: "lento", ru: "медленный" },
  { cz: "pozdní", en: "late", de: "spät", es: "tarde", ru: "поздний" },
  { cz: "nízký", en: "low", de: "niedrig", es: "bajo", ru: "низкий" },
  { cz: "otevřený", en: "open", de: "offen", es: "abierto", ru: "открытый" },
  { cz: "blízký", en: "close", de: "nah", es: "cercano", ru: "близкий" },
  { cz: "silný", en: "strong", de: "stark", es: "fuerte", ru: "сильный" },
  { cz: "studený", en: "cold", de: "kalt", es: "frío", ru: "холодный" },
  { cz: "horký", en: "hot", de: "heiß", es: "caliente", ru: "горячий" },
  { cz: "teplý", en: "warm", de: "warm", es: "cálido", ru: "тёплый" },
  { cz: "tmavý", en: "dark", de: "dunkel", es: "oscuro", ru: "тёмный" },
  { cz: "světlý", en: "light", de: "hell", es: "claro", ru: "светлый" },
  { cz: "těžký", en: "heavy", de: "schwer", es: "pesado", ru: "тяжёлый" },
  { cz: "proveditelný", en: "feasible", de: "machbar", es: "factible", ru: "осуществимый" },
  { cz: "základní", en: "basic", de: "grundlegend", es: "básico", ru: "основной" },
  { cz: "běžný", en: "common", de: "gewöhnlich", es: "común", ru: "обычный" },
  { cz: "obecný", en: "general", de: "allgemein", es: "general", ru: "общий" },
  { cz: "místní", en: "local", de: "örtlich", es: "local", ru: "местный" },
  { cz: "sociální", en: "social", de: "sozial", es: "social", ru: "социальный" },
  { cz: "lidský", en: "human", de: "menschlich", es: "humano", ru: "человеческий" },
  { cz: "osobní", en: "personal", de: "persönlich", es: "personal", ru: "личный" },
  { cz: "nedávný", en: "recent", de: "kürzlich", es: "reciente", ru: "недавний" },
  { cz: "konečný", en: "final", de: "endgültig", es: "final", ru: "окончательный" },
  { cz: "národní", en: "national", de: "national", es: "nacional", ru: "национальный" },
  { cz: "mezinárodní", en: "international", de: "international", es: "internacional", ru: "международный" },
  { cz: "náročný, drsný", en: "tough", de: "hart, anspruchsvoll", es: "duro, difícil", ru: "трудный, жёсткий" },
  { cz: "obtížný", en: "difficult", de: "schwierig", es: "difícil", ru: "сложный" },
  { cz: "šťastný", en: "happy", de: "glücklich", es: "feliz", ru: "счастливый" },
  { cz: "smutný", en: "sad", de: "traurig", es: "triste", ru: "грустный" },
  { cz: "naštvaný", en: "angry", de: "wütend", es: "enojado", ru: "злой" },
  { cz: "unavený", en: "tired", de: "müde", es: "cansado", ru: "уставший" },
  { cz: "připravený", en: "ready", de: "bereit", es: "listo", ru: "готовый" },
  { cz: "zaneprázdněný", en: "busy", de: "beschäftigt", es: "ocupado", ru: "занятый" },
  { cz: "tichý", en: "quiet", de: "leise", es: "tranquilo", ru: "тихий" },
  { cz: "hlasitý", en: "loud", de: "laut", es: "ruidoso", ru: "громкий" },
  { cz: "bezpečný", en: "safe", de: "sicher", es: "seguro", ru: "безопасный" },
  { cz: "nebezpečný", en: "dangerous", de: "gefährlich", es: "peligroso", ru: "опасный" },
  { cz: "čistý", en: "clean", de: "sauber", es: "limpio", ru: "чистый" },
  { cz: "špinavý", en: "dirty", de: "schmutzig", es: "sucio", ru: "грязный" },
  { cz: "bohatý", en: "rich", de: "reich", es: "rico", ru: "богатый" },
  { cz: "chudý", en: "poor", de: "arm", es: "pobre", ru: "бедный" },
  { cz: "levný", en: "cheap", de: "billig", es: "barato", ru: "дешёвый" },
  { cz: "drahý", en: "expensive", de: "teuer", es: "caro", ru: "дорогой" },
  { cz: "křehký", en: "fragile", de: "zerbrechlich", es: "frágil", ru: "хрупкий" },
  { cz: "slabý", en: "weak", de: "schwach", es: "débil", ru: "слабый" },
  { cz: "hluboký", en: "deep", de: "tief", es: "profundo", ru: "глубокий" },
  { cz: "mělký", en: "shallow", de: "flach", es: "poco profundo", ru: "мелкий" },
  { cz: "široký", en: "wide", de: "breit", es: "ancho", ru: "широкий" },
  { cz: "úzký", en: "narrow", de: "schmal", es: "estrecho", ru: "узкий" },
  { cz: "tlustý", en: "thick", de: "dick", es: "grueso", ru: "толстый" },
  { cz: "tenký", en: "thin", de: "dünn", es: "delgado", ru: "тонкий" },
  { cz: "měkký", en: "soft", de: "weich", es: "suave", ru: "мягкий" },
  { cz: "tvrdý", en: "hard", de: "hart", es: "duro", ru: "твёрдый" },
  { cz: "krásný", en: "beautiful", de: "schön", es: "hermoso", ru: "красивый" },
  { cz: "ošklivý", en: "ugly", de: "hässlich", es: "feo", ru: "уродливый" },
  { cz: "milý", en: "nice", de: "nett", es: "agradable", ru: "милый" },
  { cz: "laskavý", en: "kind", de: "freundlich", es: "amable", ru: "добрый" },
  { cz: "zdvořilý", en: "polite", de: "höflich", es: "educado", ru: "вежливый" },
  { cz: "hrubý", en: "rude", de: "unhöflich", es: "grosero", ru: "грубый" },
  { cz: "chytrý", en: "smart", de: "klug", es: "inteligente", ru: "умный" },
  { cz: "hloupý", en: "stupid", de: "dumm", es: "estúpido", ru: "глупый" },
  { cz: "odvážný", en: "brave", de: "mutig", es: "valiente", ru: "смелый" },
  { cz: "bát se", en: "afraid", de: "ängstlich", es: "asustado", ru: "испуганный" }
];

const package14Words = [
  { cz: "dům", en: "house", de: "Haus", es: "casa", ru: "дом" },
  { cz: "domov", en: "home", de: "Zuhause", es: "hogar", ru: "дом" },
  { cz: "pokoj", en: "room", de: "Zimmer", es: "habitación", ru: "комната" },
  { cz: "dveře", en: "door", de: "Tür", es: "puerta", ru: "дверь" },
  { cz: "okno", en: "window", de: "Fenster", es: "ventana", ru: "окно" },
  { cz: "zeď", en: "wall", de: "Wand", es: "pared", ru: "стена" },
  { cz: "podlaha", en: "floor", de: "Boden", es: "suelo", ru: "пол" },
  { cz: "střecha", en: "roof", de: "Dach", es: "techo", ru: "крыша" },
  { cz: "postel", en: "bed", de: "Bett", es: "cama", ru: "кровать" },
  { cz: "stůl", en: "table", de: "Tisch", es: "mesa", ru: "стол" },
  { cz: "židle", en: "chair", de: "Stuhl", es: "silla", ru: "стул" },
  { cz: "kuchyň", en: "kitchen", de: "Küche", es: "cocina", ru: "кухня" },
  { cz: "koupelna", en: "bathroom", de: "Badezimmer", es: "baño", ru: "ванная" },
  { cz: "jídlo", en: "food", de: "Essen", es: "comida", ru: "еда" },
  { cz: "voda", en: "water", de: "Wasser", es: "agua", ru: "вода" },
  { cz: "chléb", en: "bread", de: "Brot", es: "pan", ru: "хлеб" },
  { cz: "maso", en: "meat", de: "Fleisch", es: "carne", ru: "мясо" },
  { cz: "ovoce", en: "fruit", de: "Obst", es: "fruta", ru: "фрукты" },
  { cz: "zelenina", en: "vegetable", de: "Gemüse", es: "verdura", ru: "овощ" },
  { cz: "cukr", en: "sugar", de: "Zucker", es: "azúcar", ru: "сахар" },
  { cz: "sůl", en: "salt", de: "Salz", es: "sal", ru: "соль" },
  { cz: "pít / nápoj", en: "drink", de: "trinken / Getränk", es: "beber / bebida", ru: "пить / напиток" },
  { cz: "jíst", en: "eat", de: "essen", es: "comer", ru: "есть" },
  { cz: "vařit", en: "cook", de: "kochen", es: "cocinar", ru: "готовить" },
  { cz: "koupit", en: "buy", de: "kaufen", es: "comprar", ru: "купить" },
  { cz: "obchod", en: "shop", de: "Geschäft", es: "tienda", ru: "магазин" },
  { cz: "peníze", en: "money", de: "Geld", es: "dinero", ru: "деньги" },
  { cz: "cena", en: "price", de: "Preis", es: "precio", ru: "цена" },
  { cz: "práce", en: "work", de: "Arbeit", es: "trabajo", ru: "работа" },
  { cz: "zaměstnání", en: "job", de: "Job", es: "empleo", ru: "работа" },
  { cz: "kancelář", en: "office", de: "Büro", es: "oficina", ru: "офис" },
  { cz: "šéf", en: "boss", de: "Chef", es: "jefe", ru: "начальник" },
  { cz: "kolega", en: "colleague", de: "Kollege", es: "colega", ru: "коллега" },
  { cz: "den", en: "day", de: "Tag", es: "día", ru: "день" },
  { cz: "noc", en: "night", de: "Nacht", es: "noche", ru: "ночь" },
  { cz: "ráno", en: "morning", de: "Morgen", es: "mañana", ru: "утро" },
  { cz: "večer", en: "evening", de: "Abend", es: "tarde", ru: "вечер" },
  { cz: "dnes", en: "today", de: "heute", es: "hoy", ru: "сегодня" },
  { cz: "zítra", en: "tomorrow", de: "morgen", es: "mañana", ru: "завтра" },
  { cz: "včera", en: "yesterday", de: "gestern", es: "ayer", ru: "вчера" },
  { cz: "čas", en: "time", de: "Zeit", es: "tiempo", ru: "время" },
  { cz: "hodina", en: "hour", de: "Stunde", es: "hora", ru: "час" },
  { cz: "minuta", en: "minute", de: "Minute", es: "minuto", ru: "минута" },
  { cz: "sekunda", en: "second", de: "Sekunde", es: "segundo", ru: "секунда" },
  { cz: "týden", en: "week", de: "Woche", es: "semana", ru: "неделя" },
  { cz: "měsíc", en: "month", de: "Monat", es: "mes", ru: "месяц" },
  { cz: "rok", en: "year", de: "Jahr", es: "año", ru: "год" },
  { cz: "místo", en: "place", de: "Ort", es: "lugar", ru: "место" },
  { cz: "město", en: "city", de: "Stadt", es: "ciudad", ru: "город" },
  { cz: "ulice", en: "street", de: "Straße", es: "calle", ru: "улица" },
  { cz: "auto", en: "car", de: "Auto", es: "coche", ru: "машина" },
  { cz: "autobus", en: "bus", de: "Bus", es: "autobús", ru: "автобус" },
  { cz: "vlak", en: "train", de: "Zug", es: "tren", ru: "поезд" },
  { cz: "silnice", en: "road", de: "Straße", es: "carretera", ru: "дорога" },
  { cz: "cestovat", en: "travel", de: "reisen", es: "viajar", ru: "путешествовать" },
  { cz: "jít", en: "go", de: "gehen", es: "ir", ru: "идти" },
  { cz: "přijít", en: "come", de: "kommen", es: "venir", ru: "прийти" },
  { cz: "dorazit", en: "arrive", de: "ankommen", es: "llegar", ru: "прибыть" },
  { cz: "odejít", en: "leave", de: "gehen", es: "irse", ru: "уйти" },
  { cz: "zastavit", en: "stop", de: "stoppen", es: "parar", ru: "остановить" },
  { cz: "osoba", en: "person", de: "Person", es: "persona", ru: "человек" },
  { cz: "lidé", en: "people", de: "Leute", es: "gente", ru: "люди" },
  { cz: "muž", en: "man", de: "Mann", es: "hombre", ru: "мужчина" },
  { cz: "žena", en: "woman", de: "Frau", es: "mujer", ru: "женщина" },
  { cz: "dítě", en: "child", de: "Kind", es: "niño", ru: "ребёнок" },
  { cz: "rodina", en: "family", de: "Familie", es: "familia", ru: "семья" },
  { cz: "přítel", en: "friend", de: "Freund", es: "amigo", ru: "друг" },
  { cz: "jméno", en: "name", de: "Name", es: "nombre", ru: "имя" },
  { cz: "číslo", en: "number", de: "Nummer", es: "número", ru: "число" },
  { cz: "otázka", en: "question", de: "Frage", es: "pregunta", ru: "вопрос" },
  { cz: "odpověď", en: "answer", de: "Antwort", es: "respuesta", ru: "ответ" },
  { cz: "slovo", en: "word", de: "Wort", es: "palabra", ru: "слово" },
  { cz: "jazyk", en: "language", de: "Sprache", es: "idioma", ru: "язык" },
  { cz: "text", en: "text", de: "Text", es: "texto", ru: "текст" },
  { cz: "kniha", en: "book", de: "Buch", es: "libro", ru: "книга" },
  { cz: "stránka", en: "page", de: "Seite", es: "página", ru: "страница" },
  { cz: "psát", en: "write", de: "schreiben", es: "escribir", ru: "писать" },
  { cz: "číst", en: "read", de: "lesen", es: "leer", ru: "читать" },
  { cz: "mluvit", en: "speak", de: "sprechen", es: "hablar", ru: "говорить" },
  { cz: "poslouchat", en: "listen", de: "hören", es: "escuchar", ru: "слушать" },
  { cz: "vidět", en: "see", de: "sehen", es: "ver", ru: "видеть" },
  { cz: "slyšet", en: "hear", de: "hören", es: "oír", ru: "слышать" },
  { cz: "myslet", en: "think", de: "denken", es: "pensar", ru: "думать" },
  { cz: "vědět", en: "know", de: "wissen", es: "saber", ru: "знать" },
  { cz: "rozumět", en: "understand", de: "verstehen", es: "entender", ru: "понимать" },
  { cz: "učit se", en: "learn", de: "lernen", es: "aprender", ru: "учиться" },
  { cz: "pamatovat si", en: "remember", de: "sich erinnern", es: "recordar", ru: "помнить" },
  { cz: "zapomenout", en: "forget", de: "vergessen", es: "olvidar", ru: "забыть" },
  { cz: "začít", en: "start", de: "starten", es: "empezar", ru: "начать" },
  { cz: "dokončit", en: "finish", de: "beenden", es: "terminar", ru: "закончить" },
  { cz: "otevřít", en: "open", de: "öffnen", es: "abrir", ru: "открыть" },
  { cz: "zavřít", en: "close", de: "schließen", es: "cerrar", ru: "закрыть" },
  { cz: "tlačit", en: "push", de: "drücken", es: "empujar", ru: "толкать" },
  { cz: "táhnout", en: "pull", de: "ziehen", es: "tirar", ru: "тянуть" },
  { cz: "nést", en: "carry", de: "tragen", es: "llevar", ru: "нести" },
  { cz: "držet", en: "hold", de: "halten", es: "sostener", ru: "держать" },
  { cz: "rozbít", en: "break", de: "brechen", es: "romper", ru: "сломать" },
  { cz: "opravit", en: "fix", de: "reparieren", es: "arreglar", ru: "исправить" },
  { cz: "stavět", en: "build", de: "bauen", es: "construir", ru: "строить" },
  { cz: "použít", en: "use", de: "benutzen", es: "usar", ru: "использовать" }
];

const package15Words = [
  { cz: "tělo", en: "body", de: "Körper", es: "cuerpo", ru: "тело" },
  { cz: "hlava", en: "head", de: "Kopf", es: "cabeza", ru: "голова" },
  { cz: "obličej", en: "face", de: "Gesicht", es: "cara", ru: "лицо" },
  { cz: "oko", en: "eye", de: "Auge", es: "ojo", ru: "глаз" },
  { cz: "ucho", en: "ear", de: "Ohr", es: "oreja", ru: "ухо" },
  { cz: "nos", en: "nose", de: "Nase", es: "nariz", ru: "нос" },
  { cz: "ústa", en: "mouth", de: "Mund", es: "boca", ru: "рот" },
  { cz: "ruka", en: "hand", de: "Hand", es: "mano", ru: "рука" },
  { cz: "paže", en: "arm", de: "Arm", es: "brazo", ru: "рука" },
  { cz: "noha", en: "leg", de: "Bein", es: "pierna", ru: "нога" },
  { cz: "chodidlo", en: "foot", de: "Fuß", es: "pie", ru: "ступня" },
  { cz: "prst", en: "finger", de: "Finger", es: "dedo", ru: "палец" },
  { cz: "vlasy", en: "hair", de: "Haare", es: "pelo", ru: "волосы" },
  { cz: "srdce", en: "heart", de: "Herz", es: "corazón", ru: "сердце" },
  { cz: "krev", en: "blood", de: "Blut", es: "sangre", ru: "кровь" },
  { cz: "zdraví", en: "health", de: "Gesundheit", es: "salud", ru: "здоровье" },
  { cz: "doktor", en: "doctor", de: "Arzt", es: "doctor", ru: "доктор" },
  { cz: "nemocnice", en: "hospital", de: "Krankenhaus", es: "hospital", ru: "больница" },
  { cz: "lék", en: "medicine", de: "Medizin", es: "medicina", ru: "лекарство" },
  { cz: "bolest", en: "pain", de: "Schmerz", es: "dolor", ru: "боль" },
  { cz: "spánek", en: "sleep", de: "Schlaf", es: "sueño", ru: "сон" },
  { cz: "odpočinek", en: "rest", de: "Ruhe", es: "descanso", ru: "отдых" },
  { cz: "probudit se", en: "wake", de: "aufwachen", es: "despertarse", ru: "проснуться" },
  { cz: "sen", en: "dream", de: "Traum", es: "sueño", ru: "сон" },
  { cz: "jíst", en: "eat", de: "essen", es: "comer", ru: "есть" },
  { cz: "pít", en: "drink", de: "trinken", es: "beber", ru: "пить" },
  { cz: "hladový", en: "hungry", de: "hungrig", es: "hambriento", ru: "голодный" },
  { cz: "žíznivý", en: "thirsty", de: "durstig", es: "sediento", ru: "жаждущий" },
  { cz: "silný", en: "strong", de: "stark", es: "fuerte", ru: "сильный" },
  { cz: "slabý", en: "weak", de: "schwach", es: "débil", ru: "слабый" },
  { cz: "nemocný", en: "sick", de: "krank", es: "enfermo", ru: "больной" },
  { cz: "zdravý / dobře", en: "well", de: "gesund / gut", es: "sano / bien", ru: "здоровый / хорошо" },
  { cz: "lepší", en: "better", de: "besser", es: "mejor", ru: "лучше" },
  { cz: "horší", en: "worse", de: "schlechter", es: "peor", ru: "хуже" },
  { cz: "žít", en: "live", de: "leben", es: "vivir", ru: "жить" },
  { cz: "zemřít", en: "die", de: "sterben", es: "morir", ru: "умереть" },
  { cz: "milovat", en: "love", de: "lieben", es: "amar", ru: "любить" },
  { cz: "nenávidět", en: "hate", de: "hassen", es: "odiar", ru: "ненавидеть" },
  { cz: "mít rád", en: "like", de: "mögen", es: "gustar", ru: "нравиться" },
  { cz: "užívat si", en: "enjoy", de: "genießen", es: "disfrutar", ru: "наслаждаться" },
  { cz: "chtít", en: "want", de: "wollen", es: "querer", ru: "хотеть" },
  { cz: "potřebovat", en: "need", de: "brauchen", es: "necesitar", ru: "нуждаться" },
  { cz: "doufat", en: "hope", de: "hoffen", es: "esperar", ru: "надеяться" },
  { cz: "strach", en: "fear", de: "Angst", es: "miedo", ru: "страх" },
  { cz: "šťastný", en: "happy", de: "glücklich", es: "feliz", ru: "счастливый" },
  { cz: "smutný", en: "sad", de: "traurig", es: "triste", ru: "грустный" },
  { cz: "naštvaný", en: "angry", de: "wütend", es: "enojado", ru: "злой" },
  { cz: "klidný", en: "calm", de: "ruhig", es: "tranquilo", ru: "спокойный" },
  { cz: "nadšený", en: "excited", de: "aufgeregt", es: "emocionado", ru: "взволнованный" },
  { cz: "znuděný", en: "bored", de: "gelangweilt", es: "aburrido", ru: "скучающий" },
  { cz: "láska", en: "love", de: "Liebe", es: "amor", ru: "любовь" },
  { cz: "pocit", en: "feeling", de: "Gefühl", es: "sentimiento", ru: "чувство" },
  { cz: "mysl", en: "mind", de: "Geist", es: "mente", ru: "разум" },
  { cz: "nápad", en: "idea", de: "Idee", es: "idea", ru: "идея" },
  { cz: "myšlenka", en: "thought", de: "Gedanke", es: "pensamiento", ru: "мысль" },
  { cz: "paměť", en: "memory", de: "Gedächtnis", es: "memoria", ru: "память" },
  { cz: "problém", en: "problem", de: "Problem", es: "problema", ru: "проблема" },
  { cz: "řešení", en: "solution", de: "Lösung", es: "solución", ru: "решение" },
  { cz: "otázka", en: "question", de: "Frage", es: "pregunta", ru: "вопрос" },
  { cz: "odpověď", en: "answer", de: "Antwort", es: "respuesta", ru: "ответ" },
  { cz: "práce", en: "work", de: "Arbeit", es: "trabajo", ru: "работа" },
  { cz: "práce", en: "job", de: "Job", es: "empleo", ru: "работа" },
  { cz: "úkol", en: "task", de: "Aufgabe", es: "tarea", ru: "задание" },
  { cz: "plán", en: "plan", de: "Plan", es: "plan", ru: "план" },
  { cz: "cíl", en: "goal", de: "Ziel", es: "meta", ru: "цель" },
  { cz: "výsledek", en: "result", de: "Ergebnis", es: "resultado", ru: "результат" },
  { cz: "úspěch", en: "success", de: "Erfolg", es: "éxito", ru: "успех" },
  { cz: "neúspěch", en: "failure", de: "Misserfolg", es: "fracaso", ru: "неудача" },
  { cz: "pokus", en: "try", de: "Versuch", es: "intento", ru: "попытка" },
  { cz: "úsilí", en: "effort", de: "Anstrengung", es: "esfuerzo", ru: "усилие" },
  { cz: "začít", en: "start", de: "starten", es: "empezar", ru: "начать" },
  { cz: "dokončit", en: "finish", de: "beenden", es: "terminar", ru: "закончить" },
  { cz: "pokračovat", en: "continue", de: "fortsetzen", es: "continuar", ru: "продолжать" },
  { cz: "zastavit", en: "stop", de: "stoppen", es: "parar", ru: "остановить" },
  { cz: "změna", en: "change", de: "Änderung", es: "cambio", ru: "изменение" },
  { cz: "zlepšit", en: "improve", de: "verbessern", es: "mejorar", ru: "улучшить" },
  { cz: "růst", en: "grow", de: "wachsen", es: "crecer", ru: "расти" },
  { cz: "rozvíjet", en: "develop", de: "entwickeln", es: "desarrollar", ru: "развивать" },
  { cz: "učit se", en: "learn", de: "lernen", es: "aprender", ru: "учиться" },
  { cz: "učit (někoho)", en: "teach", de: "unterrichten", es: "enseñar", ru: "учить" },
  { cz: "pomoc", en: "help", de: "Hilfe", es: "ayuda", ru: "помощь" },
  { cz: "podpora", en: "support", de: "Unterstützung", es: "apoyo", ru: "поддержка" },
  { cz: "sdílet", en: "share", de: "teilen", es: "compartir", ru: "делиться" },
  { cz: "dát", en: "give", de: "geben", es: "dar", ru: "дать" },
  { cz: "vzít", en: "take", de: "nehmen", es: "tomar", ru: "взять" },
  { cz: "dostat", en: "get", de: "bekommen", es: "obtener", ru: "получить" },
  { cz: "použít", en: "use", de: "benutzen", es: "usar", ru: "использовать" },
  { cz: "udělat", en: "make", de: "machen", es: "hacer", ru: "сделать" },
  { cz: "vytvořit", en: "create", de: "erschaffen", es: "crear", ru: "создать" },
  { cz: "stavět", en: "build", de: "bauen", es: "construir", ru: "строить" },
  { cz: "otevřít", en: "open", de: "öffnen", es: "abrir", ru: "открыть" },
  { cz: "zavřít", en: "close", de: "schließen", es: "cerrar", ru: "закрыть" },
  { cz: "vědomý", en: "aware", de: "bewusst", es: "consciente", ru: "осведомлённый" },
  { cz: "konec", en: "end", de: "Ende", es: "fin", ru: "конец" },
  { cz: "začít", en: "begin", de: "beginnen", es: "empezar", ru: "начать" },
  { cz: "neschopný", en: "unable", de: "unfähig", es: "incapaz", ru: "неспособный" },
  { cz: "pohyb", en: "move", de: "Bewegung", es: "movimiento", ru: "движение" },
  { cz: "zůstat", en: "stay", de: "bleiben", es: "quedarse", ru: "остаться" },
  { cz: "odejít", en: "leave", de: "gehen", es: "irse", ru: "уйти" },
  { cz: "vrátit se", en: "return", de: "zurückkehren", es: "volver", ru: "вернуться" }
];

const package16Words = [
  { cz: "rodič", en: "parent", de: "Elternteil", es: "padre", ru: "родитель" },
  { cz: "matka", en: "mother", de: "Mutter", es: "madre", ru: "мать" },
  { cz: "otec", en: "father", de: "Vater", es: "padre", ru: "отец" },
  { cz: "sestra", en: "sister", de: "Schwester", es: "hermana", ru: "сестра" },
  { cz: "bratr", en: "brother", de: "Bruder", es: "hermano", ru: "брат" },
  { cz: "syn", en: "son", de: "Sohn", es: "hijo", ru: "сын" },
  { cz: "dcera", en: "daughter", de: "Tochter", es: "hija", ru: "дочь" },
  { cz: "manželka", en: "wife", de: "Ehefrau", es: "esposa", ru: "жена" },
  { cz: "manžel", en: "husband", de: "Ehemann", es: "esposo", ru: "муж" },
  { cz: "soused", en: "neighbour", de: "Nachbar", es: "vecino", ru: "сосед" },
  { cz: "skupina", en: "group", de: "Gruppe", es: "grupo", ru: "группа" },
  { cz: "člen", en: "member", de: "Mitglied", es: "miembro", ru: "член" },
  { cz: "firma", en: "company", de: "Firma", es: "empresa", ru: "компания" },
  { cz: "podnikání", en: "business", de: "Geschäft", es: "negocio", ru: "бизнес" },
  { cz: "služba", en: "service", de: "Dienstleistung", es: "servicio", ru: "услуга" },
  { cz: "zákazník", en: "customer", de: "Kunde", es: "cliente", ru: "клиент" },
  { cz: "trh", en: "market", de: "Markt", es: "mercado", ru: "рынок" },
  { cz: "produkt", en: "product", de: "Produkt", es: "producto", ru: "продукт" },
  { cz: "objednávka", en: "order", de: "Bestellung", es: "pedido", ru: "заказ" },
  { cz: "zpráva", en: "message", de: "Nachricht", es: "mensaje", ru: "сообщение" },
  { cz: "zprávy", en: "news", de: "Nachrichten", es: "noticias", ru: "новости" },
  { cz: "příběh", en: "story", de: "Geschichte", es: "historia", ru: "история" },
  { cz: "historie", en: "history", de: "Geschichte", es: "historia", ru: "история" },
  { cz: "informace", en: "information", de: "Information", es: "información", ru: "информация" },
  { cz: "znalost", en: "knowledge", de: "Wissen", es: "conocimiento", ru: "знание" },
  { cz: "vzdělání", en: "education", de: "Bildung", es: "educación", ru: "образование" },
  { cz: "výzkum", en: "research", de: "Forschung", es: "investigación", ru: "исследование" },
  { cz: "věda", en: "science", de: "Wissenschaft", es: "ciencia", ru: "наука" },
  { cz: "umění", en: "art", de: "Kunst", es: "arte", ru: "искусство" },
  { cz: "hudba", en: "music", de: "Musik", es: "música", ru: "музыка" },
  { cz: "film", en: "film", de: "Film", es: "película", ru: "фильм" },
  { cz: "obrázek", en: "picture", de: "Bild", es: "imagen", ru: "картинка" },
  { cz: "fotka", en: "photo", de: "Foto", es: "foto", ru: "фото" },
  { cz: "barva", en: "colour", de: "Farbe", es: "color", ru: "цвет" },
  { cz: "zvuk", en: "sound", de: "Klang", es: "sonido", ru: "звук" },
  { cz: "hlas", en: "voice", de: "Stimme", es: "voz", ru: "голос" },
  { cz: "píseň", en: "song", de: "Lied", es: "canción", ru: "песня" },
  { cz: "zvíře", en: "animal", de: "Tier", es: "animal", ru: "животное" },
  { cz: "pes", en: "dog", de: "Hund", es: "perro", ru: "собака" },
  { cz: "kočka", en: "cat", de: "Katze", es: "gato", ru: "кошка" },
  { cz: "pták", en: "bird", de: "Vogel", es: "pájaro", ru: "птица" },
  { cz: "ryba", en: "fish", de: "Fisch", es: "pez", ru: "рыба" },
  { cz: "kůň", en: "horse", de: "Pferd", es: "caballo", ru: "лошадь" },
  { cz: "strom", en: "tree", de: "Baum", es: "árbol", ru: "дерево" },
  { cz: "rostlina", en: "plant", de: "Pflanze", es: "planta", ru: "растение" },
  { cz: "květina", en: "flower", de: "Blume", es: "flor", ru: "цветок" },
  { cz: "tráva", en: "grass", de: "Gras", es: "hierba", ru: "трава" },
  { cz: "zahrada", en: "garden", de: "Garten", es: "jardín", ru: "сад" },
  { cz: "les", en: "forest", de: "Wald", es: "bosque", ru: "лес" },
  { cz: "řeka", en: "river", de: "Fluss", es: "río", ru: "река" },
  { cz: "moře", en: "sea", de: "Meer", es: "mar", ru: "море" },
  { cz: "hora", en: "mountain", de: "Berg", es: "montaña", ru: "гора" },
  { cz: "země, půda", en: "land", de: "Land, Boden", es: "tierra, suelo", ru: "земля, почва" },
  { cz: "země", en: "earth", de: "Erde", es: "tierra", ru: "земля" },
  { cz: "oheň", en: "fire", de: "Feuer", es: "fuego", ru: "огонь" },
  { cz: "vzduch", en: "air", de: "Luft", es: "aire", ru: "воздух" },
  { cz: "vítr", en: "wind", de: "Wind", es: "viento", ru: "ветер" },
  { cz: "déšť", en: "rain", de: "Regen", es: "lluvia", ru: "дождь" },
  { cz: "sníh", en: "snow", de: "Schnee", es: "nieve", ru: "снег" },
  { cz: "slunce", en: "sun", de: "Sonne", es: "sol", ru: "солнце" },
  { cz: "měsíc", en: "moon", de: "Mond", es: "luna", ru: "луна" },
  { cz: "hvězda", en: "star", de: "Stern", es: "estrella", ru: "звезда" },
  { cz: "počasí", en: "weather", de: "Wetter", es: "tiempo", ru: "погода" },
  { cz: "roční období", en: "season", de: "Jahreszeit", es: "estación", ru: "сезон" },
  { cz: "jaro", en: "spring", de: "Frühling", es: "primavera", ru: "весна" },
  { cz: "léto", en: "summer", de: "Sommer", es: "verano", ru: "лето" },
  { cz: "podzim", en: "autumn", de: "Herbst", es: "otoño", ru: "осень" },
  { cz: "zima", en: "winter", de: "Winter", es: "invierno", ru: "зима" },
  { cz: "oblečení", en: "clothes", de: "Kleidung", es: "ropa", ru: "одежда" },
  { cz: "košile", en: "shirt", de: "Hemd", es: "camisa", ru: "рубашка" },
  { cz: "kabát", en: "coat", de: "Mantel", es: "abrigo", ru: "пальто" },
  { cz: "boty", en: "shoes", de: "Schuhe", es: "zapatos", ru: "обувь" },
  { cz: "taška", en: "bag", de: "Tasche", es: "bolsa", ru: "сумка" },
  { cz: "krabice", en: "box", de: "Kiste", es: "caja", ru: "коробка" },
  { cz: "hrnek", en: "cup", de: "Tasse", es: "taza", ru: "чашка" },
  { cz: "sklenice", en: "glass", de: "Glas", es: "vaso", ru: "стакан" },
  { cz: "talíř", en: "plate", de: "Teller", es: "plato", ru: "тарелка" },
  { cz: "nůž", en: "knife", de: "Messer", es: "cuchillo", ru: "нож" },
  { cz: "lžíce", en: "spoon", de: "Löffel", es: "cuchara", ru: "ложка" },
  { cz: "láhev", en: "bottle", de: "Flasche", es: "botella", ru: "бутылка" },
  { cz: "nástroj", en: "tool", de: "Werkzeug", es: "herramienta", ru: "инструмент" },
  { cz: "stroj", en: "machine", de: "Maschine", es: "máquina", ru: "машина" },
  { cz: "zařízení", en: "device", de: "Gerät", es: "dispositivo", ru: "устройство" },
  { cz: "motor", en: "engine", de: "Motor", es: "motor", ru: "двигатель" },
  { cz: "kolo", en: "wheel", de: "Rad", es: "rueda", ru: "колесо" },
  { cz: "materiál", en: "material", de: "Material", es: "material", ru: "материал" },
  { cz: "dřevo", en: "wood", de: "Holz", es: "madera", ru: "дерево" },
  { cz: "kov", en: "metal", de: "Metall", es: "metal", ru: "металл" },
  { cz: "kámen", en: "stone", de: "Stein", es: "piedra", ru: "камень" },
  { cz: "čára", en: "line", de: "Linie", es: "línea", ru: "линия" },
  { cz: "kruh", en: "circle", de: "Kreis", es: "círculo", ru: "круг" },
  { cz: "čtverec", en: "square", de: "Quadrat", es: "cuadrado", ru: "квадрат" },
  { cz: "velikost", en: "size", de: "Größe", es: "tamaño", ru: "размер" },
  { cz: "váha", en: "weight", de: "Gewicht", es: "peso", ru: "вес" },
  { cz: "délka", en: "length", de: "Länge", es: "longitud", ru: "длина" },
  { cz: "výška", en: "height", de: "Höhe", es: "altura", ru: "высота" },
  { cz: "věk", en: "age", de: "Alter", es: "edad", ru: "возраст" },
  { cz: "strana", en: "side", de: "Seite", es: "lado", ru: "сторона" },
  { cz: "střed", en: "centre", de: "Mitte", es: "centro", ru: "центр" },
  { cz: "okraj", en: "edge", de: "Rand", es: "borde", ru: "край" }
];

const package17Words = [
  { cz: "herec", en: "actor", de: "Schauspieler", es: "actor", ru: "актёр" },
  { cz: "herečka", en: "actress", de: "Schauspielerin", es: "actriz", ru: "актриса" },
  { cz: "umělec", en: "artist", de: "Künstler", es: "artista", ru: "художник" },
  { cz: "autor", en: "author", de: "Autor", es: "autor", ru: "автор" },
  { cz: "spisovatel", en: "writer", de: "Schriftsteller", es: "escritor", ru: "писатель" },
  { cz: "zpěvák", en: "singer", de: "Sänger", es: "cantante", ru: "певец" },
  { cz: "tanečník", en: "dancer", de: "Tänzer", es: "bailarín", ru: "танцор" },
  { cz: "řidič", en: "driver", de: "Fahrer", es: "conductor", ru: "водитель" },
  { cz: "pracovník", en: "worker", de: "Arbeiter", es: "trabajador", ru: "работник" },
  { cz: "manažer", en: "manager", de: "Manager", es: "gerente", ru: "менеджер" },
  { cz: "vůdce", en: "leader", de: "Anführer", es: "líder", ru: "лидер" },
  { cz: "úředník / důstojník", en: "officer", de: "Beamter / Offizier", es: "oficial", ru: "чиновник / офицер" },
  { cz: "voják", en: "soldier", de: "Soldat", es: "soldado", ru: "солдат" },
  { cz: "policie", en: "police", de: "Polizei", es: "policía", ru: "полиция" },
  { cz: "strážce", en: "guard", de: "Wächter", es: "guardia", ru: "охранник" },
  { cz: "soudce", en: "judge", de: "Richter", es: "juez", ru: "судья" },
  { cz: "právník", en: "lawyer", de: "Anwalt", es: "abogado", ru: "юрист" },
  { cz: "zdravotní sestra", en: "nurse", de: "Krankenschwester", es: "enfermera", ru: "медсестра" },
  { cz: "pacient", en: "patient", de: "Patient", es: "paciente", ru: "пациент" },
  { cz: "návštěvník", en: "visitor", de: "Besucher", es: "visitante", ru: "посетитель" },
  { cz: "majitel", en: "owner", de: "Besitzer", es: "dueño", ru: "владелец" },
  { cz: "host", en: "guest", de: "Gast", es: "invitado", ru: "гость" },
  { cz: "cizinec", en: "stranger", de: "Fremder", es: "desconocido", ru: "незнакомец" },
  { cz: "dospělý", en: "adult", de: "Erwachsener", es: "adulto", ru: "взрослый" },
  { cz: "dítě / miminko", en: "baby", de: "Baby", es: "bebé", ru: "младенец" },
  { cz: "chlapec", en: "boy", de: "Junge", es: "chico", ru: "мальчик" },
  { cz: "dívka", en: "girl", de: "Mädchen", es: "chica", ru: "девочка" },
  { cz: "pár", en: "couple", de: "Paar", es: "pareja", ru: "пара" },
  { cz: "partner", en: "partner", de: "Partner", es: "pareja", ru: "партнёр" },
  { cz: "příbuzný", en: "relative", de: "Verwandter", es: "pariente", ru: "родственник" },
  { cz: "komunita", en: "community", de: "Gemeinschaft", es: "comunidad", ru: "сообщество" },
  { cz: "společnost", en: "society", de: "Gesellschaft", es: "sociedad", ru: "общество" },
  { cz: "vláda", en: "government", de: "Regierung", es: "gobierno", ru: "правительство" },
  { cz: "stát", en: "state", de: "Staat", es: "estado", ru: "государство" },
  { cz: "národ", en: "nation", de: "Nation", es: "nación", ru: "нация" },
  { cz: "zákon", en: "law", de: "Gesetz", es: "ley", ru: "закон" },
  { cz: "právo", en: "right", de: "Recht", es: "derecho", ru: "право" },
  { cz: "povinnost", en: "duty", de: "Pflicht", es: "deber", ru: "обязанность" },
  { cz: "svoboda", en: "freedom", de: "Freiheit", es: "libertad", ru: "свобода" },
  { cz: "mír", en: "peace", de: "Frieden", es: "paz", ru: "мир" },
  { cz: "válka", en: "war", de: "Krieg", es: "guerra", ru: "война" },
  { cz: "útok", en: "attack", de: "Angriff", es: "ataque", ru: "атака" },
  { cz: "boj", en: "fight", de: "Kampf", es: "lucha", ru: "бой" },
  { cz: "nebezpečí", en: "danger", de: "Gefahr", es: "peligro", ru: "опасность" },
  { cz: "bezpečí", en: "safety", de: "Sicherheit", es: "seguridad", ru: "безопасность" },
  { cz: "zločin", en: "crime", de: "Verbrechen", es: "crimen", ru: "преступление" },
  { cz: "vězení", en: "prison", de: "Gefängnis", es: "prisión", ru: "тюрьма" },
  { cz: "soud", en: "court", de: "Gericht", es: "tribunal", ru: "суд" },
  { cz: "smlouva", en: "contract", de: "Vertrag", es: "contrato", ru: "договор" },
  { cz: "dohoda", en: "agreement", de: "Vereinbarung", es: "acuerdo", ru: "соглашение" },
  { cz: "pravidlo", en: "rule", de: "Regel", es: "regla", ru: "правило" },
  { cz: "limit", en: "limit", de: "Grenze", es: "límite", ru: "предел" },
  { cz: "hranice", en: "border", de: "Grenze", es: "frontera", ru: "граница" },
  { cz: "centrum", en: "centre", de: "Zentrum", es: "centro", ru: "центр" },
  { cz: "hlavní město / kapitál", en: "capital", de: "Hauptstadt / Kapital", es: "capital", ru: "столица / капитал" },
  { cz: "vesnice", en: "village", de: "Dorf", es: "pueblo", ru: "деревня" },
  { cz: "městečko", en: "town", de: "Stadt", es: "pueblo", ru: "городок" },
  { cz: "okres / čtvrť", en: "district", de: "Bezirk", es: "distrito", ru: "район" },
  { cz: "region", en: "region", de: "Region", es: "región", ru: "регион" },
  { cz: "adresa", en: "address", de: "Adresse", es: "dirección", ru: "адрес" },
  { cz: "budova", en: "building", de: "Gebäude", es: "edificio", ru: "здание" },
  { cz: "byt", en: "flat", de: "Wohnung", es: "piso", ru: "квартира" },
  { cz: "byt", en: "apartment", de: "Apartment", es: "apartamento", ru: "квартира" },
  { cz: "schody", en: "stairs", de: "Treppe", es: "escaleras", ru: "лестница" },
  { cz: "výtah", en: "lift", de: "Aufzug", es: "ascensor", ru: "лифт" },
  { cz: "vchod", en: "entrance", de: "Eingang", es: "entrada", ru: "вход" },
  { cz: "východ", en: "exit", de: "Ausgang", es: "salida", ru: "выход" },
  { cz: "roh", en: "corner", de: "Ecke", es: "esquina", ru: "угол" },
  { cz: "dvůr", en: "yard", de: "Hof", es: "patio", ru: "двор" },
  { cz: "most", en: "bridge", de: "Brücke", es: "puente", ru: "мост" },
  { cz: "park", en: "park", de: "Park", es: "parque", ru: "парк" },
  { cz: "banka", en: "bank", de: "Bank", es: "banco", ru: "банк" },
  { cz: "knihovna", en: "library", de: "Bibliothek", es: "biblioteca", ru: "библиотека" },
  { cz: "kostel", en: "church", de: "Kirche", es: "iglesia", ru: "церковь" },
  { cz: "muzeum", en: "museum", de: "Museum", es: "museo", ru: "музей" },
  { cz: "divadlo", en: "theatre", de: "Theater", es: "teatro", ru: "театр" },
  { cz: "kino", en: "cinema", de: "Kino", es: "cine", ru: "кинотеатр" },
  { cz: "restaurace", en: "restaurant", de: "Restaurant", es: "restaurante", ru: "ресторан" },
  { cz: "kavárna", en: "café", de: "Café", es: "cafetería", ru: "кафе" },
  { cz: "bar", en: "bar", de: "Bar", es: "bar", ru: "бар" },
  { cz: "farma", en: "farm", de: "Bauernhof", es: "granja", ru: "ферма" },
  { cz: "pole", en: "field", de: "Feld", es: "campo", ru: "поле" },
  { cz: "jezero", en: "lake", de: "See", es: "lago", ru: "озеро" },
  { cz: "ostrov", en: "island", de: "Insel", es: "isla", ru: "остров" },
  { cz: "pláž", en: "beach", de: "Strand", es: "playa", ru: "пляж" },
  { cz: "pobřeží", en: "coast", de: "Küste", es: "costa", ru: "побережье" },
  { cz: "údolí", en: "valley", de: "Tal", es: "valle", ru: "долина" },
  { cz: "kopec", en: "hill", de: "Hügel", es: "colina", ru: "холм" },
  { cz: "skála", en: "rock", de: "Felsen", es: "roca", ru: "скала" },
  { cz: "poušť", en: "desert", de: "Wüste", es: "desierto", ru: "пустыня" },
  { cz: "oceán", en: "ocean", de: "Ozean", es: "océano", ru: "океан" },
  { cz: "obloha", en: "sky", de: "Himmel", es: "cielo", ru: "небо" },
  { cz: "mrak", en: "cloud", de: "Wolke", es: "nube", ru: "облако" },
  { cz: "bouře", en: "storm", de: "Sturm", es: "tormenta", ru: "буря" },
  { cz: "led", en: "ice", de: "Eis", es: "hielo", ru: "лёд" },
  { cz: "horko", en: "heat", de: "Hitze", es: "calor", ru: "жара" },
  { cz: "světlo", en: "light", de: "Licht", es: "luz", ru: "свет" },
  { cz: "stín", en: "shadow", de: "Schatten", es: "sombra", ru: "тень" },
  { cz: "kouř", en: "smoke", de: "Rauch", es: "humo", ru: "дым" },
  { cz: "prach", en: "dust", de: "Staub", es: "polvo", ru: "пыль" }
];

const package18Words = [
  { cz: "nad", en: "above", de: "über", es: "encima de", ru: "над" },
  { cz: "pod", en: "below", de: "unter", es: "debajo de", ru: "под" },
  { cz: "mezi", en: "between", de: "zwischen", es: "entre", ru: "между" },
  { cz: "mezi (ve skupině)", en: "among", de: "unter", es: "entre", ru: "среди" },
  { cz: "napříč", en: "across", de: "quer über", es: "a través de", ru: "поперёк" },
  { cz: "skrz", en: "through", de: "durch", es: "a través de", ru: "через" },
  { cz: "podél", en: "along", de: "entlang", es: "a lo largo de", ru: "вдоль" },
  { cz: "kolem", en: "around", de: "um", es: "alrededor de", ru: "вокруг" },
  { cz: "směrem k", en: "toward", de: "in Richtung", es: "hacia", ru: "к" },
  { cz: "pryč", en: "away", de: "weg", es: "lejos", ru: "прочь" },
  { cz: "uvnitř", en: "inside", de: "innen", es: "dentro", ru: "внутри" },
  { cz: "venku", en: "outside", de: "draußen", es: "fuera", ru: "снаружи" },
  { cz: "blízko", en: "near", de: "nah", es: "cerca", ru: "близко" },
  { cz: "daleko", en: "far", de: "weit", es: "lejos", ru: "далеко" },
  { cz: "vpřed", en: "forward", de: "vorwärts", es: "adelante", ru: "вперёд" },
  { cz: "zpět", en: "backward", de: "rückwärts", es: "hacia atrás", ru: "назад" },
  { cz: "vlevo", en: "left", de: "links", es: "izquierda", ru: "слева" },
  { cz: "dopředu", en: "forward", de: "nach vorne", es: "hacia adelante", ru: "вперёд" },
  { cz: "rovně", en: "straight", de: "geradeaus", es: "recto", ru: "прямо" },
  { cz: "přímý", en: "direct", de: "direkt", es: "directo", ru: "прямой" },
  { cz: "už", en: "already", de: "schon", es: "ya", ru: "уже" },
  { cz: "ještě", en: "yet", de: "noch", es: "todavía", ru: "ещё" },
  { cz: "stále", en: "still", de: "immer noch", es: "todavía", ru: "всё ещё" },
  { cz: "znovu", en: "again", de: "wieder", es: "otra vez", ru: "снова" },
  { cz: "vždy", en: "always", de: "immer", es: "siempre", ru: "всегда" },
  { cz: "obvykle", en: "usually", de: "gewöhnlich", es: "normalmente", ru: "обычно" },
  { cz: "často", en: "often", de: "oft", es: "a menudo", ru: "часто" },
  { cz: "někdy", en: "sometimes", de: "manchmal", es: "a veces", ru: "иногда" },
  { cz: "zřídka", en: "rarely", de: "selten", es: "raramente", ru: "редко" },
  { cz: "nikdy", en: "never", de: "nie", es: "nunca", ru: "никогда" },
  { cz: "téměř", en: "almost", de: "fast", es: "casi", ru: "почти" },
  { cz: "skoro", en: "nearly", de: "beinahe", es: "casi", ru: "почти" },
  { cz: "docela", en: "quite", de: "ziemlich", es: "bastante", ru: "довольно" },
  { cz: "spíše", en: "rather", de: "eher", es: "más bien", ru: "скорее" },
  { cz: "dost", en: "enough", de: "genug", es: "suficiente", ru: "достаточно" },
  { cz: "příliš", en: "too", de: "zu", es: "demasiado", ru: "слишком" },
  { cz: "velmi", en: "very", de: "sehr", es: "muy", ru: "очень" },
  { cz: "extrémně", en: "extremely", de: "extrem", es: "extremadamente", ru: "чрезвычайно" },
  { cz: "úplně", en: "completely", de: "vollständig", es: "completamente", ru: "полностью" },
  { cz: "naprosto", en: "absolutely", de: "absolut", es: "absolutamente", ru: "абсолютно" },
  { cz: "možná", en: "maybe", de: "vielleicht", es: "quizás", ru: "может быть" },
  { cz: "možná", en: "perhaps", de: "vielleicht", es: "tal vez", ru: "возможно" },
  { cz: "pravděpodobně", en: "probably", de: "wahrscheinlich", es: "probablemente", ru: "вероятно" },
  { cz: "určitě", en: "certainly", de: "sicherlich", es: "ciertamente", ru: "конечно" },
  { cz: "rozhodně", en: "definitely", de: "definitiv", es: "definitivamente", ru: "определённо" },
  { cz: "jasně", en: "clearly", de: "klar", es: "claramente", ru: "ясно" },
  { cz: "jednoduše", en: "simply", de: "einfach", es: "simplemente", ru: "просто" },
  { cz: "rychle", en: "quickly", de: "schnell", es: "rápidamente", ru: "быстро" },
  { cz: "pomalu", en: "slowly", de: "langsam", es: "lentamente", ru: "медленно" },
  { cz: "opatrně", en: "carefully", de: "vorsichtig", es: "cuidadosamente", ru: "осторожно" },
  { cz: "snadno", en: "easily", de: "leicht", es: "fácilmente", ru: "легко" },
  { cz: "sotva", en: "hardly", de: "kaum", es: "apenas", ru: "едва" },
  { cz: "náhle", en: "suddenly", de: "plötzlich", es: "de repente", ru: "внезапно" },
  { cz: "okamžitě", en: "immediately", de: "sofort", es: "inmediatamente", ru: "немедленно" },
  { cz: "nakonec", en: "finally", de: "schließlich", es: "finalmente", ru: "наконец" },
  { cz: "nedávno", en: "recently", de: "kürzlich", es: "recientemente", ru: "недавно" },
  { cz: "předtím", en: "previously", de: "zuvor", es: "previamente", ru: "ранее" },
  { cz: "později", en: "later", de: "später", es: "más tarde", ru: "позже" },
  { cz: "dříve", en: "earlier", de: "früher", es: "antes", ru: "раньше" },
  { cz: "brzy", en: "soon", de: "bald", es: "pronto", ru: "скоро" },
  { cz: "dnes", en: "today", de: "heute", es: "hoy", ru: "сегодня" },
  { cz: "dnes večer", en: "tonight", de: "heute Abend", es: "esta noche", ru: "сегодня вечером" },
  { cz: "teď", en: "now", de: "jetzt", es: "ahora", ru: "сейчас" },
  { cz: "tehdy", en: "then", de: "damals", es: "entonces", ru: "тогда" },
  { cz: "tady", en: "here", de: "hier", es: "aquí", ru: "здесь" },
  { cz: "tam", en: "there", de: "dort", es: "allí", ru: "там" },
  { cz: "všude", en: "everywhere", de: "überall", es: "en todas partes", ru: "везде" },
  { cz: "někde", en: "somewhere", de: "irgendwo", es: "en algún lugar", ru: "где-то" },
  { cz: "nikde", en: "nowhere", de: "nirgendwo", es: "en ninguna parte", ru: "нигде" },
  { cz: "kdekoliv", en: "anywhere", de: "überall", es: "en cualquier lugar", ru: "где угодно" },
  { cz: "ano", en: "yes", de: "ja", es: "sí", ru: "да" },
  { cz: "ne", en: "no", de: "nein", es: "no", ru: "нет" },
  { cz: "dalo by se říct", en: "arguably", de: "wohl", es: "se podría decir", ru: "можно сказать" },
  { cz: "ok", en: "ok", de: "okay", es: "vale", ru: "хорошо" },
  { cz: "prosím", en: "please", de: "bitte", es: "por favor", ru: "пожалуйста" },
  { cz: "díky", en: "thanks", de: "danke", es: "gracias", ru: "спасибо" },
  { cz: "promiň", en: "sorry", de: "entschuldigung", es: "perdón", ru: "извини" },
  { cz: "omluvit", en: "excuse", de: "entschuldigen", es: "disculpar", ru: "извинить" },
  { cz: "vítej / není zač", en: "welcome", de: "willkommen / gern geschehen", es: "bienvenido / de nada", ru: "добро пожаловать / пожалуйста" },
  { cz: "ahoj", en: "hello", de: "hallo", es: "hola", ru: "привет" },
  { cz: "čau", en: "hi", de: "hi", es: "hola", ru: "привет" },
  { cz: "na shledanou", en: "goodbye", de: "auf Wiedersehen", es: "adiós", ru: "до свидания" },
  { cz: "čau", en: "bye", de: "tschüss", es: "chao", ru: "пока" },
  { cz: "zdvořile", en: "courteously", de: "höflich", es: "cortésmente", ru: "вежливо" },
  { cz: "poděkovat", en: "thank", de: "danken", es: "agradecer", ru: "благодарить" },
  { cz: "prosím? / promiňte", en: "beg pardon", de: "wie bitte? / Verzeihung", es: "¿perdón? / disculpe", ru: "простите? / извините" },
  { cz: "odpustit", en: "forgive", de: "vergeben", es: "perdonar", ru: "простить" },
  { cz: "přivítat", en: "welcome", de: "willkommen heißen", es: "dar la bienvenida", ru: "приветствовать" },
  { cz: "pozdravit", en: "greet", de: "grüßen", es: "saludar", ru: "приветствовать" },
  { cz: "představit", en: "introduce", de: "vorstellen", es: "presentar", ru: "представить" },
  { cz: "souhlasit", en: "agree", de: "zustimmen", es: "estar de acuerdo", ru: "согласиться" },
  { cz: "nesouhlasit", en: "disagree", de: "nicht zustimmen", es: "no estar de acuerdo", ru: "не согласиться" },
  { cz: "přijmout", en: "accept", de: "akzeptieren", es: "aceptar", ru: "принять" },
  { cz: "odmítnout", en: "refuse", de: "ablehnen", es: "rechazar", ru: "отказаться" },
  { cz: "dovolit", en: "allow", de: "erlauben", es: "permitir", ru: "позволить" },
  { cz: "zakázat", en: "forbid", de: "verbieten", es: "prohibir", ru: "запретить" },
  { cz: "povolit", en: "permit", de: "erlauben", es: "permitir", ru: "разрешить" },
  { cz: "popřít", en: "deny", de: "leugnen", es: "negar", ru: "отрицать" },
  { cz: "přiznat", en: "admit", de: "zugeben", es: "admitir", ru: "признать" },
  { cz: "slíbit", en: "promise", de: "versprechen", es: "prometer", ru: "обещать" }
];

const package19Words = [
  { cz: "dosáhnout", en: "achieve", de: "erreichen", es: "lograr", ru: "достичь" },
  { cz: "získat", en: "acquire", de: "erwerben", es: "adquirir", ru: "приобрести" },
  { cz: "přizpůsobit se", en: "adapt", de: "sich anpassen", es: "adaptarse", ru: "адаптироваться" },
  { cz: "upravit", en: "adjust", de: "anpassen", es: "ajustar", ru: "настроить" },
  { cz: "pokročit", en: "advance", de: "vorankommen", es: "avanzar", ru: "продвинуться" },
  { cz: "analyzovat", en: "analyse", de: "analysieren", es: "analizar", ru: "анализировать" },
  { cz: "použít / požádat", en: "apply", de: "anwenden / sich bewerben", es: "aplicar / solicitar", ru: "применить / подать заявление" },
  { cz: "uspořádat", en: "arrange", de: "arrangieren", es: "organizar", ru: "организовать" },
  { cz: "posoudit", en: "assess", de: "bewerten", es: "evaluar", ru: "оценить" },
  { cz: "přiřadit", en: "assign", de: "zuweisen", es: "asignar", ru: "назначить" },
  { cz: "předpokládat", en: "assume", de: "annehmen", es: "suponer", ru: "предполагать" },
  { cz: "pokusit se", en: "attempt", de: "versuchen", es: "intentar", ru: "попытаться" },
  { cz: "účastnit se", en: "attend", de: "teilnehmen", es: "asistir", ru: "посещать" },
  { cz: "vyhnout se", en: "avoid", de: "vermeiden", es: "evitar", ru: "избежать" },
  { cz: "přínos", en: "benefit", de: "Vorteil", es: "beneficio", ru: "польза" },
  { cz: "vypočítat", en: "calculate", de: "berechnen", es: "calcular", ru: "вычислить" },
  { cz: "porovnat", en: "compare", de: "vergleichen", es: "comparar", ru: "сравнить" },
  { cz: "soutěžit", en: "compete", de: "konkurrieren", es: "competir", ru: "соревноваться" },
  { cz: "stěžovat si", en: "complain", de: "sich beschweren", es: "quejarse", ru: "жаловаться" },
  { cz: "soustředit se", en: "concentrate", de: "sich konzentrieren", es: "concentrarse", ru: "сосредоточиться" },
  { cz: "potvrdit", en: "confirm", de: "bestätigen", es: "confirmar", ru: "подтвердить" },
  { cz: "spojit", en: "connect", de: "verbinden", es: "conectar", ru: "соединить" },
  { cz: "skládat se", en: "consist", de: "bestehen", es: "consistir", ru: "состоять" },
  { cz: "konstruovat", en: "construct", de: "konstruieren", es: "construir", ru: "конструировать" },
  { cz: "kontaktovat", en: "contact", de: "kontaktieren", es: "contactar", ru: "связаться" },
  { cz: "obsahovat", en: "contain", de: "enthalten", es: "contener", ru: "содержать" },
  { cz: "převést", en: "convert", de: "umwandeln", es: "convertir", ru: "преобразовать" },
  { cz: "přesvědčit", en: "convince", de: "überzeugen", es: "convencer", ru: "убедить" },
  { cz: "spolupracovat", en: "cooperate", de: "zusammenarbeiten", es: "cooperar", ru: "сотрудничать" },
  { cz: "kritizovat", en: "criticise", de: "kritisieren", es: "criticar", ru: "критиковать" },
  { cz: "definovat", en: "define", de: "definieren", es: "definir", ru: "определить" },
  { cz: "předvést", en: "demonstrate", de: "demonstrieren", es: "demostrar", ru: "продемонстрировать" },
  { cz: "záviset", en: "depend", de: "abhängen", es: "depender", ru: "зависеть" },
  { cz: "popsat", en: "describe", de: "beschreiben", es: "describir", ru: "описать" },
  { cz: "navrhnout", en: "design", de: "entwerfen", es: "diseñar", ru: "спроектировать" },
  { cz: "určit", en: "determine", de: "bestimmen", es: "determinar", ru: "определить" },
  { cz: "rozdělit", en: "distribute", de: "verteilen", es: "distribuir", ru: "распределить" },
  { cz: "založit", en: "establish", de: "gründen", es: "establecer", ru: "основать" },
  { cz: "odhadnout", en: "estimate", de: "schätzen", es: "estimar", ru: "оценить" },
  { cz: "vyhodnotit", en: "evaluate", de: "auswerten", es: "evaluar", ru: "оценить" },
  { cz: "prozkoumat", en: "examine", de: "untersuchen", es: "examinar", ru: "исследовать" },
  { cz: "rozšířit", en: "expand", de: "erweitern", es: "expandir", ru: "расширить" },
  { cz: "vysvětlit", en: "explain", de: "erklären", es: "explicar", ru: "объяснить" },
  { cz: "prozkoumat", en: "explore", de: "erkunden", es: "explorar", ru: "изучить" },
  { cz: "vyjádřit", en: "express", de: "ausdrücken", es: "expresar", ru: "выразить" },
  { cz: "rozšířit", en: "extend", de: "verlängern", es: "extender", ru: "расширить" },
  { cz: "soustředit se", en: "focus", de: "fokussieren", es: "enfocarse", ru: "сфокусироваться" },
  { cz: "generovat", en: "generate", de: "generieren", es: "generar", ru: "генерировать" },
  { cz: "identifikovat", en: "identify", de: "identifizieren", es: "identificar", ru: "идентифицировать" },
  { cz: "ignorovat", en: "ignore", de: "ignorieren", es: "ignorar", ru: "игнорировать" },
  { cz: "představit si", en: "imagine", de: "sich vorstellen", es: "imaginar", ru: "представить" },
  { cz: "zlepšit", en: "improve", de: "verbessern", es: "mejorar", ru: "улучшить" },
  { cz: "zahrnovat", en: "include", de: "einschließen", es: "incluir", ru: "включать" },
  { cz: "naznačit", en: "indicate", de: "anzeigen", es: "indicar", ru: "указывать" },
  { cz: "ovlivnit", en: "influence", de: "beeinflussen", es: "influir", ru: "влиять" },
  { cz: "informovat", en: "inform", de: "informieren", es: "informar", ru: "информировать" },
  { cz: "zkontrolovat", en: "inspect", de: "inspizieren", es: "inspeccionar", ru: "проверить" },
  { cz: "inspirovat", en: "inspire", de: "inspirieren", es: "inspirar", ru: "вдохновить" },
  { cz: "nainstalovat", en: "install", de: "installieren", es: "instalar", ru: "установить" },
  { cz: "zamýšlet", en: "intend", de: "beabsichtigen", es: "tener la intención", ru: "намереваться" },
  { cz: "interpretovat", en: "interpret", de: "interpretieren", es: "interpretar", ru: "интерпретировать" },
  { cz: "představit", en: "introduce", de: "vorstellen", es: "presentar", ru: "представить" },
  { cz: "zahrnovat", en: "involve", de: "beinhalten", es: "involucrar", ru: "вовлекать" },
  { cz: "udržovat", en: "maintain", de: "aufrechterhalten", es: "mantener", ru: "поддерживать" },
  { cz: "řídit", en: "manage", de: "verwalten", es: "gestionar", ru: "управлять" },
  { cz: "měřit", en: "measure", de: "messen", es: "medir", ru: "измерять" },
  { cz: "zmínit", en: "mention", de: "erwähnen", es: "mencionar", ru: "упомянуть" },
  { cz: "sledovat", en: "monitor", de: "überwachen", es: "monitorear", ru: "отслеживать" },
  { cz: "pozorovat", en: "observe", de: "beobachten", es: "observar", ru: "наблюдать" },
  { cz: "získat", en: "obtain", de: "erhalten", es: "obtener", ru: "получить" },
  { cz: "provozovat", en: "operate", de: "betreiben", es: "operar", ru: "эксплуатировать" },
  { cz: "organizovat", en: "organise", de: "organisieren", es: "organizar", ru: "организовать" },
  { cz: "vykonat", en: "perform", de: "ausführen", es: "realizar", ru: "выполнить" },
  { cz: "plánovat", en: "plan", de: "planen", es: "planear", ru: "планировать" },
  { cz: "připravit", en: "prepare", de: "vorbereiten", es: "preparar", ru: "подготовить" },
  { cz: "zabránit", en: "prevent", de: "verhindern", es: "prevenir", ru: "предотвратить" },
  { cz: "zpracovat", en: "process", de: "verarbeiten", es: "procesar", ru: "обработать" },
  { cz: "vyrábět", en: "produce", de: "produzieren", es: "producir", ru: "производить" },
  { cz: "chránit", en: "protect", de: "schützen", es: "proteger", ru: "защищать" },
  { cz: "poskytnout", en: "provide", de: "bereitstellen", es: "proporcionar", ru: "предоставить" },
  { cz: "rozpoznat", en: "recognise", de: "erkennen", es: "reconocer", ru: "распознать" },
  { cz: "doporučit", en: "recommend", de: "empfehlen", es: "recomendar", ru: "рекомендовать" },
  { cz: "zaznamenat", en: "record", de: "aufzeichnen", es: "registrar", ru: "записать" },
  { cz: "snížit", en: "reduce", de: "reduzieren", es: "reducir", ru: "снизить" },
  { cz: "odrážet", en: "reflect", de: "reflektieren", es: "reflejar", ru: "отражать" },
  { cz: "vztahovat se", en: "relate", de: "sich beziehen", es: "relacionarse", ru: "относиться" },
  { cz: "uvolnit", en: "release", de: "freigeben", es: "liberar", ru: "освободить" },
  { cz: "odstranit", en: "remove", de: "entfernen", es: "eliminar", ru: "удалить" },
  { cz: "nahradit", en: "replace", de: "ersetzen", es: "reemplazar", ru: "заменить" },
  { cz: "reprezentovat", en: "represent", de: "repräsentieren", es: "representar", ru: "представлять" },
  { cz: "vyžadovat", en: "require", de: "erfordern", es: "requerir", ru: "требовать" },
  { cz: "reagovat", en: "respond", de: "antworten", es: "responder", ru: "реагировать" },
  { cz: "obnovit", en: "restore", de: "wiederherstellen", es: "restaurar", ru: "восстановить" },
  { cz: "omezit", en: "restrict", de: "einschränken", es: "restringir", ru: "ограничить" },
  { cz: "vyústit", en: "result", de: "resultieren", es: "resultar", ru: "привести к результату" },
  { cz: "udržet", en: "retain", de: "behalten", es: "retener", ru: "сохранить" },
  { cz: "odhalit", en: "reveal", de: "enthüllen", es: "revelar", ru: "раскрыть" },
  { cz: "vyřešit", en: "solve", de: "lösen", es: "resolver", ru: "решить" },
  { cz: "specifikovat", en: "specify", de: "spezifizieren", es: "especificar", ru: "уточнить" },
  { cz: "navrhnout", en: "suggest", de: "vorschlagen", es: "sugerir", ru: "предложить" }
];

const package20Words = [
  { cz: "abstraktní", en: "abstract", de: "abstrakt", es: "abstracto", ru: "абстрактный" },
  { cz: "přesný", en: "accurate", de: "genau", es: "preciso", ru: "точный" },
  { cz: "dostatečný", en: "adequate", de: "angemessen", es: "adecuado", ru: "достаточный" },
  { cz: "sousední", en: "adjacent", de: "angrenzend", es: "adyacente", ru: "смежный" },
  { cz: "nepříznivý", en: "adverse", de: "nachteilig", es: "adverso", ru: "неблагоприятный" },
  { cz: "souhrnný", en: "aggregate", de: "aggregiert", es: "agregado", ru: "совокупный" },
  { cz: "nejednoznačný", en: "ambiguous", de: "mehrdeutig", es: "ambiguo", ru: "неоднозначный" },
  { cz: "roční", en: "annual", de: "jährlich", es: "anual", ru: "ежегодный" },
  { cz: "zjevný", en: "apparent", de: "offensichtlich", es: "aparente", ru: "очевидный" },
  { cz: "vhodný", en: "appropriate", de: "geeignet", es: "apropiado", ru: "подходящий" },
  { cz: "libovolný", en: "arbitrary", de: "beliebig", es: "arbitrario", ru: "произвольный" },
  { cz: "přibližný", en: "approximate", de: "ungefähr", es: "aproximado", ru: "приблизительный" },
  { cz: "náhodný", en: "arbitrary", de: "willkürlich", es: "aleatorio", ru: "случайный" },
  { cz: "umělý", en: "artificial", de: "künstlich", es: "artificial", ru: "искусственный" },
  { cz: "vědomý", en: "aware", de: "bewusst", es: "consciente", ru: "осведомлённый" },
  { cz: "prospěšný", en: "beneficial", de: "vorteilhaft", es: "beneficioso", ru: "полезный" },
  { cz: "stručný", en: "brief", de: "kurz", es: "breve", ru: "краткий" },
  { cz: "schopný", en: "capable", de: "fähig", es: "capaz", ru: "способный" },
  { cz: "soudržný", en: "coherent", de: "kohärent", es: "coherente", ru: "связный" },
  { cz: "konzistentní", en: "consistent", de: "konsistent", es: "consistente", ru: "последовательный" },
  { cz: "stálý", en: "constant", de: "konstant", es: "constante", ru: "постоянный" },
  { cz: "současný", en: "contemporary", de: "zeitgenössisch", es: "contemporáneo", ru: "современный" },
  { cz: "kritický", en: "critical", de: "kritisch", es: "crítico", ru: "критический" },
  { cz: "zásadní", en: "crucial", de: "entscheidend", es: "crucial", ru: "ключевой" },
  { cz: "kumulativní", en: "cumulative", de: "kumulativ", es: "acumulativo", ru: "кумулятивный" },
  { cz: "určitý", en: "definite", de: "bestimmt", es: "definido", ru: "определённый" },
  { cz: "úmyslný", en: "deliberate", de: "absichtlich", es: "deliberado", ru: "намеренный" },
  { cz: "hustý", en: "dense", de: "dicht", es: "denso", ru: "плотный" },
  { cz: "závislý", en: "dependent", de: "abhängig", es: "dependiente", ru: "зависимый" },
  { cz: "oddělený", en: "discrete", de: "diskret", es: "discreto", ru: "дискретный" },
  { cz: "odlišný", en: "distinct", de: "deutlich", es: "distinto", ru: "отличный" },
  { cz: "dynamický", en: "dynamic", de: "dynamisch", es: "dinámico", ru: "динамический" },
  { cz: "robustní, odolný", en: "robust", de: "robust, widerstandsfähig", es: "robusto, resistente", ru: "прочный, устойчивый" },
  { cz: "propracovaný", en: "elaborate", de: "ausgearbeitet", es: "elaborado", ru: "разработанный" },
  { cz: "zřejmý", en: "evident", de: "offensichtlich", es: "evidente", ru: "очевидный" },
  { cz: "explicitní", en: "explicit", de: "explizit", es: "explícito", ru: "явный" },
  { cz: "všestranný", en: "versatile", de: "vielseitig", es: "versátil", ru: "универсальный" },
  { cz: "základní", en: "fundamental", de: "grundlegend", es: "fundamental", ru: "фундаментальный" },
  { cz: "postupný", en: "gradual", de: "allmählich", es: "gradual", ru: "постепенный" },
  { cz: "implicitní", en: "implicit", de: "implizit", es: "implícito", ru: "неявный" },
  { cz: "inherentní", en: "inherent", de: "inhärent", es: "inherente", ru: "присущий" },
  { cz: "počáteční", en: "initial", de: "anfänglich", es: "inicial", ru: "начальный" },
  { cz: "inovativní", en: "innovative", de: "innovativ", es: "innovador", ru: "инновационный" },
  { cz: "nedílný", en: "integral", de: "integral", es: "integral", ru: "неотъемлемый" },
  { cz: "vnitřní", en: "internal", de: "intern", es: "interno", ru: "внутренний" },
  { cz: "minimální", en: "minimal", de: "minimal", es: "mínimo", ru: "минимальный" },
  { cz: "vzájemný", en: "mutual", de: "gegenseitig", es: "mutuo", ru: "взаимный" },
  { cz: "neutrální", en: "neutral", de: "neutral", es: "neutral", ru: "нейтральный" },
  { cz: "objektivní", en: "objective", de: "objektiv", es: "objetivo", ru: "объективный" },
  { cz: "zřejmý", en: "obvious", de: "offensichtlich", es: "obvio", ru: "очевидный" },
  { cz: "celkový", en: "overall", de: "gesamt", es: "general", ru: "общий" },
  { cz: "paralelní", en: "parallel", de: "parallel", es: "paralelo", ru: "параллельный" },
  { cz: "pasivní", en: "passive", de: "passiv", es: "pasivo", ru: "пассивный" },
  { cz: "potenciální", en: "potential", de: "potenziell", es: "potencial", ru: "потенциальный" },
  { cz: "přesný", en: "precise", de: "präzise", es: "preciso", ru: "точный" },
  { cz: "předběžný", en: "preliminary", de: "vorläufig", es: "preliminar", ru: "предварительный" },
  { cz: "primární", en: "primary", de: "primär", es: "primario", ru: "первичный" },
  { cz: "předchozí", en: "prior", de: "vorherig", es: "previo", ru: "предыдущий" },
  { cz: "úměrný", en: "proportional", de: "proportional", es: "proporcional", ru: "пропорциональный" },
  { cz: "náhodný", en: "random", de: "zufällig", es: "aleatorio", ru: "случайный" },
  { cz: "racionální", en: "rational", de: "rational", es: "racional", ru: "рациональный" },
  { cz: "relevantní, příhodný", en: "pertinent", de: "relevant, zutreffend", es: "pertinente", ru: "уместный" },
  { cz: "spolehlivý", en: "reliable", de: "zuverlässig", es: "fiable", ru: "надёжный" },
  { cz: "zbytkový", en: "residual", de: "restlich", es: "residual", ru: "остаточный" },
  { cz: "rigidní", en: "rigid", de: "starr", es: "rígido", ru: "жёсткий" },
  { cz: "významný", en: "significant", de: "bedeutend", es: "significativo", ru: "значительный" },
  { cz: "podobný", en: "similar", de: "ähnlich", es: "similar", ru: "похожий" },
  { cz: "stabilní", en: "stable", de: "stabil", es: "estable", ru: "стабильный" },
  { cz: "standardní", en: "standard", de: "standardmäßig", es: "estándar", ru: "стандартный" },
  { cz: "podstatný", en: "substantial", de: "wesentlich", es: "sustancial", ru: "существенный" },
  { cz: "dostatečný", en: "sufficient", de: "ausreichend", es: "suficiente", ru: "достаточный" },
  { cz: "technický", en: "technical", de: "technisch", es: "técnico", ru: "технический" },
  { cz: "teoretický", en: "theoretical", de: "theoretisch", es: "teórico", ru: "теоретический" },
  { cz: "typický", en: "typical", de: "typisch", es: "típico", ru: "типичный" },
  { cz: "konečný", en: "ultimate", de: "endgültig", es: "último", ru: "окончательный" },
  { cz: "základní (skrytý)", en: "underlying", de: "zugrunde liegend", es: "subyacente", ru: "лежащий в основе" },
  { cz: "jedinečný", en: "unique", de: "einzigartig", es: "único", ru: "уникальный" },
  { cz: "univerzální", en: "universal", de: "universell", es: "universal", ru: "универсальный" },
  { cz: "platný", en: "valid", de: "gültig", es: "válido", ru: "действительный" },
  { cz: "proměnný", en: "variable", de: "variabel", es: "variable", ru: "переменный" },
  { cz: "svislý", en: "vertical", de: "vertikal", es: "vertical", ru: "вертикальный" },
  { cz: "viditelný", en: "visible", de: "sichtbar", es: "visible", ru: "видимый" },
  { cz: "dobrovolný", en: "voluntary", de: "freiwillig", es: "voluntario", ru: "добровольный" },
  { cz: "rozšířený", en: "widespread", de: "weit verbreitet", es: "extendido", ru: "широко распространённый" },
  { cz: "hodnotný", en: "worthwhile", de: "lohnenswert", es: "valioso", ru: "стоящий" },
  { cz: "přístupný", en: "accessible", de: "zugänglich", es: "accesible", ru: "доступный" },
  { cz: "kompatibilní", en: "compatible", de: "kompatibel", es: "compatible", ru: "совместимый" },
  { cz: "komplexní", en: "comprehensive", de: "umfassend", es: "completo", ru: "комплексный" },
  { cz: "konstruktivní", en: "constructive", de: "konstruktiv", es: "constructivo", ru: "конструктивный" },
  { cz: "charakteristický", en: "distinctive", de: "charakteristisch", es: "distintivo", ru: "характерный" },
  { cz: "účinný", en: "effective", de: "wirksam", es: "efectivo", ru: "эффективный" },
  { cz: "efektivní", en: "efficient", de: "effizient", es: "eficiente", ru: "эффективный" },
  { cz: "nezbytný", en: "essential", de: "wesentlich", es: "esencial", ru: "необходимый" },
  { cz: "výslovný", en: "explicit", de: "ausdrücklich", es: "explícito", ru: "явный" },
  { cz: "flexibilní", en: "flexible", de: "flexibel", es: "flexible", ru: "гибкий" },
  { cz: "funkční", en: "functional", de: "funktional", es: "funcional", ru: "функциональный" },
  { cz: "logický", en: "logical", de: "logisch", es: "lógico", ru: "логический" },
  { cz: "praktický", en: "practical", de: "praktisch", es: "práctico", ru: "практический" },
  { cz: "relevantní", en: "relevant", de: "relevant", es: "relevante", ru: "релевантный" },
  { cz: "specifický", en: "specific", de: "spezifisch", es: "específico", ru: "специфический" }
];

const languages = [
  { code: "cz", name: "Česky" },
  { code: "en", name: "Anglicky" },
  { code: "de", name: "Německy" },
  { code: "es", name: "Španělsky" },
  { code: "ru", name: "Rusky" }
];

const languageCodes = languages.map((language) => language.code);
const defaultWords = words.map((word) => cloneWord(word));

const setSize = 10;
const groupSize = 100;
const groupCount = 20;
const orderKey = "multi-practice-word-order";
const indexKey = "multi-practice-word-index";
const groupKey = "multi-practice-word-group";
const dictionaryKey = "multi-practice-dictionary";

const board = document.querySelector("#board");
const completeMessage = document.querySelector("#complete");
const restartButton = document.querySelector("#restart");
const languageA = document.querySelector("#language-a");
const languageB = document.querySelector("#language-b");
const groupControls = document.querySelector("#group-controls");
const toggleEditorButton = document.querySelector("#toggle-editor");
const editorPanel = document.querySelector("#dictionary-editor");
const editorRows = document.querySelector("#dictionary-rows");
const editorTitle = document.querySelector("#editor-title");
const addWordButton = document.querySelector("#add-word");
const saveDictionaryButton = document.querySelector("#save-dictionary");
const closeEditorButton = document.querySelector("#close-editor");
const canEditDictionary = document.body.dataset.editor !== "off";

let selectedCards = [];
let matched = 0;
let locked = false;
let currentWords = [];
let activeWords = loadDictionary();
let selectedGroupIndex = getStoredGroupIndex();

const englishPronunciations = {
  I: "aj",
  as: "ez",
  his: "hiz",
  that: "dhet",
  he: "hí",
  was: "woz",
  for: "for",
  on: "on",
  are: "ár",
  with: "wid",
  they: "dhej",
  be: "bí",
  at: "et",
  one: "wan",
  have: "hev",
  this: "dhis",
  from: "from",
  by: "baj",
  hot: "hot",
  word: "wrd",
  but: "bat",
  what: "wot",
  some: "sam",
  is: "iz",
  it: "it",
  you: "jú",
  or: "ór",
  had: "hed",
  the: "dhə",
  of: "ov",
  to: "tú",
  and: "end",
  a: "ə",
  in: "in",
  we: "wí",
  can: "ken",
  out: "aut",
  do: "dú",
  time: "tajm",
  will: "wil",
  how: "hau",
  said: "sed",
  want: "wont",
  air: "ér",
  well: "wel",
  play: "plej",
  small: "smól",
  home: "houm",
  read: "ríd",
  hand: "hend",
  here: "hír",
  must: "mast",
  big: "big",
  high: "haj",
  why: "waj",
  ask: "ásk",
  need: "níd",
  house: "haus",
  again: "əgen",
  animal: "eniməl",
  mother: "madr",
  world: "wrld",
  father: "fádr",
  new: "njú",
  work: "wrk",
  take: "tejk",
  get: "get",
  place: "plejs",
  live: "liv",
  where: "wér",
  after: "áftr",
  back: "bek",
  little: "litl",
  man: "men",
  year: "jír",
  show: "šou",
  good: "gud",
  give: "giv",
  name: "nejm",
  through: "thrú",
  sentence: "sentəns",
  great: "grejt",
  think: "think",
  say: "sej",
  help: "help",
  before: "bifór",
  right: "rajt",
  boy: "boj",
  old: "ould",
  same: "sejm",
  she: "ší",
  there: "dhér",
  use: "júz",
  your: "jór",
  about: "əbaut",
  write: "rajt",
  would: "wud",
  like: "lajk",
  long: "long",
  make: "mejk",
  see: "sí",
  two: "tú",
  look: "luk",
  day: "dej",
  go: "gou",
  come: "kam",
  people: "pípl",
  know: "nou",
  water: "wótr",
  first: "frst",
  find: "fajnd",
  school: "skúl",
  learn: "lrn",
  food: "fúd",
  sun: "san",
  tree: "trí",
  hard: "hárd",
  start: "stárt",
  far: "fár",
  sea: "sí",
  left: "left",
  run: "ran",
  close: "klouz",
  night: "najt",
  life: "lajf",
  book: "buk",
  eat: "ít",
  room: "rúm",
  friend: "frend",
  fish: "fiš",
  mountain: "mauntən",
  stop: "stop",
  hear: "hír",
  watch: "woč",
  color: "kalər",
  face: "fejs",
  open: "oupən",
  white: "wajt",
  walk: "wók",
  paper: "pejpr",
  music: "mjuzik",
  river: "rivər",
  car: "kár",
  girl: "grl",
  red: "red",
  talk: "tók",
  dog: "dog",
  family: "feməli",
  song: "song",
  door: "dór",
  black: "blek",
  short: "šórt",
  wind: "wind",
  question: "kwesčən",
  street: "strít",
  blue: "blú",
  moon: "mún",
  laugh: "láf",
  snow: "snou",
  yes: "jes",
  language: "lengwidž",
  power: "paur",
  machine: "məšín",
  note: "nout",
  wait: "wejt",
  box: "boks",
  week: "wík",
  green: "grín",
  ocean: "oušən",
  free: "frí",
  minute: "minit",
  strong: "strong",
  best: "best",
  hour: "aur",
  five: "fajv",
  fast: "fest",
  sing: "sing",
  listen: "lisən",
  six: "siks",
  table: "tejbl",
  morning: "mórning",
  ten: "ten",
  road: "roud",
  map: "mep",
  rain: "rejn",
  cold: "kould",
  voice: "vojs",
  bed: "bed",
  brother: "bradr",
  egg: "eg",
  speak: "spík",
  ball: "ból",
  heart: "hárt",
  dance: "dens",
  sit: "sit",
  window: "windou",
  train: "trejn",
  sleep: "slíp",
  sky: "skaj",
  glass: "glás",
  grass: "grás",
  weather: "wedhr",
  month: "manth",
  happy: "hepi",
  flower: "flaur",
  office: "ofis",
  mouth: "mauth",
  clean: "klín",
  bad: "bed",
  brown: "braun",
  garden: "gárdn",
  son: "san",
  child: "čajld",
  milk: "milk",
  dress: "dres",
  cloud: "klaud",
  stone: "stoun",
  baby: "bejbi",
  cat: "ket",
  chair: "čér",
  doctor: "doktr",
  student: "stjúdnt",
  bread: "bred",
  market: "márkit",
  drink: "drink",
  apple: "epl",
  evening: "ívning",
  sell: "sel",
  wife: "wajf",
  shoe: "šú",
  noise: "nojz",
  yellow: "jelou"
};

function shuffle(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

function cloneWord(word) {
  return languageCodes.reduce((entry, language) => {
    entry[language] = word[language] ?? "";
    return entry;
  }, {});
}

function normalizeWord(word) {
  return languageCodes.reduce((entry, language) => {
    entry[language] = typeof word[language] === "string" ? word[language].trim() : "";
    return entry;
  }, {});
}

function isCompleteWord(word) {
  return languageCodes.every((language) => word[language].trim().length > 0);
}

function getActiveDictionary(wordsToFilter) {
  const normalizedWords = wordsToFilter.map((word) => normalizeWord(word)).slice(0, groupSize * groupCount);

  while (normalizedWords.length < groupSize * groupCount) {
    normalizedWords.push(cloneWord({}));
  }

  return normalizedWords;
}

function generatedNumberWord(number) {
  return {
    cz: czechNumber(number),
    en: englishNumber(number),
    de: germanNumber(number),
    es: spanishNumber(number),
    ru: russianNumber(number)
  };
}

function repairGeneratedNumberSlots(dictionary) {
  const hasOldShiftedDeletion = dictionary[200]?.en === "twelve"
    && !dictionary.slice(200, 300).some((word) => word.en === "eleven");

  if (!hasOldShiftedDeletion) {
    return dictionary;
  }

  const repairedDictionary = dictionary.map((word) => cloneWord(word));

  for (let wordIndex = 200; wordIndex < 1000; wordIndex += 1) {
    repairedDictionary[wordIndex] = generatedNumberWord(wordIndex - 189);
  }

  return repairedDictionary;
}

function applyPackageSlots(dictionary, packageWords, groupIndex) {
  const dictionaryWithPackage = dictionary.map((word) => cloneWord(word));
  const startIndex = groupIndex * groupSize;

  for (let index = 0; index < packageWords.length; index += 1) {
    dictionaryWithPackage[startIndex + index] = cloneWord(packageWords[index]);
  }

  return dictionaryWithPackage;
}

function applyProvidedPackages(dictionary) {
  return [
    { groupIndex: 10, words: package11Words },
    { groupIndex: 11, words: package12Words },
    { groupIndex: 12, words: package13Words },
    { groupIndex: 13, words: package14Words },
    { groupIndex: 14, words: package15Words },
    { groupIndex: 15, words: package16Words },
    { groupIndex: 16, words: package17Words },
    { groupIndex: 17, words: package18Words },
    { groupIndex: 18, words: package19Words },
    { groupIndex: 19, words: package20Words }
  ].reduce((currentDictionary, packageDefinition) => {
    return applyPackageSlots(currentDictionary, packageDefinition.words, packageDefinition.groupIndex);
  }, dictionary);
}

function loadDictionary() {
  try {
    const stored = JSON.parse(localStorage.getItem(dictionaryKey));

    if (Array.isArray(stored)) {
      const normalizedStoredWords = getActiveDictionary(stored);
      let storedWords = repairGeneratedNumberSlots(normalizedStoredWords);
      storedWords = applyProvidedPackages(storedWords);

      if (storedWords[200]?.en !== "eleven") {
        storedWords[200] = generatedNumberWord(11);
        localStorage.setItem(dictionaryKey, JSON.stringify(storedWords));
      } else if (JSON.stringify(storedWords) !== JSON.stringify(normalizedStoredWords)) {
        localStorage.setItem(dictionaryKey, JSON.stringify(storedWords));
      }

      return storedWords.length ? storedWords : getActiveDictionary(defaultWords);
    }
  } catch {
    // The built-in dictionary is used when saved edits are unavailable.
  }

  return applyProvidedPackages(repairGeneratedNumberSlots(getActiveDictionary(defaultWords)));
}

function saveDictionary() {
  activeWords = getActiveDictionary(activeWords);

  try {
    localStorage.setItem(dictionaryKey, JSON.stringify(activeWords));
  } catch {
    // The current session still keeps the edited dictionary when storage is unavailable.
  }

  renderGroupControls();
  renderEditor();
  resetGame();
}

function pronounceEnglish(text) {
  return englishPronunciations[text] ?? text
    .toLowerCase()
    .replace(/ght/g, "t")
    .replace(/ough/g, "ou")
    .replace(/tion/g, "šən")
    .replace(/sh/g, "š")
    .replace(/ch/g, "č")
    .replace(/th/g, "th")
    .replace(/ph/g, "f")
    .replace(/oo/g, "ú")
    .replace(/ee/g, "í")
    .replace(/ea/g, "í")
    .replace(/ai/g, "ej")
    .replace(/ay/g, "ej")
    .replace(/ow/g, "ou")
    .replace(/ou/g, "au")
    .replace(/qu/g, "kw")
    .replace(/c([eiy])/g, "s$1")
    .replace(/c/g, "k")
    .replace(/([a-z])e$/g, "$1");
}

function pronounceGerman(text) {
  return text
    .toLowerCase()
    .replace(/sch/g, "š")
    .replace(/tsch/g, "č")
    .replace(/ch/g, "ch")
    .replace(/ei/g, "aj")
    .replace(/ie/g, "í")
    .replace(/eu|äu/g, "oj")
    .replace(/ä/g, "e")
    .replace(/ö/g, "ö")
    .replace(/ü/g, "ü")
    .replace(/ß/g, "s")
    .replace(/w/g, "v")
    .replace(/v/g, "f")
    .replace(/z/g, "c");
}

function pronounceSpanish(text) {
  return text
    .toLowerCase()
    .replace(/ll/g, "j")
    .replace(/ñ/g, "ň")
    .replace(/qu/g, "k")
    .replace(/gue/g, "ge")
    .replace(/gui/g, "gi")
    .replace(/ce/g, "se")
    .replace(/ci/g, "si")
    .replace(/j/g, "ch")
    .replace(/v/g, "b")
    .replace(/h/g, "")
    .replace(/z/g, "s");
}

function pronounceRussian(text) {
  const map = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "je", ё: "jo", ж: "ž", з: "z", и: "i",
    й: "j", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
    у: "u", ф: "f", х: "ch", ц: "c", ч: "č", ш: "š", щ: "šč", ъ: "", ы: "y", ь: "",
    э: "e", ю: "ju", я: "ja"
  };

  return [...text.toLowerCase()].map((character) => map[character] ?? character).join("");
}

function getPronunciation(text, language) {
  if (language === "cz") {
    return "";
  }

  const pronunciations = {
    en: pronounceEnglish,
    de: pronounceGerman,
    es: pronounceSpanish,
    ru: pronounceRussian
  };

  return pronunciations[language](text);
}

function fillLanguageSelects() {
  const options = languages.map((language) => `<option value="${language.code}">${language.name}</option>`).join("");
  languageA.innerHTML = options;
  languageB.innerHTML = options;
  languageA.value = "cz";
  languageB.value = "en";
}

function normalizeLanguageSelection(changedSelect) {
  if (languageA.value !== languageB.value) {
    return;
  }

  const fallback = languages.find((language) => language.code !== changedSelect.value);

  if (changedSelect === languageA) {
    languageB.value = fallback.code;
  } else {
    languageA.value = fallback.code;
  }
}

function getGroupWords(groupIndex) {
  const startIndex = groupIndex * groupSize;
  return activeWords.slice(startIndex, startIndex + groupSize);
}

function getPlayableGroupWords(groupIndex) {
  return getGroupWords(groupIndex).filter(isCompleteWord);
}

function getStoredGroupIndex() {
  try {
    const storedGroupIndex = Number(localStorage.getItem(groupKey)) || 0;
    return storedGroupIndex >= 0 && storedGroupIndex < groupCount ? storedGroupIndex : 0;
  } catch {
    return 0;
  }
}

function saveGroupIndex(groupIndex) {
  try {
    localStorage.setItem(groupKey, String(groupIndex));
  } catch {
    // The game still works without saved group selection when browser storage is unavailable.
  }
}

function getGroupOrderKey() {
  return `${orderKey}-${selectedGroupIndex}`;
}

function getGroupIndexKey() {
  return `${indexKey}-${selectedGroupIndex}`;
}

function renderGroupControls() {
  groupControls.innerHTML = "";

  for (let index = 0; index < groupCount; index += 1) {
    const groupWords = getGroupWords(index);
    const playableCount = getPlayableGroupWords(index).length;
    const button = document.createElement("button");
    button.className = "group-button";
    button.type = "button";
    button.textContent = index + 1;
    button.title = playableCount
      ? `Skupina ${index + 1}: ${playableCount} slov`
      : `Skupina ${index + 1}: zatím bez slov`;
    button.setAttribute("aria-pressed", index === selectedGroupIndex ? "true" : "false");

    if (index === selectedGroupIndex) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      selectedGroupIndex = index;
      saveGroupIndex(selectedGroupIndex);
      renderGroupControls();
      renderEditor();
      resetGame();
    });

    groupControls.append(button);
  }
}

function createEditorInput(wordIndex, language) {
  const input = document.createElement("input");
  input.className = "editor-cell";
  input.value = activeWords[wordIndex]?.[language] ?? "";
  input.placeholder = languages.find((item) => item.code === language).name;
  input.dataset.wordIndex = wordIndex;
  input.dataset.language = language;

  input.addEventListener("input", () => {
    activeWords[wordIndex][language] = input.value;
  });

  return input;
}

function renderEditor() {
  if (editorPanel.hidden) {
    return;
  }

  const startIndex = selectedGroupIndex * groupSize;
  const groupWords = getGroupWords(selectedGroupIndex);
  editorTitle.textContent = `Slovník ${selectedGroupIndex + 1}`;
  addWordButton.disabled = !groupWords.some((word) => !isCompleteWord(word));
  addWordButton.title = addWordButton.disabled ? "Skupina je plná" : "Přidat slovíčko";
  editorRows.innerHTML = "";

  for (let index = 0; index < groupWords.length; index += 1) {
    const wordIndex = startIndex + index;
    const row = document.createElement("div");
    row.className = "editor-row";

    const number = document.createElement("div");
    number.className = "editor-cell editor-index";
    number.textContent = wordIndex + 1;
    row.append(number);

    for (const language of languageCodes) {
      row.append(createEditorInput(wordIndex, language));
    }

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-word";
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.title = "Smazat řádek";
    deleteButton.addEventListener("click", () => {
      activeWords[wordIndex] = cloneWord({});
      saveDictionary();
    });
    row.append(deleteButton);
    editorRows.append(row);
  }
}

function addWordToCurrentGroup() {
  const groupWords = getGroupWords(selectedGroupIndex);
  const emptyIndex = groupWords.findIndex((word) => !isCompleteWord(word));

  if (emptyIndex === -1) {
    return;
  }

  const insertIndex = selectedGroupIndex * groupSize + emptyIndex;
  const blankWord = {
    cz: "nové slovo",
    en: "new word",
    de: "neues Wort",
    es: "palabra nueva",
    ru: "новое слово"
  };

  activeWords[insertIndex] = blankWord;
  try {
    localStorage.removeItem(getGroupOrderKey());
    localStorage.removeItem(getGroupIndexKey());
  } catch {
    // The next game can still continue with a fresh in-memory order.
  }
  renderGroupControls();
  renderEditor();
}

function getStoredOrder() {
  const groupWords = getPlayableGroupWords(selectedGroupIndex);

  try {
    const stored = JSON.parse(localStorage.getItem(getGroupOrderKey()));
    const isValidOrder = Array.isArray(stored)
      && stored.length === groupWords.length
      && stored.every((index) => Number.isInteger(index) && index >= 0 && index < groupWords.length);

    return isValidOrder ? stored : null;
  } catch {
    return null;
  }
}

function getStoredIndex() {
  try {
    return Number(localStorage.getItem(getGroupIndexKey())) || 0;
  } catch {
    return 0;
  }
}

function saveProgress(order, nextIndex) {
  try {
    localStorage.setItem(getGroupOrderKey(), JSON.stringify(order));
    localStorage.setItem(getGroupIndexKey(), String(nextIndex));
  } catch {
    // The game still works without saved rotation when browser storage is unavailable.
  }
}

function getNextWordSet() {
  const groupWords = getPlayableGroupWords(selectedGroupIndex);
  let order = getStoredOrder() ?? shuffle(groupWords.map((_, index) => index));
  let startIndex = getStoredIndex();

  if (startIndex >= order.length) {
    order = shuffle(groupWords.map((_, index) => index));
    startIndex = 0;
  }

  const selection = order.slice(startIndex, startIndex + setSize).map((index) => groupWords[index]);
  const nextIndex = startIndex + setSize;
  saveProgress(order, nextIndex);

  return selection;
}

function createCards() {
  const firstLanguage = languageA.value;
  const secondLanguage = languageB.value;

  return shuffle(currentWords.flatMap((word, index) => [
    {
      pairId: index,
      label: word[firstLanguage],
      pronunciation: getPronunciation(word[firstLanguage], firstLanguage),
      language: firstLanguage
    },
    {
      pairId: index,
      label: word[secondLanguage],
      pronunciation: getPronunciation(word[secondLanguage], secondLanguage),
      language: secondLanguage
    }
  ]));
}

function renderBoard() {
  selectedCards = [];
  matched = 0;
  locked = false;
  completeMessage.hidden = true;
  board.innerHTML = "";

  for (const card of createCards()) {
    const button = document.createElement("button");
    button.className = "card";
    button.type = "button";
    button.dataset.pairId = card.pairId;
    button.dataset.language = card.language;

    const word = document.createElement("span");
    word.className = "word";
    word.textContent = card.label;
    button.append(word);

    if (card.pronunciation) {
      const pronunciation = document.createElement("span");
      pronunciation.className = "pronunciation";
      pronunciation.textContent = card.pronunciation;
      button.append(pronunciation);
    }

    button.addEventListener("click", () => handleCardClick(button));
    board.append(button);
  }
}

function resetGame() {
  currentWords = getNextWordSet();
  renderBoard();
}

function handleCardClick(card) {
  if (locked || card.classList.contains("selected") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("selected");
  selectedCards.push(card);

  if (selectedCards.length === 2) {
    checkSelectedPair();
  }
}

function checkSelectedPair() {
  locked = true;

  const [first, second] = selectedCards;
  const isPair = first.dataset.pairId === second.dataset.pairId && first.dataset.language !== second.dataset.language;

  if (isPair) {
    setTimeout(() => {
      first.classList.add("matched");
      second.classList.add("matched");
      first.classList.remove("selected");
      second.classList.remove("selected");
      matched += 1;
      selectedCards = [];
      locked = false;

      if (matched === currentWords.length) {
        completeMessage.hidden = false;
      }
    }, 260);

    return;
  }

  first.classList.add("wrong");
  second.classList.add("wrong");

  setTimeout(() => {
    first.classList.remove("selected", "wrong");
    second.classList.remove("selected", "wrong");
    selectedCards = [];
    locked = false;
  }, 520);
}

fillLanguageSelects();
renderGroupControls();
if (canEditDictionary) {
  toggleEditorButton.addEventListener("click", () => {
    editorPanel.hidden = !editorPanel.hidden;
    toggleEditorButton.classList.toggle("primary", !editorPanel.hidden);
    renderEditor();
  });
  closeEditorButton.addEventListener("click", () => {
    editorPanel.hidden = true;
    toggleEditorButton.classList.remove("primary");
  });
  addWordButton.addEventListener("click", addWordToCurrentGroup);
  saveDictionaryButton.addEventListener("click", saveDictionary);
} else {
  toggleEditorButton.hidden = true;
  editorPanel.hidden = true;
}
languageA.addEventListener("change", () => {
  normalizeLanguageSelection(languageA);
  renderBoard();
});
languageB.addEventListener("change", () => {
  normalizeLanguageSelection(languageB);
  renderBoard();
});
restartButton.addEventListener("click", resetGame);
resetGame();
