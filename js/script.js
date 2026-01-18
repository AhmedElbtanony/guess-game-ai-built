// قائمة الكلمات
const words = [
  "acid",
  "arch",
  "bake",
  "bark",
  "bird",
  "blue",
  "bush",
  "cake",
  "calm",
  "card",
  "cave",
  "clay",
  "coat",
  "cold",
  "dark",
  "dear",
  "desk",
  "dive",
  "dust",
  "each",
  "earn",
  "east",
  "easy",
  "edge",
  "face",
  "fact",
  "fail",
  "fair",
  "fall",
  "farm",
  "fast",
  "fear",
  "feel",
  "fire",
  "fish",
  "five",
  "flag",
  "flat",
  "flee",
  "flew",
  "flow",
  "fold",
  "folk",
  "food",
  "fool",
  "foot",
  "form",
  "fort",
  "foul",
  "fuel",
  "full",
  "gain",
  "game",
  "gate",
  "gave",
  "gear",
  "gift",
  "girl",
  "give",
  "glad",
  "plan",
  "play",
  "goal",
  "goat",
  "gold",
  "golf",
  "gone",
  "good",
  "grab",
  "gray",
  "grow",
  "gulf",
  "hair",
  "half",
  "hall",
  "hand",
  "hang",
  "hard",
  "harm",
  "hate",
  "have",
  "head",
  "hear",
  "heat",
  "held",
  "help",
  "here",
  "high",
  "hill",
  "hint",
  "hire",
  "hold",
  "hole",
  "holy",
  "home",
  "hood",
  "hope",
  "horn",
  "hour",
  "huge",
  "hung",
  "hunt",
  "hurt",
  "idea",
  "iron",
  "item",
  "jail",
  "joke",
  "join",
  "jump",
  "june",
  "junk",
  "jury",
  "just",
  "keen",
  "keep",
  "kept",
  "kick",
  "kill",
  "kind",
  "king",
  "kiss",
  "knee",
  "knew",
  "know",
  "lack",
  "lady",
  "laid",
  "lake",
  "land",
  "lane",
  "last",
  "late",
  "lead",
  "leaf",
  "lean",
  "leap",
  "left",
  "lend",
  "lens",
  "less",
  "life",
  "lift",
  "like",
  "line",
  "link",
  "lion",
  "list",
  "live",
  "load",
  "loan",
  "lock",
  "long",
  "look",
  "lord",
  "lose",
  "loss",
  "lost",
  "loud",
  "love",
  "luck",
  "made",
  "maid",
  "mail",
  "main",
  "make",
  "male",
  "mall",
  "mark",
  "mass",
  "mast",
  "meal",
  "mean",
  "meat",
  "meet",
  "menu",
  "mess",
  "mice",
  "mild",
  "mile",
  "milk",
  "mill",
  "mind",
  "mint",
  "miss",
  "mode",
  "mood",
  "moon",
  "more",
  "most",
  "moth",
  "move",
  "much",
  "mule",
  "must",
  "name",
  "navy",
  "near",
  "neck",
  "need",
  "nest",
  "news",
  "next",
  "nice",
  "nine",
  "node",
  "nose",
  "note",
  "noun",
  "obey",
  "odds",
  "once",
  "only",
  "open",
  "oral",
  "oval",
  "oven",
  "over",
  "pace",
  "pack",
  "page",
  "paid",
  "pain",
  "pair",
  "pale",
  "palm",
  "pane",
  "park",
  "part",
  "pass",
  "past",
  "path",
  "peak",
  "pear",
  "peel",
  "peer",
  "pest",
  "pick",
  "pile",
  "pill",
  "pink",
  "pipe",
  "plan",
  "play",
  "plea",
  "plot",
  "plug",
  "poem",
  "poet",
  "pole",
  "pond",
  "pony",
  "pool",
  "poor",
  "pope",
  "pork",
  "port",
  "pose",
  "post",
  "pour",
  "pray",
  "prep",
  "prey",
  "prod",
  "prom",
  "pull",
  "pump",
  "punk",
  "pure",
  "push",
  "quit",
  "quiz",
  "race",
  "rack",
  "rage",
  "raid",
  "rail",
  "rain",
  "rake",
  "ramp",
  "rank",
  "rare",
  "rate",
  "rays",
  "read",
  "real",
  "reap",
  "rear",
  "rely",
  "rent",
  "rest",
  "rice",
  "rich",
  "ride",
  "ring",
  "rise",
  "risk",
  "road",
  "roam",
  "roar",
  "robe",
  "rock",
  "rode",
  "role",
  "roll",
  "rome",
  "roof",
  "room",
  "root",
  "rope",
  "rose",
  "rote",
  "rude",
  "ruin",
  "rule",
  "rush",
  "rust",
  "safe",
  "sage",
  "said",
  "sail",
  "sake",
  "sale",
  "salt",
  "same",
  "sand",
  "sane",
  "save",
  "seal",
  "seam",
  "seat",
  "seed",
  "seek",
  "seem",
  "seen",
  "self",
  "sell",
  "send",
  "sent",
  "sept",
  "ship",
  "shop",
  "shot",
  "show",
  "shut",
  "sick",
  "side",
  "sign",
  "silk",
  "sing",
  "sink",
  "site",
  "size",
  "skip",
  "sled",
  "slid",
  "slim",
  "slip",
  "slow",
  "snow",
  "soap",
  "soar",
  "sock",
  "soft",
  "soil",
  "sold",
  "sole",
  "some",
  "song",
  "soon",
  "sore",
  "sort",
  "soul",
  "soup",
  "span",
  "spec",
  "spin",
  "spot",
  "star",
  "stay",
  "stem",
  "step",
  "stew",
  "stop",
  "such",
  "suit",
  "sure",
  "swan",
  "swap",
  "swim",
  "tail",
  "take",
  "tale",
  "talk",
  "tall",
  "tank",
  "tape",
  "task",
  "team",
  "tear",
  "tell",
  "tend",
  "tent",
  "term",
  "test",
  "text",
  "than",
  "that",
  "thee",
  "them",
  "then",
  "they",
  "thin",
  "this",
  "thou",
  "thus",
  "tick",
  "tide",
  "tied",
  "tier",
  "ties",
  "tile",
  "till",
  "tilt",
  "time",
  "tiny",
  "tire",
  "toad",
  "toes",
  "tofu",
  "told",
  "tone",
  "took",
  "tool",
  "tops",
  "torn",
  "toss",
  "tour",
  "town",
  "trap",
  "tray",
  "tree",
  "trek",
  "trip",
  "trot",
  "true",
  "tube",
  "tuck",
  "tune",
  "turf",
  "turn",
  "twin",
  "type",
  "ugly",
  "unit",
  "upon",
  "used",
  "user",
  "vain",
  "vast",
  "veal",
  "veil",
  "vein",
  "verb",
  "very",
  "vice",
  "view",
  "vine",
  "visa",
  "void",
  "vote",
  "wage",
  "wait",
  "wake",
  "walk",
  "wall",
  "want",
  "ward",
  "warm",
  "warn",
  "wary",
  "wash",
  "wasp",
  "wave",
  "weak",
  "wear",
  "week",
  "well",
  "went",
  "were",
  "west",
  "what",
  "when",
  "whey",
  "whim",
  "whip",
  "whom",
  "wick",
  "wide",
  "wife",
  "wild",
  "will",
  "wilt",
  "wind",
  "wine",
  "wing",
  "wink",
  "wise",
  "wish",
  "with",
  "woke",
  "wolf",
  "womb",
  "wont",
  "wood",
  "wool",
  "word",
  "wore",
  "work",
  "worm",
  "worn",
  "wrap",
  "yard",
  "yarn",
  "yawn",
  "year",
  "yell",
  "zero",
  "zest",
  "zinc",
  "zone",
  "zoom"
];

// متغيرات اللعبة
let secretWord = '';
let attempts = [];
let currentAttemptIndex = 0;
let currentAttempt = '';
let gameOver = false;
const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 4;

// تهيئة اللعبة
function initGame() {
  secretWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
  attempts = Array(MAX_ATTEMPTS).fill('');
  currentAttemptIndex = 0;
  currentAttempt = '';
  gameOver = false;
  
  renderAttempts();
  updateInputDisplay();
  clearResultMessage();
  
  console.log('Secret word:', secretWord); // للاختبار
}

// إنشاء أزرار الأبجدية
function createAlphabetButtons() {
  // تم حذف الدالة - الإدخال من لوحة المفاتيح فقط
}

// تخمين حرف
function guessLetter(letter) {
  if (gameOver || currentAttempt.length >= WORD_LENGTH) return;
  
  currentAttempt += letter;
  updateInputDisplay();
  
  // إذا اكتملت الكلمة (4 أحرف)
  if (currentAttempt.length === WORD_LENGTH) {
    handleAttemptSubmit();
  }
}

// حذف آخر حرف
function deleteLetter() {
  if (gameOver || currentAttempt.length === 0) return;
  
  currentAttempt = currentAttempt.slice(0, -1);
  updateInputDisplay();
}

// معالجة محاولة مكتملة
function handleAttemptSubmit() {
  const guess = currentAttempt;
  attempts[currentAttemptIndex] = guess;
  
  // التحقق من الفوز
  if (guess === secretWord) {
    gameOver = true;
    const attemptsUsed = currentAttemptIndex + 1;
    showResultMessage(`You Won! Attempts used: ${attemptsUsed}/6`, 'show');
    disableAllButtons();
  } else if (currentAttemptIndex === MAX_ATTEMPTS - 1) {
    // آخر محاولة وخسرت
    gameOver = true;
    showResultMessage(`Game Over! The word is: ${secretWord}`, 'error');
    disableAllButtons();
  } else {
    // محاولة غير صحيحة، انتقل للمحاولة التالية
    currentAttemptIndex++;
    currentAttempt = '';
    updateInputDisplay();
  }
  
  renderAttempts();
}

// تعطيل جميع الأزرار
function disableAllButtons() {
  const buttons = document.querySelectorAll('.letter-btn');
  buttons.forEach(btn => btn.disabled = true);
}

// عرض رسالة النتيجة
function showResultMessage(message, type) {
  const messageElement = document.getElementById('resultMessage');
  messageElement.textContent = message;
  messageElement.className = `result-message ${type}`;
}

// مسح رسالة النتيجة
function clearResultMessage() {
  const messageElement = document.getElementById('resultMessage');
  messageElement.textContent = '';
  messageElement.className = 'result-message';
}

// تحديث عرض الإدخال
function updateInputDisplay() {
  const inputDisplay = document.getElementById('currentInput');
  inputDisplay.innerHTML = '';
  
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letterDiv = document.createElement('div');
    letterDiv.className = 'input-letter';
    letterDiv.textContent = currentAttempt[i] || '';
    inputDisplay.appendChild(letterDiv);
  }
}

// رسم المحاولات
function renderAttempts() {
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const preview = document.getElementById(`preview-${i + 1}`);
    preview.innerHTML = '';
    
    if (attempts[i]) {
      const guess = attempts[i];
      for (let j = 0; j < WORD_LENGTH; j++) {
        const letterBox = document.createElement('div');
        letterBox.className = 'letter-box';
        letterBox.textContent = guess[j];
        
        if (j < guess.length) {
          if (guess[j] === secretWord[j]) {
            letterBox.classList.add('correct');
          } else if (secretWord.includes(guess[j])) {
            letterBox.classList.add('wrong-place');
          } else {
            letterBox.classList.add('wrong');
          }
        }
        
        preview.appendChild(letterBox);
      }
    } else {
      // صفوف فارغة
      for (let j = 0; j < WORD_LENGTH; j++) {
        const letterBox = document.createElement('div');
        letterBox.className = 'letter-box empty';
        preview.appendChild(letterBox);
      }
    }
  }
}

// معالجات الأحداث
document.getElementById('checkWordBtn').addEventListener('click', () => {
  if (gameOver) {
    // لعبة جديدة
    initGame();
  } else if (currentAttempt.length === WORD_LENGTH) {
    // التحقق من الكلمة
    handleAttemptSubmit();
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  initGame();
});

// دعم لوحة المفاتيح
document.addEventListener('keydown', (event) => {
  if (gameOver) return;
  
  // التعامل مع مفتاح Backspace
  if (event.key === 'Backspace') {
    event.preventDefault();
    deleteLetter();
    return;
  }
  
  // التعامل مع الحروف الأبجدية
  const letter = event.key.toUpperCase();
  if (/^[A-Z]$/.test(letter)) {
    if (currentAttempt.length < WORD_LENGTH) {
      guessLetter(letter);
    }
  }
});

// بدء اللعبة
initGame();
