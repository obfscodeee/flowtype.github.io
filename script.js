'use strict';

const GITHUB = {
  owner: 'obfscodeee',
  repo: 'flowtype.github.io',
  giscusRepoId: '',
  giscusCategory: 'General',
  giscusCategoryId: ''
};

const WORDS = {
  ru: 'время человек работа слово жизнь день рука глаз дом мир город вода земля голова друг ночь свет страна дело путь книга мысль вопрос ответ часть место сила имя тишина ветер огонь река лес окно дорога утро вечер школа музыка память сон цвет звук слой ключ точка линия форма проект код экран быстро просто всегда иногда внимание движение скорость ритм навык печать буква строка клавиша шрифт задача смысл идея система логика поиск файл сеть сервер кнопка стиль тема модуль успех опыт шаг метод план цель тест итог уровень поток текст'.split(' '),
  en: 'time people work word life day hand eye home world city water earth head friend night light country way book thought answer part place power name silence wind fire river forest window road morning evening school music memory dream color sound layer key point line shape project code screen quickly simply always often focus motion speed rhythm skill typing letter keyboard task logic system search file style theme test score level flow text idea plan step goal value state'.split(' ')
};

const QUOTES = {
  ru: {
    short: [
      'Тише едешь — дальше будешь.',
      'Повторение — мать учения.',
      'Точность важнее скорости, скорость придёт сама.',
      'Маленький шаг каждый день меняет всё.'
    ],
    medium: [
      'Лучше один раз увидеть, чем сто раз услышать. Знание становится силой только тогда, когда его применяют на практике.',
      'Молодость — как тарелка, полная сластей. Люди сентиментальные уверяют, что хотели бы вернуться в то простое чистое состояние.',
      'Хороший ритм печати рождается не из спешки, а из спокойного внимания к каждому слову и уверенности в движении пальцев.'
    ],
    long: [
      'Быстрая печать — это не просто навык, это способ мыслить быстрее, чем слова успевают появляться в голове. Чем меньше внимания уходит на поиск клавиш, тем больше его остаётся на смысл написанного, и тем легче превращать идеи в текст.',
      'Надёжный код складывается из десятков аккуратных решений. Каждая строка — это обещание следующему разработчику, а привычка держать слово превращает учебный эксперимент в проект, которым хочется гордиться.'
    ]
  },
  en: {
    short: [
      'Practice makes perfect.',
      'Simplicity is the soul of efficiency.',
      'Accuracy builds speed over time.',
      'Small daily progress beats rare bursts.'
    ],
    medium: [
      'The best way to predict the future is to invent it. Small steps repeated every day will always beat a single great effort.',
      'Fast typing is not just a skill, it is a way of thinking faster than the words can appear in your head.',
      'Smooth typing comes from relaxed rhythm rather than haste. Focus on clean keystrokes and speed will follow naturally.'
    ],
    long: [
      'Good software is built from many small decisions. Each line of code is a tiny promise to the next person who reads it, and the habit of keeping those promises is what separates a quick experiment from a project that lasts for years.',
      'Learning to type without looking at the keyboard frees your mind from mechanical friction. Once your fingers know every key by muscle memory, writing code and prose feels almost as direct as thinking out loud.'
    ]
  }
};

const T = {
  ru: {
    punct: '@ знаки',
    nums: '# числа',
    time: '◷ время',
    words: 'A слова',
    quote: '❝ цитата',
    all: 'все',
    short: 'короткие',
    medium: 'средние',
    long: 'длинные',
    h1: '— перезапуск',
    h2: '— настройки',
    test: 'тест',
    hist: 'история',
    reviews: 'отзывы',
    sett: 'настройки',
    settings: 'Настройки',
    theme: 'Тема',
    font: 'Шрифт',
    sound: 'Звук ввода',
    soundErr: 'Звук ошибок',
    done: 'Готово',
    closeAria: 'Закрыть настройки',
    clear: 'очистить историю',
    shadow: 'тёмная',
    light: 'светлая',
    ocean: 'океан',
    empty: 'Пока нет результатов',
    type: 'режим',
    time2: 'время',
    chars: 'символы',
    chartTitle: 'Скорость печати',
    chartEmpty: 'Результаты появятся после теста',
    historyTitle: 'История результатов',
    reviewFromResult: '★ оставить отзыв',
    backToTest: '← вернуться к печати',
    reviewsTitle: 'Отзывы о FlowType',
    reviewsSub: 'Реальные отзывы пользователей из GitHub Discussions',
    avgRating: 'рейтинг',
    totalReviews: 'отзывов',
    writeReview: 'Написать отзыв',
    yourRating: 'Оценка',
    attachResult: 'Прикрепить результат',
    attachNone: 'Пройдите тест, чтобы прикрепить WPM',
    reviewPlaceholder: 'Поделитесь впечатлением о тренажёре...',
    submitDiscussion: 'Опубликовать в Discussions',
    submitIssue: 'Через GitHub Issue',
    reviewHint: 'Текст скопируется в буфер и откроется GitHub — отзыв сохранится под вашим профилем.',
    giscusTitle: 'Или оставьте комментарий прямо здесь',
    filterAll: 'Все',
    filterFive: '5 ★',
    filterWpm: 'С WPM',
    reviewsLoading: 'Загрузка отзывов с GitHub...',
    reviewsEmpty: 'Отзывов на GitHub пока нет — напишите первый слева, и он сразу сохранится в репозитории.',
    reviewsError: 'Не удалось загрузить отзывы с GitHub. Попробуйте обновить или откройте GitHub напрямую.',
    reviewsRateLimit: 'Превышен лимит запросов GitHub API (60/час). Попробуйте чуть позже или откройте GitHub.',
    openOnGithub: 'Открыть на GitHub ↗',
    copiedAndOpened: 'Текст скопирован! Подтвердите публикацию на открывшейся вкладке GitHub.',
    openedGithub: 'Открыта форма публикации на GitHub.',
    enterReviewText: 'Напишите текст отзыва перед отправкой.',
    reviewsUpdated: 'Отзывы обновлены с GitHub',
    historyCleared: 'История очищена',
    refreshTitle: 'Обновить отзывы с GitHub',
    langLabel: 'Русский',
    langTitle: 'Сменить язык'
  },
  en: {
    punct: '@ punctuation',
    nums: '# numbers',
    time: '◷ time',
    words: 'A words',
    quote: '❝ quote',
    all: 'all',
    short: 'short',
    medium: 'medium',
    long: 'long',
    h1: '— restart',
    h2: '— settings',
    test: 'test',
    hist: 'history',
    reviews: 'reviews',
    sett: 'settings',
    settings: 'Settings',
    theme: 'Theme',
    font: 'Font',
    sound: 'Key sound',
    soundErr: 'Error sound',
    done: 'Done',
    closeAria: 'Close settings',
    clear: 'clear history',
    shadow: 'dark',
    light: 'light',
    ocean: 'ocean',
    empty: 'No results yet',
    type: 'test type',
    time2: 'time',
    chars: 'characters',
    chartTitle: 'Typing speed',
    chartEmpty: 'Results will appear after a test',
    historyTitle: 'History',
    reviewFromResult: '★ leave a review',
    backToTest: '← back to typing',
    reviewsTitle: 'FlowType Reviews',
    reviewsSub: 'Real user reviews parsed from GitHub Discussions',
    avgRating: 'rating',
    totalReviews: 'reviews',
    writeReview: 'Write a review',
    yourRating: 'Rating',
    attachResult: 'Attach last result',
    attachNone: 'Finish a test to attach WPM',
    reviewPlaceholder: 'Share your thoughts about FlowType...',
    submitDiscussion: 'Publish to Discussions',
    submitIssue: 'Via GitHub Issue',
    reviewHint: 'Text will be copied to clipboard and GitHub will open so your review is saved under your account.',
    giscusTitle: 'Or comment directly below',
    filterAll: 'All',
    filterFive: '5 ★',
    filterWpm: 'With WPM',
    reviewsLoading: 'Loading reviews from GitHub...',
    reviewsEmpty: 'No reviews on GitHub yet — write the first one on the left to save it to the repository.',
    reviewsError: 'Could not load reviews from GitHub. Try refreshing or open GitHub directly.',
    reviewsRateLimit: 'GitHub API rate limit reached (60/hr). Try again shortly or view on GitHub.',
    openOnGithub: 'Open on GitHub ↗',
    copiedAndOpened: 'Review copied! Confirm publishing on the opened GitHub tab.',
    openedGithub: 'Opened GitHub publishing form.',
    enterReviewText: 'Please write a review before submitting.',
    reviewsUpdated: 'Reviews refreshed from GitHub',
    historyCleared: 'History cleared',
    refreshTitle: 'Refresh reviews from GitHub',
    langLabel: 'English',
    langTitle: 'Switch language'
  }
};

const OPTIONS = {
  time: [5, 15, 30, 60, 120],
  words: [10, 25, 50, 100],
  quote: ['all', 'short', 'medium', 'long']
};

const THEME_COLORS = {
  shadow: '#000000',
  light: '#efece6',
  ocean: '#1a1b26'
};

const DEFAULTS = {
  lang: 'ru',
  mode: 'time',
  time: 30,
  words: 25,
  quote: 'all',
  punct: false,
  nums: false,
  theme: 'shadow',
  font: "'Comfortaa'",
  sound: 'lofi',
  soundErr: 'thump'
};

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const cfg = {
  ...DEFAULTS,
  ...load('ft_settings_v4', {})
};

let history = load('ft_history_v4', []);
if (!Array.isArray(history)) history = [];

const saveCfg = () => {
  try {
    localStorage.setItem('ft_settings_v4', JSON.stringify(cfg));
  } catch {}
};

const $ = id => document.getElementById(id);
const tr = key => (T[cfg.lang] && T[cfg.lang][key]) || T.ru[key] || key;

let toastTimer = null;

function showToast(message, isError = false) {
  const toast = $('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle('err', Boolean(isError));
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

let audio = null;
let noiseBuffer = null;
let pianoStep = 0;

function initAudio() {
  if (!audio) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audio = new AudioContextClass();
  }
  if (audio.state === 'suspended') {
    audio.resume().catch(() => {});
  }
}

function getNoiseBuffer() {
  if (!audio) return null;
  if (!noiseBuffer) {
    const length = Math.floor(audio.sampleRate * 0.12);
    noiseBuffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  return noiseBuffer;
}

function playTone(freq, duration, type, volume, endMultiplier, delay = 0) {
  initAudio();
  if (!audio) return;

  const now = audio.currentTime + delay;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, now);
  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(1, freq * endMultiplier),
    now + duration
  );

  gain.gain.setValueAtTime(Math.max(0.0001, volume), now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.start(now);
  oscillator.stop(now + duration);
}

function playNoise(duration, filterType, freq, q, volume, delay = 0) {
  initAudio();
  if (!audio) return;
  const buffer = getNoiseBuffer();
  if (!buffer) return;

  const now = audio.currentTime + delay;
  const source = audio.createBufferSource();
  source.buffer = buffer;

  const filter = audio.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freq, now);
  filter.Q.setValueAtTime(q, now);

  const gain = audio.createGain();
  gain.gain.setValueAtTime(Math.max(0.0001, volume), now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);

  source.start(now);
  source.stop(now + duration);
}

function playKeySound() {
  if (cfg.sound === 'off') return;

  if (cfg.sound === 'thock') {
    playTone(140, 0.065, 'triangle', 0.085, 0.42);
    playNoise(0.04, 'lowpass', 720, 1.4, 0.06);
    return;
  }

  if (cfg.sound === 'cherry') {
    playTone(1850, 0.018, 'triangle', 0.045, 0.6);
    playNoise(0.02, 'bandpass', 3200, 2.2, 0.07);
    playTone(170, 0.045, 'sine', 0.05, 0.55, 0.008);
    return;
  }

  if (cfg.sound === 'cream') {
    playTone(195, 0.055, 'sine', 0.07, 0.52);
    playNoise(0.032, 'lowpass', 1100, 1.0, 0.04);
    return;
  }

  if (cfg.sound === 'topre') {
    playTone(135, 0.075, 'sine', 0.09, 0.55);
    playNoise(0.045, 'lowpass', 480, 1.2, 0.055);
    return;
  }

  if (cfg.sound === 'piano') {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    const note = scale[pianoStep % scale.length];
    pianoStep++;
    playTone(note, 0.14, 'sine', 0.065, 0.99);
    playTone(note * 2, 0.09, 'triangle', 0.018, 0.99);
    return;
  }

  if (cfg.sound === 'rain') {
    const pitch = 860 + Math.random() * 320;
    playTone(pitch, 0.055, 'sine', 0.045, 1.45);
    return;
  }

  if (cfg.sound === 'typewriter') {
    playTone(900, 0.028, 'square', 0.04, 0.5);
    playNoise(0.025, 'bandpass', 2400, 1.8, 0.06);
    return;
  }

  const sounds = {
    lofi: [240, 0.11, 'sine', 0.08, 0.7],
    wood: [420, 0.05, 'triangle', 0.05, 0.7],
    click: [1250, 0.025, 'triangle', 0.04, 0.7],
    retro: [520, 0.04, 'sawtooth', 0.03, 0.7],
    bubble: [350, 0.07, 'sine', 0.07, 1.3],
    soft: [180, 0.1, 'sine', 0.06, 0.8],
    pop: [600, 0.04, 'triangle', 0.06, 0.4],
    beep: [880, 0.04, 'square', 0.03, 1.0],
    marimba: [523.25, 0.08, 'sine', 0.07, 0.6],
    glass: [1400, 0.03, 'sine', 0.04, 0.2]
  };

  const sound = sounds[cfg.sound] || sounds.lofi;
  playTone(...sound);
}

function playErrorSound() {
  if (cfg.soundErr === 'off') return;

  if (cfg.soundErr === 'buzz') {
    playTone(140, 0.09, 'sawtooth', 0.045, 0.75);
    playTone(105, 0.09, 'sawtooth', 0.04, 0.8, 0.02);
    return;
  }

  if (cfg.soundErr === 'clang') {
    playTone(480, 0.08, 'triangle', 0.055, 0.65);
    playTone(337, 0.09, 'square', 0.03, 0.6, 0.01);
    return;
  }

  if (cfg.soundErr === 'glitch') {
    playTone(520, 0.035, 'square', 0.035, 0.4);
    playTone(210, 0.045, 'sawtooth', 0.04, 0.5, 0.03);
    return;
  }

  const sounds = {
    thump: [130, 0.12, 'sine', 0.08, 0.45],
    beep: [380, 0.05, 'square', 0.04, 0.45],
    pop: [220, 0.08, 'triangle', 0.07, 0.45],
    double: [150, 0.1, 'sawtooth', 0.05, 0.3],
    low: [90, 0.15, 'sine', 0.1, 0.6],
    wood: [260, 0.06, 'triangle', 0.06, 0.5]
  };

  const sound = sounds[cfg.soundErr] || sounds.thump;
  playTone(...sound);
}

const rnd = n => Math.floor(Math.random() * n);

function decorate(array) {
  if (cfg.nums) {
    array = array.map(word => (Math.random() < 0.12 ? String(10 + rnd(9000)) : word));
  }

  if (!cfg.punct) return array;

  let capitalize = true;

  return array.map(word => {
    if (!word || /^\d+$/.test(word)) return word;

    if (capitalize) {
      word = word[0].toUpperCase() + word.slice(1);
      capitalize = false;
    }

    const random = Math.random();

    if (random < 0.08) {
      word += '.';
      capitalize = true;
    } else if (random < 0.16) {
      word += ',';
    } else if (random < 0.19) {
      word += '?';
      capitalize = true;
    }

    return word;
  });
}

function generateWordBatch(count, prevWord = '') {
  const list = WORDS[cfg.lang];
  const output = [];
  let last = prevWord;

  while (output.length < count) {
    const word = list[rnd(list.length)];
    if (word !== last) {
      output.push(word);
      last = word;
    }
  }

  return decorate(output);
}

function makeWords() {
  if (cfg.mode === 'quote') {
    const quoteSet = QUOTES[cfg.lang];
    const pool = cfg.quote === 'all'
      ? [...quoteSet.short, ...quoteSet.medium, ...quoteSet.long]
      : quoteSet[cfg.quote];

    return pool[rnd(pool.length)].split(' ');
  }

  const count = cfg.mode === 'time' ? 200 : cfg.words;
  return generateWordBatch(count);
}

let words = [];
let wordEls = [];
let typedWords = [];
let wi = 0;
let cur = '';

let started = false;
let finished = false;
let startTime = 0;
let timer = null;
let keys = 0;
let errors = 0;

let liveWpmHistory = [];
let currentView = 'test';

function setView(view) {
  currentView = view;

  if (view !== 'test') {
    clearInterval(timer);
    timer = null;
    started = false;
    document.body.classList.remove('focus');
    if ($('inputField')) $('inputField').blur();
  }

  $('testView').hidden = view !== 'test';
  $('resultView').hidden = view !== 'result';
  $('reviewsView').hidden = view !== 'reviews';
  $('config').hidden = view === 'reviews';

  $('btnHistory').classList.toggle('active', view === 'result');
  $('btnReviews').classList.toggle('active', view === 'reviews');
  $('fTest').classList.toggle('active', view === 'test');
  $('fHist').classList.toggle('active', view === 'result');
  $('fReviews').classList.toggle('active', view === 'reviews');
}

function buildWordNode(word) {
  const span = document.createElement('span');
  span.className = 'w';
  for (const ch of word) {
    const letter = document.createElement('span');
    letter.className = 'l';
    letter.textContent = ch;
    span.appendChild(letter);
  }
  return span;
}

function ensureMoreWords() {
  if (cfg.mode !== 'time' || wi < words.length - 45) return;
  const extra = generateWordBatch(100, words[words.length - 1] || '');
  const container = $('words');
  const fragment = document.createDocumentFragment();
  extra.forEach(word => {
    words.push(word);
    const el = buildWordNode(word);
    wordEls.push(el);
    fragment.appendChild(el);
    fragment.appendChild(document.createTextNode(' '));
  });
  container.appendChild(fragment);
}

function newTest() {
  clearInterval(timer);
  timer = null;

  words = makeWords();
  typedWords = [];
  wi = 0;
  cur = '';

  started = false;
  finished = false;
  keys = 0;
  errors = 0;
  liveWpmHistory = [];

  const wordsBox = $('words');
  const caret = $('caret');
  caret.style.transition = 'none';
  wordsBox.replaceChildren(caret);

  const fragment = document.createDocumentFragment();
  wordEls = [];
  words.forEach(word => {
    const el = buildWordNode(word);
    wordEls.push(el);
    fragment.appendChild(el);
    fragment.appendChild(document.createTextNode(' '));
  });
  wordsBox.appendChild(fragment);

  wordsBox.style.transform = '';
  resetInputField();

  setView('test');
  updateLive();
  moveCaret();

  requestAnimationFrame(() => {
    caret.style.transition = '';
  });
}

function paintWord(index) {
  if (!wordEls[index]) return;

  const word = words[index];
  const typed = index < wi ? typedWords[index] : index === wi ? cur : '';
  const element = wordEls[index];

  element.querySelectorAll('.extra').forEach(el => el.remove());

  [...element.querySelectorAll('.l')].forEach((span, i) => {
    span.className = 'l' + (i < typed.length ? (typed[i] === word[i] ? ' ok' : ' bad') : '');
  });

  for (let k = word.length; k < typed.length; k++) {
    const span = document.createElement('span');
    span.className = 'l extra';
    span.textContent = typed[k];
    element.appendChild(span);
  }

  element.classList.toggle('err', index < wi && typed !== word);
}

function moveCaret() {
  if (!wordEls[wi]) return;

  const letters = wordEls[wi].querySelectorAll('.l');
  if (!letters.length) return;

  const wordsBox = $('words');
  const box = wordsBox.getBoundingClientRect();
  const atEnd = cur.length >= letters.length;
  const letter = letters[Math.min(cur.length, letters.length - 1)];
  const rect = letter.getBoundingClientRect();
  const caret = $('caret');
  const lineHeight = parseFloat(getComputedStyle(wordsBox).lineHeight) || rect.height || 32;
  const top = rect.top - box.top;

  caret.style.left = ((atEnd ? rect.right : rect.left) - box.left) + 'px';
  caret.style.top = (top + (rect.height - caret.offsetHeight) / 2) + 'px';

  const line = Math.max(0, Math.floor((top + rect.height / 2) / lineHeight));
  wordsBox.style.transform = `translateY(-${Math.max(0, line - 1) * lineHeight}px)`;
}

function calc(forChart = false) {
  let correct = 0;

  for (let i = 0; i < wi; i++) {
    if (typedWords[i] === words[i]) {
      correct += words[i].length + 1;
    }
  }

  const currentWord = words[wi] || '';
  for (let i = 0; i < cur.length; i++) {
    if (cur[i] === currentWord[i]) correct++;
  }

  const sec = Math.max((Date.now() - startTime) / 1000, 0.1);
  const wpmSec = forChart ? Math.max(sec, 1.0) : sec;

  return {
    wpm: started ? Math.round(correct / 5 / (wpmSec / 60)) : 0,
    acc: keys ? Math.round((1 - errors / keys) * 1000) / 10 : 100,
    sec
  };
}

const fmt = seconds =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

function updateLive() {
  if (cfg.mode === 'time') {
    $('live').textContent = started ? Math.max(Math.ceil(cfg.time - calc().sec), 0) : cfg.time;
  } else {
    $('live').textContent = wi + '/' + words.length;
  }
}

function recordWpm() {
  const result = calc(true);
  const point = { t: result.sec, wpm: result.wpm, errors };
  const last = liveWpmHistory[liveWpmHistory.length - 1];

  if (last && Math.abs(last.t - point.t) < 0.001) {
    liveWpmHistory[liveWpmHistory.length - 1] = point;
  } else {
    liveWpmHistory.push(point);
  }
}

function start() {
  if (started || finished) return;

  started = true;
  startTime = Date.now();
  liveWpmHistory = [{ t: 0, wpm: 0, errors: 0 }];

  timer = setInterval(() => {
    if (currentView !== 'test') {
      clearInterval(timer);
      timer = null;
      return;
    }
    recordWpm();
    updateLive();
    const result = calc();
    if (cfg.mode === 'time' && result.sec >= cfg.time) {
      finish();
    }
  }, 250);
}

function finish() {
  if (finished) return;
  clearInterval(timer);
  timer = null;

  const result = calc();
  if (started) recordWpm();

  if (!liveWpmHistory.length) {
    liveWpmHistory.push({ t: 0, wpm: 0, errors: 0 });
  }

  finished = true;
  cur = '';
  document.body.classList.remove('focus');

  history.push({
    wpm: result.wpm,
    acc: result.acc,
    time: cfg.mode === 'time' ? cfg.time : Math.max(1, Math.round(result.sec)),
    mode: cfg.mode,
    val: cfg[cfg.mode],
    lang: cfg.lang,
    chars: Math.max(0, keys - errors),
    err: errors,
    date: Date.now(),
    wpmHistory: [...liveWpmHistory]
  });

  history = history.slice(-50);
  try {
    localStorage.setItem('ft_history_v4', JSON.stringify(history));
  } catch {}
  showResults();
}

function onChar(char) {
  if (finished || currentView !== 'test') return;
  if (!started) start();
  document.body.classList.add('focus');

  if (char === ' ') {
    if (!cur) return;
    typedWords[wi] = cur;
    wi++;
    cur = '';
    paintWord(wi - 1);
    playKeySound();
    ensureMoreWords();

    if (wi >= words.length) {
      finish();
      return;
    }
  } else {
    if (cur.length >= words[wi].length + 8) return;

    const incorrect = char !== words[wi][cur.length];
    keys++;
    if (incorrect) errors++;

    cur += char;
    paintWord(wi);

    if (incorrect) playErrorSound();
    else playKeySound();

    if (cfg.mode !== 'time' && wi === words.length - 1 && cur === words[wi]) {
      typedWords[wi] = cur;
      wi++;
      finish();
      return;
    }
  }

  moveCaret();
  updateLive();
}

function handleBackspace() {
  if (finished || currentView !== 'test') return;

  if (cur.length > 0) {
    cur = cur.slice(0, -1);
    paintWord(wi);
  } else if (wi > 0) {
    wi--;
    cur = typedWords[wi] || '';
    typedWords[wi] = undefined;
    if (wordEls[wi]) wordEls[wi].classList.remove('err');
    paintWord(wi);
  }

  moveCaret();
  updateLive();
}

function isEditableElement(target) {
  if (!target) return false;
  if (target.id === 'inputField') return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('#reviewsView') || target.closest('.giscus'));
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const modal = $('settings');
    if (modal && !modal.hidden) {
      closeSettings();
    } else if (currentView !== 'test') {
      newTest();
    } else {
      openSettings();
    }
    return;
  }

  if (event.ctrlKey && event.shiftKey && event.code === 'KeyP') {
    event.preventDefault();
    const modal = $('settings');
    modal.hidden = !modal.hidden;
    return;
  }

  if (!$('settings').hidden) return;

  if (isEditableElement(event.target)) return;

  if (event.key === 'Tab') {
    if (currentView !== 'reviews') {
      event.preventDefault();
      newTest();
    }
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (currentView === 'result') {
    if (event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
      newTest();
    }
    return;
  }

  if (currentView !== 'test') return;

  if (event.key === 'Backspace') {
    event.preventDefault();
    handleBackspace();
  } else if (event.key.length === 1) {
    event.preventDefault();
    onChar(event.key);
  }
});

const inputField = $('inputField');
const INPUT_SENTINEL = ' ';
let isComposing = false;
let prevFieldVal = '';

function resetInputField() {
  if (!inputField) return;
  inputField.value = INPUT_SENTINEL;
  prevFieldVal = '';
  try {
    inputField.setSelectionRange(1, 1);
  } catch {}
}

function syncInputDiff(event) {
  if (!inputField || currentView !== 'test') return;
  const rawVal = inputField.value;

  if (!rawVal.startsWith(INPUT_SENTINEL)) {
    const cleanNoHead = rawVal.endsWith(INPUT_SENTINEL) && prevFieldVal === '' ? rawVal.slice(0, -1) : rawVal;
    if (cleanNoHead.length <= prevFieldVal.length) {
      const steps = Math.max(1, prevFieldVal.length - cleanNoHead.length);
      for (let i = 0; i < steps; i++) handleBackspace();
      if (!isComposing) resetInputField();
      else prevFieldVal = cleanNoHead;
      return;
    }
  }

  const clean = rawVal.startsWith(INPUT_SENTINEL)
    ? rawVal.slice(1)
    : (rawVal.endsWith(INPUT_SENTINEL) && prevFieldVal === '' ? rawVal.slice(0, -1) : rawVal);

  if (event && event.inputType === 'deleteContentBackward' && clean.length === 0 && prevFieldVal.length === 0) {
    handleBackspace();
    if (!isComposing) resetInputField();
    return;
  }

  let common = 0;
  const maxLen = Math.min(prevFieldVal.length, clean.length);
  while (common < maxLen && prevFieldVal[common] === clean[common]) {
    common++;
  }

  const removed = prevFieldVal.length - common;
  for (let i = 0; i < removed; i++) handleBackspace();

  const added = clean.slice(common);
  for (const ch of added) {
    if (ch === '\n' || ch === '\r') continue;
    onChar(ch);
  }

  prevFieldVal = clean;
  if (!isComposing) {
    resetInputField();
  }
}

if (inputField) {
  inputField.addEventListener('compositionstart', () => {
    isComposing = true;
  });

  inputField.addEventListener('compositionend', event => {
    isComposing = false;
    syncInputDiff(event);
  });

  inputField.addEventListener('input', event => {
    syncInputDiff(event);
  });
}

$('wordsWrap').addEventListener('click', () => {
  if (inputField) {
    if (document.activeElement !== inputField) {
      resetInputField();
    }
    inputField.focus({ preventScroll: true });
  }
});

document.addEventListener('mousemove', () => {
  document.body.classList.remove('focus');
});

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button && !button.closest('#reviewsView') && !button.closest('.modal')) {
    button.blur();
  }
});

function buildChart(result) {
  const chart = $('chart');
  chart.replaceChildren();

  const NS = 'http://www.w3.org/2000/svg';

  function add(tag, attrs, text = '') {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    if (text) el.textContent = text;
    chart.appendChild(el);
    return el;
  }

  if (!result || !Array.isArray(result.wpmHistory) || !result.wpmHistory.length) {
    add('text', { x: 500, y: 112, 'text-anchor': 'middle', class: 'chart-empty' }, tr('chartEmpty'));
    return;
  }

  let data = result.wpmHistory.map((point, index) => {
    if (typeof point === 'number') {
      return { t: index, wpm: point, errors: 0 };
    }
    return {
      t: Number(point.t ?? index),
      wpm: Number(point.wpm ?? 0),
      errors: Number(point.errors ?? 0)
    };
  });

  data = data.filter(p => Number.isFinite(p.t) && Number.isFinite(p.wpm)).sort((a, b) => a.t - b.t);
  data = data.filter((p, i) => i === 0 || p.t > data[i - 1].t);

  if (!data.length) {
    add('text', { x: 500, y: 112, 'text-anchor': 'middle', class: 'chart-empty' }, tr('chartEmpty'));
    return;
  }

  const W = 1000;
  const H = 220;
  const pad = { top: 14, right: 42, bottom: 28, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const duration = Math.max(Number(result.time) || 0, ...data.map(p => p.t), 1);
  const peak = Math.max(...data.map(p => p.wpm), 0);
  const maxWpm = Math.max(50, Math.ceil(peak / 50) * 50);

  const x = time => pad.left + (time / duration) * plotW;
  const y = wpm => pad.top + plotH - (Math.max(0, Math.min(maxWpm, wpm)) / maxWpm) * plotH;

  for (let i = 0; i <= 4; i++) {
    const value = maxWpm * (1 - i / 4);
    const yy = y(value);
    add('line', { x1: pad.left, y1: yy, x2: W - pad.right, y2: yy, class: 'chart-grid' });
    add('text', { x: pad.left - 9, y: yy + 4, 'text-anchor': 'end', class: 'chart-label' }, String(Math.round(value)));
  }

  const step = duration <= 15 ? 2 : duration <= 30 ? 5 : duration <= 60 ? 10 : 15;
  const ticks = [];
  for (let t = 0; t < duration; t += step) ticks.push(t);
  if (!ticks.length || ticks[ticks.length - 1] !== duration) ticks.push(duration);

  ticks.forEach(time => {
    const xx = x(time);
    add('line', { x1: xx, y1: pad.top, x2: xx, y2: H - pad.bottom, class: 'chart-grid chart-grid-vertical' });
    add('text', { x: xx, y: H - 8, 'text-anchor': 'middle', class: 'chart-label' }, `${Math.round(time)}s`);
  });

  if (data[0].t > 0) data.unshift({ t: 0, wpm: 0, errors: 0 });
  if (data.length === 1) data.push({ t: duration, wpm: data[0].wpm, errors: data[0].errors });

  const points = data.map(p => ({ x: x(p.t), y: y(p.wpm), t: p.t, wpm: p.wpm }));

  function makeCurve(pts) {
    if (!pts.length) return '';
    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const dx = (p2.x - p1.x) / 6;
      const minY = Math.min(p1.y, p2.y);
      const maxY = Math.max(p1.y, p2.y);
      const c1y = Math.max(minY, Math.min(maxY, p1.y + (p2.y - p0.y) / 6));
      const c2y = Math.max(minY, Math.min(maxY, p2.y - (p3.y - p1.y) / 6));
      path += ` C ${p1.x + dx} ${c1y}, ${p2.x - dx} ${c2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  }

  const linePath = makeCurve(points);
  const baseline = H - pad.bottom;
  const areaPath = linePath + ` L ${points[points.length - 1].x} ${baseline}` + ` L ${points[0].x} ${baseline} Z`;

  add('path', { d: areaPath, class: 'chart-area' });
  add('path', { d: linePath, class: 'chart-line' });

  points.forEach(p => {
    add('circle', { cx: p.x, cy: p.y, r: 2.3, class: 'chart-dot' });
  });

  add('line', {
    x1: pad.left,
    y1: y(result.wpm),
    x2: W - pad.right,
    y2: y(result.wpm),
    class: 'chart-average'
  });
}

function showResults() {
  setView('result');

  const result = history[history.length - 1];

  $('rWpm').textContent = result ? result.wpm : '–';
  $('rAcc').textContent = result ? Math.round(result.acc) + '%' : '–';

  const rMeta = $('rMeta');
  rMeta.replaceChildren();

  if (result) {
    const items = [
      { label: tr('type'), value: `${result.mode} ${result.val} · ${result.lang === 'ru' ? 'russian' : 'english'}` },
      { label: tr('time2'), value: fmt(result.time) },
      { label: tr('chars'), value: `${result.chars}/${result.err}` }
    ];
    items.forEach(item => {
      const box = document.createElement('div');
      box.textContent = item.label;
      const b = document.createElement('b');
      b.textContent = item.value;
      box.appendChild(b);
      rMeta.appendChild(box);
    });
  } else {
    const empty = document.createElement('div');
    empty.textContent = tr('empty');
    rMeta.appendChild(empty);
  }

  buildChart(result);

  const list = $('historyList');
  list.replaceChildren();
  [...history].reverse().forEach(item => {
    const li = document.createElement('li');

    const dateSpan = document.createElement('span');
    dateSpan.textContent = new Date(item.date).toLocaleString();

    const modeSpan = document.createElement('span');
    modeSpan.textContent = `${item.mode} ${item.val} · ${item.lang}`;

    const scoreSpan = document.createElement('span');
    scoreSpan.textContent = `${item.wpm} wpm · ${Math.round(item.acc)}%`;

    li.append(dateSpan, modeSpan, scoreSpan);
    list.appendChild(li);
  });
}

const REVIEWS_CACHE_KEY = 'ft_gh_reviews_cache_v1';
const REVIEWS_BACKUP_KEY = 'ft_gh_reviews_backup_v1';
let parsedReviews = [];
let reviewsLoading = false;
let reviewsFilter = 'all';
let selectedStars = 5;
let pendingGithubSync = false;
let giscusMounted = false;

function safeGithubUrl(url) {
  if (typeof url !== 'string') return '#';
  return /^https:\/\/(github\.com|avatars\.githubusercontent\.com)\//i.test(url) ? url : '#';
}

function parseReviewMetadata(rawTitle, rawBody) {
  const title = (rawTitle || '').trim();
  const body = (rawBody || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\r\n/g, '\n')
    .trim();
  const combined = `${title}\n${body}`;

  let rating = 0;
  const numRatingMatch = combined.match(/(?:★|⭐|оценка|rating)?\s*([1-5])\s*\/\s*5/i);
  if (numRatingMatch) {
    rating = Number(numRatingMatch[1]);
  } else {
    const starRunMatch = combined.match(/[★⭐]{1,5}/);
    if (starRunMatch) {
      rating = Math.min(5, starRunMatch[0].length);
    }
  }

  let wpm = null;
  const wpmMatch = combined.match(/(\d{1,3})\s*WPM\b/i);
  if (wpmMatch) {
    const num = Number(wpmMatch[1]);
    if (num > 0 && num <= 350) wpm = num;
  }

  let acc = null;
  const accMatch = combined.match(/WPM\s*[·|,/]\s*(\d{1,3})\s*%/i);
  if (accMatch) {
    const num = Number(accMatch[1]);
    if (num >= 0 && num <= 100) acc = num;
  }

  const lines = body.split('\n');
  if (lines.length && /(?:★|⭐|\d\s*\/\s*5|\d+\s*WPM)/i.test(lines[0])) {
    lines.shift();
  }
  const cleanBody = lines.join('\n').trim() || body || title;

  let cleanTitle = title
    .replace(/\(?\s*[1-5]\s*\/\s*5\s*★?\s*\)?/gi, '')
    .replace(/[★⭐]{1,5}/g, '')
    .replace(/отзыв\s+о\s+flowtype/i, '')
    .replace(/^[\s·|\-–—:]+|[\s·|\-–—:]+$/g, '')
    .trim();

  if (/^(reviews?|отзывы?|general|feedback|flowtype|welcome.*)$/i.test(cleanTitle)) {
    cleanTitle = '';
  }

  if (cleanTitle && cleanBody.startsWith(cleanTitle)) {
    cleanTitle = '';
  }

  return { rating, wpm, acc, cleanTitle, cleanBody };
}

function isBotOrWrapperPost(item) {
  const login = (item.user && item.user.login ? item.user.login : '').toLowerCase();
  const type = item.user && item.user.type ? item.user.type : '';
  const body = (item.body || '').trim();
  if (type === 'Bot' || login === 'giscus' || login === 'github-actions[bot]') return true;
  if (/Optional:\s*Customize the content below/i.test(body)) return true;
  if (/Welcome to .* Discussions!/i.test(body) && /We hope that you:/i.test(body)) return true;
  if (/^https?:\/\/\S+$/i.test(body) && item.comments > 0) return true;
  return false;
}

function renderInlineMarkdown(parent, text) {
  const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)\s]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith('**')) {
      const strong = document.createElement('strong');
      strong.textContent = token.slice(2, -2);
      parent.appendChild(strong);
    } else if (token.startsWith('`')) {
      const code = document.createElement('code');
      code.textContent = token.slice(1, -1);
      parent.appendChild(code);
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/);
      if (linkMatch) {
        const a = document.createElement('a');
        a.textContent = linkMatch[1];
        a.href = linkMatch[2];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        parent.appendChild(a);
      } else {
        parent.appendChild(document.createTextNode(token));
      }
    }
    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderReviewBody(container, text) {
  const lines = (text || '').split('\n');
  lines.forEach((rawLine, index) => {
    if (index > 0) container.appendChild(document.createElement('br'));
    const headingMatch = rawLine.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) {
      const strong = document.createElement('strong');
      renderInlineMarkdown(strong, headingMatch[1]);
      container.appendChild(strong);
      return;
    }
    const bulletMatch = rawLine.match(/^\s*[-*]\s+(.*)$/);
    if (bulletMatch) {
      container.appendChild(document.createTextNode('• '));
      renderInlineMarkdown(container, bulletMatch[1]);
      return;
    }
    renderInlineMarkdown(container, rawLine);
  });
}

function normalizeReviewItem(item, source, parentTitle = '') {
  const meta = parseReviewMetadata(parentTitle || item.title || '', item.body || '');
  return {
    id: `${source}:${item.id || item.node_id || item.html_url}`,
    url: safeGithubUrl(item.html_url),
    author: (item.user && item.user.login) || 'github-user',
    authorUrl: safeGithubUrl(item.user && item.user.html_url),
    avatarUrl: safeGithubUrl(item.user && item.user.avatar_url),
    createdAt: item.created_at || new Date().toISOString(),
    source,
    title: meta.cleanTitle,
    body: meta.cleanBody,
    rating: meta.rating,
    wpm: meta.wpm,
    acc: meta.acc
  };
}

async function fetchJsonSafe(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (response.status === 403 || response.status === 429) {
    const err = new Error('rate_limit');
    err.code = 'rate_limit';
    throw err;
  }
  if (!response.ok) {
    const err = new Error(`http_${response.status}`);
    err.status = response.status;
    throw err;
  }
  return response.json();
}

function updateReviewsSummary() {
  const count = parsedReviews.length;
  const rated = parsedReviews.filter(r => r.rating > 0);
  const avg = rated.length
    ? (rated.reduce((sum, r) => sum + r.rating, 0) / rated.length).toFixed(1)
    : '—';

  $('reviewsCount').textContent = String(count);
  $('reviewsAvg').textContent = rated.length ? `★ ${avg}` : '—';

  const badge = $('reviewsBadge');
  if (count > 0) {
    badge.textContent = String(count);
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

function renderReviewsList(errorMessage = '') {
  const container = $('reviewsList');
  container.replaceChildren();

  updateReviewsSummary();

  if (reviewsLoading && !parsedReviews.length) {
    const box = document.createElement('div');
    box.className = 'reviews-loading';
    box.textContent = tr('reviewsLoading');
    container.appendChild(box);
    return;
  }

  let items = [...parsedReviews];
  if (reviewsFilter === '5') {
    items = items.filter(r => r.rating === 5);
  } else if (reviewsFilter === 'wpm') {
    items = items.filter(r => r.wpm !== null);
  }

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'reviews-empty';
    empty.textContent = errorMessage || tr('reviewsEmpty');
    container.appendChild(empty);
    return;
  }

  items.forEach(review => {
    const card = document.createElement('article');
    card.className = 'review-card';

    const head = document.createElement('div');
    head.className = 'review-card-head';

    const authorLink = document.createElement('a');
    authorLink.className = 'review-author';
    authorLink.href = review.authorUrl;
    authorLink.target = '_blank';
    authorLink.rel = 'noopener noreferrer';

    if (review.avatarUrl !== '#') {
      const avatar = document.createElement('img');
      avatar.className = 'review-avatar';
      avatar.src = review.avatarUrl;
      avatar.alt = review.author;
      avatar.loading = 'lazy';
      authorLink.appendChild(avatar);
    }

    const authorMeta = document.createElement('div');
    authorMeta.className = 'review-author-meta';

    const login = document.createElement('span');
    login.className = 'review-login';
    login.textContent = `@${review.author}`;

    const date = document.createElement('span');
    date.className = 'review-date';
    date.textContent = new Date(review.createdAt).toLocaleString();

    authorMeta.append(login, date);
    authorLink.appendChild(authorMeta);

    const badges = document.createElement('div');
    badges.className = 'review-badges';

    if (review.rating > 0) {
      const stars = document.createElement('span');
      stars.className = 'review-stars';
      stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
      badges.appendChild(stars);
    }

    if (review.wpm !== null) {
      const wpmPill = document.createElement('span');
      wpmPill.className = 'review-pill review-pill-accent';
      wpmPill.textContent = review.acc !== null ? `${review.wpm} WPM · ${review.acc}%` : `${review.wpm} WPM`;
      badges.appendChild(wpmPill);
    }

    const srcPill = document.createElement('span');
    srcPill.className = 'review-pill';
    srcPill.textContent = review.source;
    badges.appendChild(srcPill);

    head.append(authorLink, badges);
    card.appendChild(head);

    if (review.title) {
      const titleEl = document.createElement('div');
      titleEl.className = 'review-title';
      titleEl.textContent = review.title;
      card.appendChild(titleEl);
    }

    const bodyEl = document.createElement('p');
    bodyEl.className = 'review-body';
    renderReviewBody(bodyEl, review.body);
    card.appendChild(bodyEl);

    if (review.url !== '#') {
      const foot = document.createElement('div');
      foot.className = 'review-card-foot';

      const ghLink = document.createElement('a');
      ghLink.className = 'review-gh-link';
      ghLink.href = review.url;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      ghLink.textContent = tr('openOnGithub');

      foot.appendChild(ghLink);
      card.appendChild(foot);
    }

    container.appendChild(card);
  });
}

async function fetchGithubReviews(force = false) {
  if (reviewsLoading) return;

  if (!force) {
    try {
      const cached = JSON.parse(sessionStorage.getItem(REVIEWS_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.ts < 60000 && Array.isArray(cached.items)) {
        parsedReviews = cached.items;
        $('reviewsSource').textContent = cached.sourceLabel || '';
        renderReviewsList();
        return;
      }
    } catch {}
  }

  reviewsLoading = true;
  if ($('btnRefreshReviews')) $('btnRefreshReviews').classList.add('spinning');
  if (currentView === 'reviews') renderReviewsList();

  const base = `https://api.github.com/repos/${GITHUB.owner}/${GITHUB.repo}`;
  const collected = [];
  let hadRateLimit = false;
  let hadAnySuccess = false;
  let sourceParts = [];

  try {
    const discussions = await fetchJsonSafe(`${base}/discussions?per_page=25`);
    hadAnySuccess = true;
    if (Array.isArray(discussions)) {
      let discAdded = 0;
      const commentTargets = [];

      discussions.forEach(d => {
        if (!isBotOrWrapperPost(d)) {
          collected.push(normalizeReviewItem(d, 'Discussions'));
          discAdded++;
        }
        if (d.comments > 0 && commentTargets.length < 5) {
          commentTargets.push(d);
        }
      });

      const commentResults = await Promise.allSettled(
        commentTargets.map(d => fetchJsonSafe(`${base}/discussions/${d.number}/comments?per_page=50`))
      );

      commentResults.forEach((res, idx) => {
        if (res.status === 'fulfilled' && Array.isArray(res.value)) {
          const parent = commentTargets[idx];
          res.value.forEach(c => {
            if (!isBotOrWrapperPost(c)) {
              collected.push(normalizeReviewItem(c, 'Discussions', isBotOrWrapperPost(parent) ? '' : parent.title));
              discAdded++;
            }
          });
        }
      });

      if (discAdded > 0) sourceParts.push('GitHub Discussions');
    }
  } catch (err) {
    if (err && err.code === 'rate_limit') hadRateLimit = true;
  }

  try {
    const issues = await fetchJsonSafe(`${base}/issues?state=all&per_page=25`);
    hadAnySuccess = true;
    if (Array.isArray(issues)) {
      let issueAdded = 0;
      const cleanIssues = issues.filter(item => !item.pull_request);
      const commentTargets = [];

      cleanIssues.forEach(issue => {
        const titleLower = (issue.title || '').toLowerCase();
        const isMetaThread = titleLower.includes('отзыв') || titleLower.includes('review');
        if (!isBotOrWrapperPost(issue)) {
          collected.push(normalizeReviewItem(issue, 'Issues'));
          issueAdded++;
        }
        if (issue.comments > 0 && (isMetaThread || commentTargets.length < 3)) {
          commentTargets.push(issue);
        }
      });

      const issueCommentResults = await Promise.allSettled(
        commentTargets.slice(0, 4).map(issue => fetchJsonSafe(`${base}/issues/${issue.number}/comments?per_page=50`))
      );

      issueCommentResults.forEach(res => {
        if (res.status === 'fulfilled' && Array.isArray(res.value)) {
          res.value.forEach(c => {
            if (!isBotOrWrapperPost(c)) {
              collected.push(normalizeReviewItem(c, 'Issues'));
              issueAdded++;
            }
          });
        }
      });

      if (issueAdded > 0) sourceParts.push('GitHub Issues');
    }
  } catch (err) {
    if (err && err.code === 'rate_limit') hadRateLimit = true;
  }

  reviewsLoading = false;
  if ($('btnRefreshReviews')) $('btnRefreshReviews').classList.remove('spinning');

  const uniqueMap = new Map();
  collected.forEach(item => {
    const key = item.url !== '#' ? item.url : item.id;
    if (!uniqueMap.has(key)) uniqueMap.set(key, item);
  });

  const sorted = [...uniqueMap.values()].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );

  if (hadAnySuccess) {
    parsedReviews = sorted;
    const sourceLabel = sourceParts.length ? sourceParts.join(' + ') : 'GitHub API';
    $('reviewsSource').textContent = sourceLabel;
    try {
      sessionStorage.setItem(REVIEWS_CACHE_KEY, JSON.stringify({ ts: Date.now(), items: sorted, sourceLabel }));
      if (sorted.length) {
        localStorage.setItem(REVIEWS_BACKUP_KEY, JSON.stringify(sorted));
      }
    } catch {}
    renderReviewsList();
  } else {
    const backup = load(REVIEWS_BACKUP_KEY, []);
    if (Array.isArray(backup) && backup.length) {
      parsedReviews = backup;
      $('reviewsSource').textContent = 'GitHub (cache)';
      renderReviewsList();
    } else {
      parsedReviews = [];
      $('reviewsSource').textContent = '';
      renderReviewsList(hadRateLimit ? tr('reviewsRateLimit') : tr('reviewsError'));
    }
  }
}

function getGiscusTheme() {
  if (cfg.theme === 'light') return 'noborder_light';
  if (cfg.theme === 'ocean') return 'cobalt';
  return 'noborder_dark';
}

function syncGiscus() {
  const frame = document.querySelector('iframe.giscus-frame');
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(
    {
      giscus: {
        setConfig: {
          theme: getGiscusTheme(),
          lang: cfg.lang
        }
      }
    },
    'https://giscus.app'
  );
}

function mountGiscus() {
  const wrap = $('giscusWrap');
  const container = $('giscusContainer');
  if (!wrap || !container) return;

  if (!GITHUB.giscusRepoId || !GITHUB.giscusCategoryId) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  if (giscusMounted) {
    syncGiscus();
    return;
  }

  giscusMounted = true;
  container.replaceChildren();

  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.dataset.repo = `${GITHUB.owner}/${GITHUB.repo}`;
  script.dataset.repoId = GITHUB.giscusRepoId;
  script.dataset.category = GITHUB.giscusCategory;
  script.dataset.categoryId = GITHUB.giscusCategoryId;
  script.dataset.mapping = 'specific';
  script.dataset.term = 'reviews';
  script.dataset.strict = '0';
  script.dataset.reactionsEnabled = '1';
  script.dataset.emitMetadata = '1';
  script.dataset.inputPosition = 'top';
  script.dataset.theme = getGiscusTheme();
  script.dataset.lang = cfg.lang;
  container.appendChild(script);
}

window.addEventListener('message', event => {
  if (event.origin !== 'https://giscus.app') return;
  if (event.data && event.data.giscus && event.data.giscus.discussion) {
    setTimeout(() => fetchGithubReviews(true), 800);
  }
});

function updateAttachOption(autoSelect = false) {
  const box = $('attachResult');
  const row = $('attachRow');
  const label = $('attachLabel');
  const last = history[history.length - 1];

  if (!last) {
    box.checked = false;
    box.disabled = true;
    row.classList.add('disabled');
    label.textContent = tr('attachNone');
    return;
  }

  box.disabled = false;
  row.classList.remove('disabled');
  label.textContent = `${tr('attachResult')}: ${last.wpm} WPM · ${Math.round(last.acc)}%`;
  if (autoSelect) box.checked = true;
}

function setStarRating(stars) {
  selectedStars = Math.max(1, Math.min(5, stars));
  document.querySelectorAll('#starPicker .star-btn').forEach(btn => {
    const val = Number(btn.dataset.star);
    btn.classList.toggle('active', val <= selectedStars);
  });
}

function openReviews(autoAttach = false) {
  setView('reviews');
  updateAttachOption(autoAttach);
  mountGiscus();
  fetchGithubReviews(false);
}

async function submitReviewToGithub(targetType) {
  const textarea = $('reviewText');
  const text = textarea.value.trim();

  if (!text) {
    showToast(tr('enterReviewText'), true);
    textarea.focus();
    return;
  }

  const last = history[history.length - 1];
  const attach = $('attachResult').checked && last;
  const scorePart = attach ? ` | ${last.wpm} WPM · ${Math.round(last.acc)}%` : '';
  const title = `Отзыв (${selectedStars}/5 ★${attach ? ` · ${last.wpm} WPM` : ''})`;
  const body = `★ ${selectedStars}/5${scorePart}\n\n${text}`;

  let copied = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(body);
      copied = true;
    } catch {}
  }

  const baseRepo = `https://github.com/${GITHUB.owner}/${GITHUB.repo}`;
  const categorySlug = encodeURIComponent((GITHUB.giscusCategory || 'general').toLowerCase());
  const url = targetType === 'issue'
    ? `${baseRepo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
    : `${baseRepo}/discussions/new?category=${categorySlug}&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;

  window.open(url, '_blank', 'noopener,noreferrer');
  pendingGithubSync = true;
  showToast(copied ? tr('copiedAndOpened') : tr('openedGithub'));
}

window.addEventListener('focus', () => {
  if (!pendingGithubSync) return;
  pendingGithubSync = false;
  setTimeout(() => {
    fetchGithubReviews(true);
    if (currentView === 'reviews') showToast(tr('reviewsUpdated'));
  }, 1200);
});

function renderConfig() {
  document.querySelectorAll('[data-x]').forEach(button => {
    button.textContent = tr(button.dataset.x);
    button.classList.toggle('active', cfg[button.dataset.x]);
    button.setAttribute('aria-pressed', String(Boolean(cfg[button.dataset.x])));
  });

  document.querySelectorAll('[data-mode]').forEach(button => {
    button.textContent = tr(button.dataset.mode);
    const active = button.dataset.mode === cfg.mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  $('gExtra').classList.toggle('off', cfg.mode === 'quote');

  $('gValue').innerHTML = OPTIONS[cfg.mode]
    .map(value =>
      `<button type="button" data-v="${value}" class="${String(cfg[cfg.mode]) === String(value) ? 'active' : ''}">${
        cfg.mode === 'quote' ? tr(value) : value
      }</button>`
    ).join('');
}

function applySettings() {
  document.documentElement.dataset.theme = cfg.theme;
  document.documentElement.lang = cfg.lang;

  document.documentElement.style.setProperty('--font-family', cfg.font);
  document.documentElement.style.setProperty('--font', cfg.font);

  const metaColor = $('metaThemeColor');
  if (metaColor) metaColor.content = THEME_COLORS[cfg.theme] || THEME_COLORS.shadow;

  $('langName').textContent = tr('langLabel');
  $('langBtn').title = tr('langTitle');

  document.querySelectorAll('#themeSwitch button').forEach(button => {
    button.textContent = tr(button.dataset.theme);
    button.classList.toggle('active', button.dataset.theme === cfg.theme);
  });

  $('fontSelect').value = cfg.font;
  $('soundSelect').value = cfg.sound;
  $('soundErrSelect').value = cfg.soundErr;

  $('h1').textContent = tr('h1');
  $('h2').textContent = tr('h2');

  $('btnHistory').title = tr('hist');
  $('btnHistory').setAttribute('aria-label', tr('hist'));
  $('btnReviews').title = tr('reviews');
  $('btnReviews').setAttribute('aria-label', tr('reviews'));
  $('btnSettings').title = tr('sett');
  $('btnSettings').setAttribute('aria-label', tr('sett'));

  $('fTest').textContent = tr('test');
  $('fHist').textContent = tr('hist');
  $('fReviews').textContent = tr('reviews');
  $('fSet').textContent = tr('sett');
  $('fTheme').textContent = '◐ ' + tr(cfg.theme);

  $('tSettings').textContent = tr('settings');
  $('tTheme').textContent = tr('theme');
  $('tFont').textContent = tr('font');
  $('tSound').textContent = tr('sound');
  $('tSoundErr').textContent = tr('soundErr');
  $('btnClose').setAttribute('aria-label', tr('closeAria'));
  $('btnCloseBottom').textContent = tr('done');
  $('btnClear').textContent = tr('clear');

  $('tChartTitle').textContent = tr('chartTitle');
  $('tHistoryTitle').textContent = tr('historyTitle');
  $('btnReviewFromResult').textContent = tr('reviewFromResult');
  $('btnBackToTest').textContent = tr('backToTest');

  $('tReviewsTitle').textContent = tr('reviewsTitle');
  $('tReviewsSub').textContent = tr('reviewsSub');
  $('tAvgRating').textContent = tr('avgRating');
  $('tTotalReviews').textContent = tr('totalReviews');
  $('btnRefreshReviews').title = tr('refreshTitle');
  $('tWriteReview').textContent = tr('writeReview');
  $('tYourRating').textContent = tr('yourRating');
  $('reviewText').placeholder = tr('reviewPlaceholder');
  $('btnSubmitReview').textContent = tr('submitDiscussion');
  $('btnSubmitIssue').textContent = tr('submitIssue');
  $('tReviewHint').textContent = tr('reviewHint');
  $('tGiscusTitle').textContent = tr('giscusTitle');
  $('rfAll').textContent = tr('filterAll');
  $('rfFive').textContent = tr('filterFive');
  $('rfWpm').textContent = tr('filterWpm');

  $('githubDiscussionsLink').href = `https://github.com/${GITHUB.owner}/${GITHUB.repo}/discussions`;

  updateAttachOption(false);
  if (currentView === 'result') showResults();
  if (currentView === 'reviews') renderReviewsList();

  syncGiscus();
  renderConfig();
  saveCfg();
}

$('logo').onclick = event => {
  event.preventDefault();
  closeSettings();
  newTest();
};

$('gExtra').onclick = event => {
  const key = event.target.dataset.x;
  if (key) {
    cfg[key] = !cfg[key];
    applySettings();
    newTest();
  }
};

$('gMode').onclick = event => {
  const mode = event.target.dataset.mode;
  if (mode) {
    cfg.mode = mode;
    applySettings();
    newTest();
  }
};

$('gValue').onclick = event => {
  const value = event.target.dataset.v;
  if (value) {
    cfg[cfg.mode] = cfg.mode === 'quote' ? value : +value;
    applySettings();
    newTest();
  }
};

$('langBtn').onclick = () => {
  cfg.lang = cfg.lang === 'ru' ? 'en' : 'ru';
  applySettings();
  newTest();
};

$('themeSwitch').onclick = event => {
  const theme = event.target.dataset.theme;
  if (theme) {
    cfg.theme = theme;
    applySettings();
  }
};

$('fontSelect').onchange = event => {
  cfg.font = event.target.value;
  applySettings();
  document.fonts.ready.then(moveCaret);
};

$('soundSelect').onchange = event => {
  cfg.sound = event.target.value;
  applySettings();
  playKeySound();
};

$('soundErrSelect').onchange = event => {
  cfg.soundErr = event.target.value;
  applySettings();
  playErrorSound();
};

function openSettings() {
  document.body.classList.remove('focus');
  $('settings').hidden = false;
}

function closeSettings() {
  $('settings').hidden = true;
  if (currentView === 'test') {
    moveCaret();
  }
}

$('btnSettings').onclick = $('fSet').onclick = openSettings;

$('fTheme').onclick = () => {
  const order = ['shadow', 'light', 'ocean'];
  const next = order[(order.indexOf(cfg.theme) + 1) % order.length];
  cfg.theme = next;
  applySettings();
};

$('btnClose').onclick = closeSettings;
$('btnCloseBottom').onclick = closeSettings;

$('settings').onclick = event => {
  if (event.target.id === 'settings') {
    closeSettings();
  }
};

$('btnHistory').onclick = $('fHist').onclick = showResults;
$('btnReviews').onclick = $('fReviews').onclick = () => openReviews(false);
$('btnReviewFromResult').onclick = () => openReviews(true);
$('fTest').onclick = $('btnBackToTest').onclick = $('restart').onclick = $('btnAgain').onclick = newTest;

$('btnClear').onclick = () => {
  history = [];
  localStorage.removeItem('ft_history_v4');
  showResults();
  showToast(tr('historyCleared'));
};

$('starPicker').onclick = event => {
  const btn = event.target.closest('[data-star]');
  if (btn) setStarRating(Number(btn.dataset.star));
};

$('reviewText').addEventListener('input', () => {
  $('reviewCharCount').textContent = `${$('reviewText').value.length} / 1000`;
});

$('reviewFilters').onclick = event => {
  const btn = event.target.closest('[data-rfilter]');
  if (!btn) return;
  reviewsFilter = btn.dataset.rfilter;
  document.querySelectorAll('#reviewFilters button').forEach(el => {
    el.classList.toggle('active', el === btn);
  });
  renderReviewsList();
};

$('btnRefreshReviews').onclick = () => {
  fetchGithubReviews(true).then(() => showToast(tr('reviewsUpdated')));
};

$('btnSubmitReview').onclick = () => submitReviewToGithub('discussion');
$('btnSubmitIssue').onclick = () => submitReviewToGithub('issue');

window.addEventListener('resize', () => {
  if (currentView === 'test') {
    moveCaret();
  }
});

applySettings();
newTest();
fetchGithubReviews(false);
document.fonts.ready.then(() => {
  if (currentView === 'test') {
    moveCaret();
  }
});
