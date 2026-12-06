/* Mochi's HK Maths Wonderland — app logic */
let soundEnabled = true;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playSound(type) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'correct') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.16, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.26);
      });
    } else if (type === 'boing') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.linearRampToValueAtTime(160, now + 0.15);
      osc.frequency.linearRampToValueAtTime(230, now + 0.3);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.35);
    } else if (type === 'fanfare') {
      [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.15, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.45);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.06); osc.stop(now + i * 0.06 + 0.46);
      });
    }
  } catch (e) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
  document.getElementById('soundLabel').textContent = soundEnabled ? 'Sound ON' : 'Muted';
  if (soundEnabled) playSound('pop');
}

const appState = {
  gems: 30, streak: 0, jokeCounter: 0, currentTopicId: 'p1_add', lessonStepIdx: 0,
  mochiMood: 'happy', unlockedAccessories: ['rainbow_bow'], equippedAccessories: ['rainbow_bow'],
  unlockedStickers: ['sticker_eggtart'], cafeServed: 0
};

function getMochiBunnySVG(mood = 'happy', equipped = appState.equippedAccessories) {
  const hasTiara = equipped.includes('tiara');
  const hasWizardHat = equipped.includes('wizard_hat');
  const hasStarGlasses = equipped.includes('star_glasses');
  const hasWand = equipped.includes('magic_wand');
  const hasEggTartBadge = equipped.includes('eggtart_badge');
  const hasRainbowBow = equipped.includes('rainbow_bow');
  let eyesMarkup = `<circle cx="80" cy="112" r="6.5" fill="#3B254A"/><circle cx="78" cy="109.5" r="2.3" fill="#FFFFFF"/><circle cx="120" cy="112" r="6.5" fill="#3B254A"/><circle cx="118" cy="109.5" r="2.3" fill="#FFFFFF"/>`;
  let mouthMarkup = `<path d="M93 122 Q100 129 107 122" stroke="#3B254A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  let armsMarkup = `<ellipse cx="62" cy="150" rx="11" ry="8" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/><ellipse cx="138" cy="150" rx="11" ry="8" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/>`;
  let extraMoodDecor = '';
  if (mood === 'cheer') {
    eyesMarkup = `<path d="M73 113 Q80 104 87 113" stroke="#3B254A" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M113 113 Q120 104 127 113" stroke="#3B254A" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    mouthMarkup = `<path d="M91 120 Q100 135 109 120 Z" fill="#FF6B9E" stroke="#3B254A" stroke-width="2.5"/>`;
    armsMarkup = `<ellipse cx="56" cy="126" rx="11" ry="8" transform="rotate(-35 56 126)" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/><ellipse cx="144" cy="126" rx="11" ry="8" transform="rotate(35 144 126)" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/>`;
    extraMoodDecor = `<text x="24" y="65" font-size="20">🌟</text><text x="155" y="65" font-size="20">🎉</text>`;
  } else if (mood === 'oops') {
    eyesMarkup = `<circle cx="80" cy="112" r="7" fill="#FFFFFF" stroke="#3B254A" stroke-width="2.5"/><circle cx="81" cy="112" r="3" fill="#3B254A"/><path d="M114 108 L126 116 M126 108 L114 116" stroke="#3B254A" stroke-width="3" stroke-linecap="round"/>`;
    mouthMarkup = `<path d="M92 126 Q97 121 102 126 Q106 130 110 125" stroke="#3B254A" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    armsMarkup = `<ellipse cx="62" cy="150" rx="11" ry="8" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/><ellipse cx="136" cy="90" rx="11" ry="7.5" transform="rotate(-45 136 90)" fill="#FFF7FB" stroke="#F48FB1" stroke-width="2.5"/>`;
    extraMoodDecor = `<path d="M148 76 Q154 87 148 92 Q142 87 148 76 Z" fill="#60A5FA"/><text x="28" y="72" font-size="20">❓</text>`;
  }
  return `<svg viewBox="0 0 200 200" class="w-full h-full drop-shadow-md">
    <circle cx="100" cy="118" r="68" fill="#FFE4F0" opacity="0.65"/>
    <g class="ear-left"><ellipse cx="74" cy="48" rx="15" ry="36" transform="rotate(-10 74 48)" fill="#FFF9FC" stroke="#F48FB1" stroke-width="3"/><ellipse cx="74" cy="50" rx="8" ry="24" transform="rotate(-10 74 50)" fill="#FFB6D5"/></g>
    <g class="ear-right"><ellipse cx="126" cy="48" rx="15" ry="36" transform="rotate(10 126 48)" fill="#FFF9FC" stroke="#F48FB1" stroke-width="3"/><ellipse cx="126" cy="50" rx="8" ry="24" transform="rotate(10 126 50)" fill="#FFB6D5"/></g>
    <ellipse cx="100" cy="156" rx="38" ry="30" fill="#FF85B3" stroke="#EC4899" stroke-width="3"/><ellipse cx="100" cy="158" rx="22" ry="20" fill="#FFF0F6"/>
    <ellipse cx="78" cy="183" rx="13" ry="8" fill="#FFF9FC" stroke="#F48FB1" stroke-width="2.5"/><ellipse cx="122" cy="183" rx="13" ry="8" fill="#FFF9FC" stroke="#F48FB1" stroke-width="2.5"/>
    <ellipse cx="100" cy="112" rx="46" ry="39" fill="#FFF9FC" stroke="#F48FB1" stroke-width="3"/>
    <ellipse cx="67" cy="120" rx="8.5" ry="5" fill="#FF9EBB" opacity="0.75"/><ellipse cx="133" cy="120" rx="8.5" ry="5" fill="#FF9EBB" opacity="0.75"/>
    ${eyesMarkup}<ellipse cx="100" cy="117" rx="4" ry="3" fill="#FF6B9E"/>${mouthMarkup}
    ${hasRainbowBow ? `<g transform="translate(55, 66) rotate(-15)"><path d="M0 0 L-14 -9 L-14 9 Z" fill="#FF6B9E" stroke="#BE185D" stroke-width="2"/><path d="M0 0 L14 -9 L14 9 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="2"/><circle cx="0" cy="0" r="4.5" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/></g>` : ''}
    ${hasTiara ? `<g transform="translate(100, 72)"><path d="M-22 4 L-16 -14 L-6 -4 L0 -18 L6 -4 L16 -14 L22 4 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="2.2"/><circle cx="0" cy="-9" r="3.2" fill="#EC4899"/><circle cx="-11" cy="-5" r="2.2" fill="#60A5FA"/><circle cx="11" cy="-5" r="2.2" fill="#60A5FA"/></g>` : ''}
    ${hasWizardHat ? `<g transform="translate(100, 69)"><ellipse cx="0" cy="5" rx="34" ry="7" fill="#7E22CE" stroke="#4C1D95" stroke-width="2.2"/><path d="M-22 4 L0 -32 L22 4 Z" fill="#9333EA" stroke="#4C1D95" stroke-width="2.2"/><text x="-7" y="-5" font-size="13" fill="#FDE047">★</text></g>` : ''}
    ${hasStarGlasses ? `<g stroke="#F59E0B" stroke-width="2.4" fill="#FEF08A" fill-opacity="0.55"><polygon points="80,101 83,108 91,108 85,113 87,121 80,116 73,121 75,113 69,108 77,108"/><polygon points="120,101 123,108 131,108 125,113 127,121 120,116 113,121 115,113 109,108 117,108"/><line x1="91" y1="111" x2="109" y2="111" stroke="#F59E0B" stroke-width="2.5"/></g>` : ''}
    ${hasEggTartBadge ? `<g transform="translate(115, 154)"><circle cx="0" cy="0" r="10" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><circle cx="0" cy="0" r="6.5" fill="#F59E0B"/></g>` : ''}
    ${armsMarkup}
    ${hasWand ? `<g transform="translate(42, 132) rotate(-25)"><line x1="0" y1="24" x2="0" y2="-8" stroke="#F472B6" stroke-width="4" stroke-linecap="round"/><polygon points="0,-18 4,-10 13,-10 6,-4 8,5 0,0 -8,5 -6,-4 -13,-10 -4,-10" fill="#FDE047" stroke="#EA580C" stroke-width="1.8"/></g>` : ''}
    ${extraMoodDecor}
  </svg>`;
}

function getBobaKittySVG() {
  return `<svg viewBox="0 0 180 180" class="w-full h-full drop-shadow-sm">
    <circle cx="90" cy="95" r="68" fill="#F3E8FF" opacity="0.7"/>
    <polygon points="48,66 42,28 76,48" fill="#FFE4E6" stroke="#FB7185" stroke-width="3" stroke-linejoin="round"/><polygon points="52,58 48,37 68,49" fill="#FDA4AF"/>
    <polygon points="132,66 138,28 104,48" fill="#FFE4E6" stroke="#FB7185" stroke-width="3" stroke-linejoin="round"/><polygon points="128,58 132,37 112,49" fill="#FDA4AF"/>
    <ellipse cx="90" cy="106" rx="54" ry="48" fill="#FFF1F2" stroke="#FB7185" stroke-width="3"/>
    <path d="M82 62 L82 72 M90 60 L90 73 M98 62 L98 72" stroke="#FDA4AF" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="69" cy="92" r="5.8" fill="#3B254A"/><circle cx="67" cy="90" r="2" fill="#FFF"/><circle cx="111" cy="92" r="5.8" fill="#3B254A"/><circle cx="109" cy="90" r="2" fill="#FFF"/>
    <path d="M36 93 L52 96 M35 102 L52 102 M144 93 L128 96 M145 102 L128 102" stroke="#FB7185" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M82 100 Q86 106 90 100 Q94 106 98 100" stroke="#3B254A" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <g transform="translate(90, 134)"><rect x="-5" y="-34" width="7" height="20" rx="2" fill="#A855F7"/><polygon points="-18,-16 18,-16 14,22 -14,22" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.4"/><ellipse cx="0" cy="-16" rx="19" ry="4.5" fill="#FFF" stroke="#DB2777" stroke-width="2"/><circle cx="-7" cy="15" r="3" fill="#3B0764"/><circle cx="0" cy="16" r="3" fill="#3B0764"/><circle cx="7" cy="15" r="3" fill="#3B0764"/><circle cx="-4" cy="9" r="3" fill="#3B0764"/><circle cx="4" cy="9" r="3" fill="#3B0764"/></g>
    <ellipse cx="67" cy="134" rx="10" ry="7" fill="#FFF1F2" stroke="#FB7185" stroke-width="2.4"/><ellipse cx="113" cy="134" rx="10" ry="7" fill="#FFF1F2" stroke="#FB7185" stroke-width="2.4"/>
  </svg>`;
}

function getBoLoBearSVG() {
  return `<svg viewBox="0 0 180 180" class="w-full h-full drop-shadow-sm">
    <circle cx="90" cy="95" r="68" fill="#FEF3C7" opacity="0.75"/>
    <circle cx="52" cy="54" r="16" fill="#D97706" stroke="#92400E" stroke-width="3"/><circle cx="52" cy="54" r="8" fill="#FDE68A"/>
    <circle cx="128" cy="54" r="16" fill="#D97706" stroke="#92400E" stroke-width="3"/><circle cx="128" cy="54" r="8" fill="#FDE68A"/>
    <ellipse cx="90" cy="108" rx="52" ry="46" fill="#F59E0B" stroke="#92400E" stroke-width="3"/>
    <path d="M44 82 Q90 34 136 82 Q90 92 44 82 Z" fill="#FCD34D" stroke="#B45309" stroke-width="3"/>
    <path d="M62 63 L85 83 M82 55 L108 82 M104 58 L122 78" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M118 63 L95 83 M98 55 L72 82 M76 58 L58 78" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="80" y="47" width="20" height="10" rx="2.5" transform="rotate(-8 90 52)" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
    <ellipse cx="90" cy="112" rx="18" ry="13" fill="#FFFBEB"/><ellipse cx="90" cy="107" rx="5.5" ry="4" fill="#78350F"/>
    <path d="M84 115 Q90 121 96 115" stroke="#78350F" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="67" cy="99" r="5.2" fill="#451A03"/><circle cx="65.5" cy="97" r="1.8" fill="#FFF"/><circle cx="113" cy="99" r="5.2" fill="#451A03"/><circle cx="111.5" cy="97" r="1.8" fill="#FFF"/>
    <ellipse cx="56" cy="108" rx="7" ry="4" fill="#FB7185" opacity="0.65"/><ellipse cx="124" cy="108" rx="7" ry="4" fill="#FB7185" opacity="0.65"/>
  </svg>`;
}

function refreshAllMascotSVGs() {
  const mainContainer = document.getElementById('mochiMainSvgContainer');
  if (mainContainer) mainContainer.innerHTML = getMochiBunnySVG(appState.mochiMood);
  const quizReaction = document.getElementById('quizMochiReactionSvg');
  if (quizReaction) quizReaction.innerHTML = getMochiBunnySVG(appState.mochiMood);
  const dressupStage = document.getElementById('dressupMochiStage');
  if (dressupStage) dressupStage.innerHTML = getMochiBunnySVG('cheer');
  const kittyMini = document.getElementById('bobaKittyMini');
  if (kittyMini) kittyMini.innerHTML = getBobaKittySVG();
  const bearMini = document.getElementById('boloBearMini');
  if (bearMini) bearMini.innerHTML = getBoLoBearSVG();
  const lessonBear = document.getElementById('lessonBearAvatar');
  if (lessonBear) lessonBear.innerHTML = getBoLoBearSVG();
  const cafeKitty = document.getElementById('cafeKittyHeaderSvg');
  if (cafeKitty) cafeKitty.innerHTML = getBobaKittySVG();
}

const mathsJokes = [
  "Why was 6 afraid of 7 in Mong Kok? Because 7, 8 (ate), 9 — and then ate an egg tart too! 🥧😂",
  "Why did the obtuse angle go to Repulse Bay beach? Because it was over 90 degrees! 🏖️☀️",
  "What is Boba Kitty's favourite subject at school? Purr-centages and Meow-tiplication! 🧋🐱",
  "Why did Mochi wear glasses during Maths class? Because it improves di-vision! 👓✨",
  "What kind of bun loves geometry? BoLo the Pi-neapple Bun Bear! 🥯🐻",
  "Why do plants hate maths? Because it gives them square roots! 🌱😆",
  "How does an MTR train stay so smart? It keeps training its mental maths on every track! 🚇⚡",
  "Why did the two 4s skip dim sum lunch? Because they already 8 (ate)! 🥟🥢"
];

function tellRandomJoke() {
  playSound('pop');
  const joke = mathsJokes[Math.floor(Math.random() * mathsJokes.length)];
  document.getElementById('mochiSpeechText').textContent = `"${joke}"`;
  triggerMochiAnimation('mochi-jump');
}

function pokeMochi() {
  appState.mochiMood = 'cheer';
  refreshAllMascotSVGs();
  tellRandomJoke();
  setTimeout(() => { appState.mochiMood = 'happy'; refreshAllMascotSVGs(); }, 2200);
}

function triggerMochiAnimation(animClass) {
  const el = document.getElementById('mochiCompanionWrapper');
  if (!el) return;
  el.classList.remove('mochi-jump', 'mochi-wobble');
  void el.offsetWidth;
  el.classList.add(animClass);
}

const curriculumTopics = [
  { id: 'p1_add', band: 'P1-P2', grades: 'Primary 1 – 2', emoji: '🍓', color: 'pink', title: 'Addition & Subtraction Party', subtitle: 'Sum, Difference & Number Bonds with Dim Sum & Strawberries!', playgroundType: 'dimsum_counter',
    conceptHTML: `<div class="bg-pink-50 rounded-2xl p-4 border-2 border-pink-200 space-y-2"><h3 class="bubbly text-xl text-pink-700">🍓 Putting Together & Taking Away!</h3><p class="text-sm sm:text-base font-bold text-slate-700">In English Maths, <span class="text-pink-600 underline">Addition (+)</span> finds the <strong>Sum</strong> or <strong>Total</strong> ("altogether"). <span class="text-purple-600 underline">Subtraction (−)</span> finds the <strong>Difference</strong> ("how many are left").</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-pink-200">🥟 Example: 8 Har Gow + 5 Siu Mai = <span class="text-pink-600">13 Dim Sum altogether!</span></div></div>`,
    steps: ["Step 1 🌟: Look for clue words! 'Altogether', 'Total', and 'Sum' mean ADD (+).", "Step 2 🍓: 'Left', 'Remain', and 'Difference between' mean SUBTRACT (−).", "Step 3 🪄: Make 10 Trick! For 8 + 5, borrow 2 from 5 to make 10 first: (8 + 2) + 3 = 13!"] },
  { id: 'p1_hkd', band: 'P1-P2', grades: 'Primary 1 – 2', emoji: '🪙', color: 'amber', title: 'HKD Coins & Octopus Shopping', subtitle: 'Count Hong Kong $1, $2, $5, $10 coins & pay with Octopus Card!', playgroundType: 'hkd_wallet',
    conceptHTML: `<div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 space-y-2"><h3 class="bubbly text-xl text-amber-800">🪙 Hong Kong Dollars & Cents!</h3><p class="text-sm sm:text-base font-bold text-slate-700">In Hong Kong, we use wavy bronze & silver coins and colourful banknotes! When shopping or tapping an <strong>Octopus Card</strong>:</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-amber-200">💳 <strong>Change / Remaining Balance</strong> = Money You Have − Price of Item!</div></div>`,
    steps: ["Step 1 🪙: Sort HKD coins from largest value to smallest ($10 ➔ $5 ➔ $2 ➔ $1).", "Step 2 🧮: Skip-count big coins first so you never lose track!", "Step 3 💳: Octopus Card check: Remaining Value = Starting Balance − Fare / Price."] },
  { id: 'p1_clock', band: 'P1-P2', grades: 'Primary 1 – 2', emoji: '⏰', color: 'purple', title: 'Shapes & Kawaii Clocks', subtitle: "Tell time (o'clock, half past, minutes) & spot 2D shapes!", playgroundType: 'kawaii_clock',
    conceptHTML: `<div class="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200 space-y-2"><h3 class="bubbly text-xl text-purple-800">⏰ Short Hand vs. Long Hand!</h3><p class="text-sm sm:text-base font-bold text-slate-700">A clock has <strong>60 minutes</strong> in 1 hour. Each big number jump is <strong>5 minutes</strong>!</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-purple-200">🌸 Short Pink Hand = <strong>Hour</strong> | Long Purple Hand = <strong>Minutes</strong>!</div></div>`,
    steps: ["Step 1 ⏰: When the long minute hand points to 12, we say 'o'clock' (e.g., 3:00 = 3 o'clock).", "Step 2 🍰: Pointing to 6 is 30 minutes = 'half past'!", "Step 3 ✨: Pointing to 3 is 'quarter past' (:15), and 9 is 'quarter to' (:45)!"] },
  { id: 'p3_mult', band: 'P3-P4', grades: 'Primary 3 – 4', emoji: '🪄', color: 'purple', title: 'Multiplication & Division Magic', subtitle: 'Product, Quotient & Remainder with Equal Sharing!', playgroundType: 'boba_groups',
    conceptHTML: `<div class="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200 space-y-2"><h3 class="bubbly text-xl text-purple-800">🪄 Equal Groups & Leftovers!</h3><p class="text-sm sm:text-base font-bold text-slate-700"><strong>Multiplication (×)</strong> gives the <strong>Product</strong> of equal groups. <strong>Division (÷)</strong> splits items equally to find the <strong>Quotient</strong> and any leftover <strong>Remainder</strong>!</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-purple-200">🧋 14 Boba Pearls ÷ 4 cups = <strong>3 pearls each</strong> (Quotient) with <strong>Remainder 2</strong>!</div></div>`,
    steps: ["Step 1 ✖️: Product = Groups × Items in each group (e.g. 4 boxes × 6 buns = 24 buns).", "Step 2 ➗: When dividing, ask: 'What times divisor gets closest without going over?'", "Step 3 🎁: Always check: Remainder MUST be smaller than the divisor!"] },
  { id: 'p3_frac', band: 'P3-P4', grades: 'Primary 3 – 4', emoji: '🥧', color: 'amber', title: 'Fractions HK Bakery', subtitle: 'Slice Egg Tarts & Cakes to master Numerator & Denominator!', playgroundType: 'fraction_bakery',
    conceptHTML: `<div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 space-y-2"><h3 class="bubbly text-xl text-amber-800">🥧 Sharing Delicious HK Egg Tarts!</h3><p class="text-sm sm:text-base font-bold text-slate-700">A <strong>Fraction</strong> shows equal parts of one whole tart! The top number is the <strong>Numerator</strong> (slices eaten), and the bottom number is the <strong>Denominator</strong> (total equal slices).</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-amber-200">💡 Memory Trick: <strong>N</strong>umerator = <strong>N</strong>orth (Up) | <strong>D</strong>enominator = <strong>D</strong>own!</div></div>`,
    steps: ["Step 1 🥧: Count ALL equal slices first—that goes on the bottom (Denominator).", "Step 2 🍓: Count the coloured/selected slices—that goes on top (Numerator).", "Step 3 ➕: Adding fractions with the SAME denominator? Only add the top numbers! (2/8 + 3/8 = 5/8)."] },
  { id: 'p3_area', band: 'P3-P4', grades: 'Primary 3 – 4', emoji: '🌷', color: 'emerald', title: 'Perimeter & Area Flower Garden', subtitle: 'Build cute flower fences (Perimeter) & grassy tiles (Area)!', playgroundType: 'garden_builder',
    conceptHTML: `<div class="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 space-y-2"><h3 class="bubbly text-xl text-emerald-800">🌷 Fence Outside vs. Grass Inside!</h3><p class="text-sm sm:text-base font-bold text-slate-700"><strong>Perimeter</strong> is the distance <em>all the way around</em> the outside fence. <strong>Area</strong> is the space <em>covering the inside</em> in square units (cm² or m²).</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-emerald-200">📏 Rectangle: <strong>Perimeter</strong> = (Length + Width) × 2 | <strong>Area</strong> = Length × Width</div></div>`,
    steps: ["Step 1 🚧: Think 'Rim' in Pe-RIM-eter! Walk around all 4 sides: (L + W) × 2.", "Step 2 🟩: For Area, multiply Length × Width to count all inside squares!", "Step 3 ✨: Check units! Perimeter uses cm or m; Area uses square units (cm² or m²)."] },
  { id: 'p5_pct', band: 'P5-P6', grades: 'Primary 5 – 6', emoji: '🛍️', color: 'pink', title: 'Percentages & Causeway Bay Shopping', subtitle: 'Calculate % Discounts ("20% OFF!") & convert Fractions/Decimals!', playgroundType: 'discount_shop',
    conceptHTML: `<div class="bg-pink-50 rounded-2xl p-4 border-2 border-pink-200 space-y-2"><h3 class="bubbly text-xl text-pink-700">🛍️ Smart Sale Shopping in Causeway Bay!</h3><p class="text-sm sm:text-base font-bold text-slate-700"><strong>Percent (%)</strong> means "out of 100" (e.g., 25% = 25/100 = 1/4 = 0.25). Watch out for HK shop signs: in English, <strong>"20% OFF"</strong> means you pay <strong>80%</strong> of the original price!</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-pink-200">🎀 Note: English "20% OFF" = 中文「八折」(Pay 80%)! Don't mix them up!</div></div>`,
    steps: ["Step 1 💯: 'Percent' means ÷ 100. So 30% = 0.3 or 30/100.", "Step 2 🏷️: If a $200 backpack is '20% OFF', Discount = $200 × 20% = $40 saved!", "Step 3 💖: Selling Price = Original Price × (100% − Discount%) = $200 × 80% = $160!"] },
  { id: 'p5_speed', band: 'P5-P6', grades: 'Primary 5 – 6', emoji: '🚇', color: 'emerald', title: 'Speed, Distance & Time (MTR & Ferry)', subtitle: 'Zoom across Hong Kong on the MTR & Star Ferry with the DST Triangle!', playgroundType: 'mtr_simulator',
    conceptHTML: `<div class="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 space-y-2"><h3 class="bubbly text-xl text-emerald-800">🚇 Zooming Across Victoria Harbour!</h3><p class="text-sm sm:text-base font-bold text-slate-700"><strong>Speed</strong> tells us how fast an MTR train or Star Ferry travels per hour (km/h) or per second (m/s)!</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-emerald-200">🔺 Magic Triangle: <strong>Distance = Speed × Time</strong> | <strong>Speed = Distance ÷ Time</strong></div></div>`,
    steps: ["Step 1 🔺: Put D (Distance) at the top of your triangle, and S × T at the bottom!", "Step 2 ⏱️: Watch time units! 30 minutes = 0.5 hours (half an hour), 15 minutes = 0.25 hours.", "Step 3 ⛴️: Speed = Distance ÷ Time. E.g., 120 km in 2 hours = 60 km/h!"] },
  { id: 'p5_alg', band: 'P5-P6', grades: 'Primary 5 – 6', emoji: '⚖️', color: 'purple', title: 'Simple Algebra Mystery Scale', subtitle: 'Solve mystery letter equations (x & y) like a Kawaii Detective!', playgroundType: 'algebra_scale',
    conceptHTML: `<div class="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200 space-y-2"><h3 class="bubbly text-xl text-purple-800">⚖️ Mystery Box Detective (Solving for x)!</h3><p class="text-sm sm:text-base font-bold text-slate-700">In <strong>Algebra</strong>, a letter like <strong>x</strong> or <strong>y</strong> is simply a cute mystery gift box holding a secret number! Keep both sides of the equals sign (=) balanced!</p><div class="bg-white rounded-xl p-3 text-sm font-extrabold text-slate-700 border border-purple-200">🎁 Example: If <strong>2x + 3 = 11</strong>, take away 3 from both sides ➔ 2x = 8 ➔ <strong>x = 4</strong>!</div></div>`,
    steps: ["Step 1 ⚖️: Think of '=' as a balanced seesaw—whatever you do to the left, do to the right!", "Step 2 🔄: Undo addition (+) with subtraction (−), and undo multiplication (×) with division (÷).", "Step 3 ✅: Plug your answer back into x to test if both sides match!"] }
];

let activeGradeFilter = 'ALL';

function filterGradeBand(band) {
  playSound('pop');
  activeGradeFilter = band;
  document.querySelectorAll('.grade-pill').forEach(btn => {
    btn.classList.remove('bg-pink-500', 'text-white', 'shadow-[0_3px_0_#be185d]');
  });
  const activeBtn = document.getElementById(`band-${band}`);
  if (activeBtn) activeBtn.classList.add('bg-pink-500', 'text-white', 'shadow-[0_3px_0_#be185d]');
  renderTopicsHub();
}

function renderTopicsHub() {
  const grid = document.getElementById('topicsGrid');
  const filtered = activeGradeFilter === 'ALL' ? curriculumTopics : curriculumTopics.filter(t => t.band === activeGradeFilter);
  const borderMap = { pink: 'border-pink-200 hover:border-pink-400', amber: 'border-amber-200 hover:border-amber-400', purple: 'border-purple-200 hover:border-purple-400', emerald: 'border-emerald-200 hover:border-emerald-400' };
  const badgeMap = { pink: 'bg-pink-100 text-pink-800', amber: 'bg-amber-100 text-amber-900', purple: 'bg-purple-100 text-purple-800', emerald: 'bg-emerald-100 text-emerald-800' };
  grid.innerHTML = filtered.map(topic => `
    <div class="bg-white rounded-3xl p-5 border-4 ${borderMap[topic.color]} shadow-md transition transform hover:-translate-y-1 flex flex-col justify-between space-y-4">
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold px-3 py-1 rounded-full ${badgeMap[topic.color]}">${topic.grades}</span>
          <span class="text-3xl">${topic.emoji}</span>
        </div>
        <h3 class="text-xl font-bold text-slate-800 leading-snug">${topic.title}</h3>
        <p class="text-sm font-semibold text-slate-500">${topic.subtitle}</p>
      </div>
      <div class="grid grid-cols-2 gap-2.5 pt-2">
        <button onclick="selectTopic('${topic.id}', 'lesson')" class="btn-kawaii bg-purple-100 hover:bg-purple-200 text-purple-900 bubbly font-bold py-2 px-3 rounded-2xl text-xs sm:text-sm border-2 border-purple-200">🎨 Playground</button>
        <button onclick="selectTopic('${topic.id}', 'quiz')" class="btn-kawaii bg-pink-500 hover:bg-pink-600 text-white bubbly font-bold py-2 px-3 rounded-2xl text-xs sm:text-sm shadow-[0_3px_0_#be185d]">🌟 Practice Quiz</button>
      </div>
    </div>`).join('');
}

function populateTopicDropdowns() {
  const opts = curriculumTopics.map(t => `<option value="${t.id}">${t.emoji} [${t.band}] ${t.title}</option>`).join('');
  document.getElementById('topicQuickSelect').innerHTML = opts;
  document.getElementById('quizTopicSelect').innerHTML = `<option value="ALL">🌈 Mix All HK Topics (P1–P6)</option>` + opts;
}

function selectTopic(topicId, targetTab = 'lesson') {
  playSound('pop');
  appState.currentTopicId = topicId;
  appState.lessonStepIdx = 0;
  const topic = curriculumTopics.find(t => t.id === topicId) || curriculumTopics[0];
  document.getElementById('currentLevelBadge').textContent = `Level: ${topic.band} • ${topic.title}`;
  document.getElementById('topicQuickSelect').value = topic.id;
  document.getElementById('quizTopicSelect').value = topic.id;
  renderLessonView();
  loadNextQuizQuestion();
  switchTab(targetTab);
}

function renderLessonView() {
  const topic = curriculumTopics.find(t => t.id === appState.currentTopicId) || curriculumTopics[0];
  document.getElementById('lessonGradeTag').textContent = topic.grades;
  document.getElementById('lessonTitle').textContent = `${topic.emoji} ${topic.title}`;
  document.getElementById('lessonConceptBox').innerHTML = topic.conceptHTML;
  renderLessonStep();
  renderInteractivePlayground(topic.playgroundType);
}

function renderLessonStep() {
  const topic = curriculumTopics.find(t => t.id === appState.currentTopicId) || curriculumTopics[0];
  const total = topic.steps.length;
  const idx = appState.lessonStepIdx % total;
  document.getElementById('stepProgressBadge').textContent = `Step ${idx + 1} / ${total}`;
  document.getElementById('stepDisplayArea').textContent = topic.steps[idx];
}

function nextLessonStep() {
  playSound('pop');
  const topic = curriculumTopics.find(t => t.id === appState.currentTopicId);
  appState.lessonStepIdx = (appState.lessonStepIdx + 1) % topic.steps.length;
  renderLessonStep();
}

function prevLessonStep() {
  playSound('pop');
  const topic = curriculumTopics.find(t => t.id === appState.currentTopicId);
  appState.lessonStepIdx = (appState.lessonStepIdx - 1 + topic.steps.length) % topic.steps.length;
  renderLessonStep();
}

let pgDimSumA = 6, pgDimSumB = 4, pgDimSumOp = '+';
let pgWalletCoins = [10, 5, 2];
let pgClockHour = 3, pgClockMin = 30;
let pgBobaTotal = 14, pgBobaCups = 4;
let pgTartDenominator = 8, pgTartSelected = [true, true, true, false, false, false, false, false];
let pgGardenW = 5, pgGardenH = 3;
let pgShopPrice = 200, pgShopDiscount = 20;
let pgSpeed = 60, pgTime = 2;
let pgAlgA = 2, pgAlgX = 4, pgAlgB = 3;

function renderInteractivePlayground(type) {
  const container = document.getElementById('playgroundContainer');
  const titleEl = document.getElementById('playgroundTitle');
  if (type === 'dimsum_counter') {
    titleEl.textContent = '🥟 Interactive Dim Sum Steamer Counter';
    const res = pgDimSumOp === '+' ? pgDimSumA + pgDimSumB : Math.max(0, pgDimSumA - pgDimSumB);
    container.innerHTML = `<div class="space-y-4"><div class="flex flex-wrap items-center justify-center gap-4 bg-pink-50 rounded-2xl p-4 border-2 border-pink-200">
      <div class="text-center"><p class="text-xs font-extrabold text-pink-700 mb-1">Basket A (Har Gow)</p><div class="flex items-center gap-2"><button onclick="updateDimSum('A', -1)" class="btn-kawaii w-8 h-8 rounded-full bg-white border-2 border-pink-300 font-black">−</button><span class="bubbly text-2xl text-pink-600 w-8">${pgDimSumA}</span><button onclick="updateDimSum('A', 1)" class="btn-kawaii w-8 h-8 rounded-full bg-white border-2 border-pink-300 font-black">+</button></div></div>
      <button onclick="toggleDimSumOp()" class="btn-kawaii px-4 py-2 rounded-2xl bg-purple-500 text-white bubbly text-xl shadow-sm">${pgDimSumOp} (Tap to Switch)</button>
      <div class="text-center"><p class="text-xs font-extrabold text-purple-700 mb-1">Basket B (Siu Mai)</p><div class="flex items-center gap-2"><button onclick="updateDimSum('B', -1)" class="btn-kawaii w-8 h-8 rounded-full bg-white border-2 border-purple-300 font-black">−</button><span class="bubbly text-2xl text-purple-600 w-8">${pgDimSumB}</span><button onclick="updateDimSum('B', 1)" class="btn-kawaii w-8 h-8 rounded-full bg-white border-2 border-purple-300 font-black">+</button></div></div>
    </div>
    <div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 min-h-[120px] flex flex-wrap items-center justify-center gap-2 text-3xl">${pgDimSumOp === '+' ? ('🥟'.repeat(pgDimSumA) + ' <span class="text-xl font-black text-pink-500 mx-1">+</span> ' + '🧆'.repeat(pgDimSumB)) : Array.from({length: pgDimSumA}).map((_, i) => i >= pgDimSumA - pgDimSumB ? '<span class="opacity-25 line-through">🥟</span>' : '🥟').join('')}</div>
    <div class="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 text-center"><p class="bubbly text-2xl text-emerald-800">${pgDimSumA} ${pgDimSumOp} ${pgDimSumB} = <span class="text-pink-600 text-3xl">${res}</span> (${pgDimSumOp === '+' ? 'Sum / Altogether' : 'Difference / Left'})</p></div></div>`;
  } else if (type === 'hkd_wallet') {
    titleEl.textContent = '🪙 Interactive HKD Coin Purse & Octopus Tray';
    const total = pgWalletCoins.reduce((a, b) => a + b, 0);
    const coinStyle = { 1: 'bg-slate-200 border-slate-400 text-slate-800 w-11 h-11', 2: 'bg-amber-200 border-amber-500 text-amber-900 w-12 h-12 rounded-2xl', 5: 'bg-slate-300 border-slate-500 text-slate-900 w-13 h-13', 10: 'bg-gradient-to-br from-slate-200 via-amber-300 to-slate-300 border-amber-600 text-amber-950 w-14 h-14', 20: 'bg-sky-200 border-sky-500 text-sky-900 px-3 py-2 rounded-xl' };
    container.innerHTML = `<div class="space-y-4"><p class="text-sm font-bold text-slate-600">Tap HKD coins/notes below to add them into Mochi's Purse! Click any coin inside the purse to remove it.</p>
      <div class="flex flex-wrap items-center gap-2.5">${[1,2,5,10,20].map(val => `<button onclick="addHkdCoin(${val})" class="btn-kawaii bg-amber-100 hover:bg-amber-200 border-2 border-amber-400 bubbly font-bold px-3.5 py-2 rounded-2xl text-amber-950 text-sm">+ HK$${val} ${val === 20 ? '💵 Note' : '🪙 Coin'}</button>`).join('')}<button onclick="clearHkdCoins()" class="btn-kawaii bg-rose-100 text-rose-700 border-2 border-rose-300 font-bold px-3 py-2 rounded-2xl text-xs">Clear Tray</button></div>
      <div class="bg-pink-50/80 rounded-2xl p-4 border-2 border-dashed border-pink-300 min-h-[130px] flex flex-wrap items-center gap-2.5">${pgWalletCoins.length === 0 ? '<p class="text-slate-400 font-bold mx-auto">Purse is empty! Tap + HK$ buttons above!</p>' : pgWalletCoins.map((c, idx) => `<button onclick="removeHkdCoin(${idx})" title="Remove $${c}" class="btn-kawaii ${coinStyle[c]} rounded-full border-4 flex items-center justify-center bubbly font-bold shadow-sm">$${c}</button>`).join('')}</div>
      <div class="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl p-4 border-2 border-emerald-300 flex flex-wrap items-center justify-between gap-2"><div><span class="text-xs font-extrabold uppercase text-emerald-700">Total Amount in Purse</span><p class="bubbly text-3xl text-emerald-900">HK$ ${total}</p></div><div class="text-right text-xs sm:text-sm font-extrabold text-emerald-800">${total >= 18 ? `✅ Enough to buy a HK$18 Bubble Tea! (Change: HK$${total - 18})` : `🧋 Add HK$${18 - total} more to buy a HK$18 Bubble Tea!`}</div></div></div>`;
  } else if (type === 'kawaii_clock') {
    titleEl.textContent = '⏰ Interactive Kawaii Flower Clock';
    const minAngle = pgClockMin * 6;
    const hourAngle = (pgClockHour % 12) * 30 + pgClockMin * 0.5;
    const padMin = String(pgClockMin).padStart(2, '0');
    let englishPhrase = `${pgClockHour}:${padMin}`;
    if (pgClockMin === 0) englishPhrase = `${pgClockHour} o'clock`;
    else if (pgClockMin === 15) englishPhrase = `Quarter past ${pgClockHour}`;
    else if (pgClockMin === 30) englishPhrase = `Half past ${pgClockHour}`;
    else if (pgClockMin === 45) englishPhrase = `Quarter to ${(pgClockHour % 12) + 1}`;
    else if (pgClockMin < 30) englishPhrase = `${pgClockMin} minutes past ${pgClockHour}`;
    else englishPhrase = `${60 - pgClockMin} minutes to ${(pgClockHour % 12) + 1}`;
    container.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"><div class="flex justify-center"><svg viewBox="0 0 220 220" class="w-56 h-56"><circle cx="110" cy="110" r="98" fill="#FFF0F6" stroke="#F472B6" stroke-width="8"/>${Array.from({length: 12}).map((_, i) => { const n = i + 1; const rad = ((n * 30) - 90) * Math.PI / 180; const x = 110 + 76 * Math.cos(rad); const y = 116 + 76 * Math.sin(rad); return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-size="16" font-weight="bold" fill="#6B21A8">${n}</text>`; }).join('')}<line x1="110" y1="110" x2="${110 + 48 * Math.sin(hourAngle * Math.PI / 180)}" y2="${110 - 48 * Math.cos(hourAngle * Math.PI / 180)}" stroke="#EC4899" stroke-width="7" stroke-linecap="round"/><line x1="110" y1="110" x2="${110 + 70 * Math.sin(minAngle * Math.PI / 180)}" y2="${110 - 70 * Math.cos(minAngle * Math.PI / 180)}" stroke="#8B5CF6" stroke-width="4.5" stroke-linecap="round"/><circle cx="110" cy="110" r="7" fill="#F59E0B"/></svg></div>
      <div class="space-y-3"><div class="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200 text-center"><span class="text-xs font-extrabold uppercase text-purple-600">Digital & English Time</span><p class="bubbly text-3xl text-purple-900">${pgClockHour}:${padMin}</p><p class="text-base font-extrabold text-pink-600 mt-1">"${englishPhrase}"</p></div>
      <div class="grid grid-cols-2 gap-2"><button onclick="adjustClock(1, 0)" class="btn-kawaii bg-pink-100 text-pink-800 font-extrabold py-2 rounded-xl border-2 border-pink-300 text-sm">+1 Hour</button><button onclick="adjustClock(0, 5)" class="btn-kawaii bg-purple-100 text-purple-800 font-extrabold py-2 rounded-xl border-2 border-purple-300 text-sm">+5 Mins</button><button onclick="adjustClock(0, 15)" class="btn-kawaii bg-amber-100 text-amber-900 font-extrabold py-2 rounded-xl border-2 border-amber-300 text-sm">+15 Mins</button><button onclick="adjustClock(0, 30)" class="btn-kawaii bg-emerald-100 text-emerald-900 font-extrabold py-2 rounded-xl border-2 border-emerald-300 text-sm">+30 Mins</button></div></div></div>`;
  } else if (type === 'boba_groups') {
    titleEl.textContent = '🧋 Equal Boba Cups Divider (Quotient & Remainder)';
    const quotient = Math.floor(pgBobaTotal / pgBobaCups);
    const remainder = pgBobaTotal % pgBobaCups;
    container.innerHTML = `<div class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-purple-50 p-4 rounded-2xl border-2 border-purple-200"><div><label class="text-xs font-extrabold text-purple-800">Total Tapioca Pearls: <span class="text-lg">${pgBobaTotal}</span></label><input type="range" min="4" max="25" value="${pgBobaTotal}" oninput="pgBobaTotal=+this.value;renderInteractivePlayground('boba_groups')" class="w-full accent-pink-500"/></div><div><label class="text-xs font-extrabold text-purple-800">Number of Cups (Divisor): <span class="text-lg">${pgBobaCups}</span></label><input type="range" min="2" max="6" value="${pgBobaCups}" oninput="pgBobaCups=+this.value;renderInteractivePlayground('boba_groups')" class="w-full accent-purple-600"/></div></div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">${Array.from({length: pgBobaCups}).map((_, idx) => `<div class="bg-pink-50 rounded-2xl p-3 border-2 border-pink-200 text-center"><p class="text-xs font-extrabold text-pink-700 mb-1">Cup #${idx + 1}</p><div class="min-h-[42px] flex flex-wrap justify-center gap-1">${'⚫'.repeat(quotient) || '<span class="text-xs text-slate-400">0</span>'}</div></div>`).join('')}</div>
      <div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-300 flex flex-wrap items-center justify-between gap-2"><p class="bubbly text-xl text-amber-950">${pgBobaTotal} ÷ ${pgBobaCups} = <span class="text-purple-700">${quotient}</span>${remainder > 0 ? ` R <span class="text-pink-600">${remainder}</span>` : '(Exact!)'}</p><span class="text-sm font-extrabold text-amber-900">Leftover Pearls (Remainder): ${remainder > 0 ? '⚫'.repeat(remainder) : 'None! 🎉'}</span></div></div>`;
  } else if (type === 'fraction_bakery') {
    titleEl.textContent = '🥧 Clickable HK Egg Tart Fraction Slicer!';
    const num = pgTartSelected.filter(Boolean).length;
    const den = pgTartDenominator;
    let slicesSvg = '';
    for (let i = 0; i < den; i++) {
      const startAngle = (i * 360 / den) - 90;
      const endAngle = ((i + 1) * 360 / den) - 90;
      const x1 = 100 + 82 * Math.cos(startAngle * Math.PI / 180);
      const y1 = 100 + 82 * Math.sin(startAngle * Math.PI / 180);
      const x2 = 100 + 82 * Math.cos(endAngle * Math.PI / 180);
      const y2 = 100 + 82 * Math.sin(endAngle * Math.PI / 180);
      const largeArc = (360 / den) > 180 ? 1 : 0;
      const active = pgTartSelected[i];
      slicesSvg += `<path d="M100,100 L${x1},${y1} A82,82 0 ${largeArc},1 ${x2},${y2} Z" fill="${active ? '#FBBF24' : '#FEF3C7'}" stroke="${active ? '#D97706' : '#FDE68A'}" stroke-width="3" class="cursor-pointer transition hover:opacity-85" onclick="toggleTartSlice(${i})"/>`;
    }
    container.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"><div class="text-center"><p class="text-xs font-extrabold text-amber-800 mb-1">Tap slices on the Egg Tart to eat/put back!</p><svg viewBox="0 0 200 200" class="w-56 h-56 mx-auto drop-shadow"><circle cx="100" cy="100" r="90" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>${slicesSvg}</svg></div>
      <div class="space-y-4"><div class="flex flex-wrap gap-2">${[2,4,6,8].map(d => `<button onclick="setTartSlices(${d})" class="btn-kawaii px-3 py-1.5 rounded-xl bubbly font-bold text-sm border-2 ${den === d ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-amber-50 text-amber-800 border-amber-200'}">Cut ${d} Slices</button>`).join('')}</div>
      <div class="bg-pink-50 rounded-2xl p-4 border-2 border-pink-200 text-center"><p class="text-xs font-extrabold uppercase text-pink-600 mb-1">Selected Egg Tart Fraction</p><div class="inline-flex flex-col items-center bubbly text-3xl text-slate-800"><span class="text-pink-600 border-b-4 border-slate-700 px-4">${num} <span class="text-xs font-body">(Numerator)</span></span><span class="text-purple-700 px-4 pt-1">${den} <span class="text-xs font-body">(Denominator)</span></span></div><p class="text-sm font-extrabold text-slate-600 mt-2">Decimal: ${(num / den).toFixed(2)} | Percentage: ${Math.round((num / den) * 100)}%</p></div></div></div>`;
  } else if (type === 'garden_builder') {
    titleEl.textContent = '🌷 Flower Garden Perimeter & Area Grid';
    const area = pgGardenW * pgGardenH;
    const perim = 2 * (pgGardenW + pgGardenH);
    container.innerHTML = `<div class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-200"><div><label class="text-xs font-extrabold text-emerald-800">Length: ${pgGardenW} m</label><input type="range" min="2" max="8" value="${pgGardenW}" oninput="pgGardenW=+this.value;renderInteractivePlayground('garden_builder')" class="w-full accent-emerald-600"/></div><div><label class="text-xs font-extrabold text-emerald-800">Width: ${pgGardenH} m</label><input type="range" min="2" max="6" value="${pgGardenH}" oninput="pgGardenH=+this.value;renderInteractivePlayground('garden_builder')" class="w-full accent-pink-500"/></div></div>
      <div class="flex justify-center py-2 overflow-x-auto"><div class="inline-grid gap-1 p-2.5 bg-amber-200 border-4 border-amber-500 rounded-xl shadow-inner" style="grid-template-columns: repeat(${pgGardenW}, minmax(34px, 38px));">${Array.from({length: area}).map(() => `<div class="w-9 h-9 bg-emerald-200 border border-emerald-400 rounded flex items-center justify-center text-base">🌷</div>`).join('')}</div></div>
      <div class="grid grid-cols-2 gap-3 text-center"><div class="bg-amber-50 p-3 rounded-2xl border-2 border-amber-300"><span class="text-xs font-extrabold text-amber-800 uppercase">🚧 Fence Perimeter</span><p class="bubbly text-xl text-amber-950">(${pgGardenW} + ${pgGardenH}) × 2 = ${perim} m</p></div><div class="bg-emerald-50 p-3 rounded-2xl border-2 border-emerald-300"><span class="text-xs font-extrabold text-emerald-800 uppercase">🟩 Grass Area</span><p class="bubbly text-xl text-emerald-950">${pgGardenW} × ${pgGardenH} = ${area} m²</p></div></div></div>`;
  } else if (type === 'discount_shop') {
    titleEl.textContent = '🛍️ Causeway Bay Boutique % Discount Calculator';
    const saved = Math.round(pgShopPrice * (pgShopDiscount / 100));
    const finalPrice = pgShopPrice - saved;
    container.innerHTML = `<div class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-pink-50 p-4 rounded-2xl border-2 border-pink-200"><div><label class="text-xs font-extrabold text-pink-800">Original Tag Price: HK$${pgShopPrice}</label><input type="range" min="50" max="500" step="10" value="${pgShopPrice}" oninput="pgShopPrice=+this.value;renderInteractivePlayground('discount_shop')" class="w-full accent-pink-500"/></div><div><label class="text-xs font-extrabold text-purple-800">Sale Sign: ${pgShopDiscount}% OFF!</label><input type="range" min="10" max="50" step="5" value="${pgShopDiscount}" oninput="pgShopDiscount=+this.value;renderInteractivePlayground('discount_shop')" class="w-full accent-purple-600"/></div></div>
      <div class="bg-white rounded-2xl p-4 border-2 border-purple-200 space-y-2"><div class="flex justify-between text-sm font-extrabold"><span class="text-pink-600">You Pay (${100 - pgShopDiscount}%)</span><span class="text-emerald-600">You Save (${pgShopDiscount}% OFF)</span></div><div class="w-full h-7 rounded-full overflow-hidden flex border-2 border-slate-200"><div style="width:${100 - pgShopDiscount}%" class="bg-pink-400 flex items-center justify-center text-xs font-extrabold text-white">$${finalPrice}</div><div style="width:${pgShopDiscount}%" class="bg-emerald-400 flex items-center justify-center text-xs font-extrabold text-emerald-950">-$${saved}</div></div></div>
      <div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-300 flex flex-wrap items-center justify-between"><div><p class="text-xs font-extrabold text-amber-800">Selling Price Formula:</p><p class="font-extrabold text-slate-700">$${pgShopPrice} × (1 − ${pgShopDiscount}%) = $${pgShopPrice} × ${(100 - pgShopDiscount)/100}</p></div><p class="bubbly text-3xl text-pink-600">Pay: HK$${finalPrice}</p></div></div>`;
  } else if (type === 'mtr_simulator') {
    titleEl.textContent = '🚇 MTR Express Speed × Time = Distance Simulator';
    const dist = pgSpeed * pgTime;
    container.innerHTML = `<div class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-200"><div><label class="text-xs font-extrabold text-emerald-800">Train Speed: ${pgSpeed} km/h</label><input type="range" min="20" max="120" step="10" value="${pgSpeed}" oninput="pgSpeed=+this.value;renderInteractivePlayground('mtr_simulator')" class="w-full accent-emerald-600"/></div><div><label class="text-xs font-extrabold text-purple-800">Travel Time: ${pgTime} hour(s)</label><input type="range" min="0.5" max="4" step="0.5" value="${pgTime}" oninput="pgTime=+this.value;renderInteractivePlayground('mtr_simulator')" class="w-full accent-purple-600"/></div></div>
      <div class="bg-sky-50 rounded-2xl p-4 border-2 border-sky-200 relative overflow-hidden"><div class="flex justify-between text-xs font-extrabold text-sky-800 mb-3"><span>📍 Hong Kong Station</span><span>📍 Destination (${dist} km away!)</span></div><div class="w-full h-3 bg-slate-300 rounded-full relative"><div class="absolute -top-4 transition-all duration-300 text-2xl" style="left: ${Math.min(88, (dist / 480) * 88)}%">🚇</div></div></div>
      <div class="bg-amber-50 rounded-2xl p-4 border-2 border-amber-300 text-center"><p class="bubbly text-2xl text-slate-800">Distance = ${pgSpeed} km/h × ${pgTime} h = <span class="text-emerald-700 text-3xl">${dist} km</span></p></div></div>`;
  } else if (type === 'algebra_scale') {
    titleEl.textContent = '⚖️ Kawaii Mystery Gift Box Balance Scale';
    const rhs = pgAlgA * pgAlgX + pgAlgB;
    container.innerHTML = `<div class="space-y-4"><div class="flex flex-wrap items-center justify-between gap-2 bg-purple-50 p-3.5 rounded-2xl border-2 border-purple-200"><span class="font-extrabold text-purple-900 text-sm">Mystery Equation: <strong class="text-lg">${pgAlgA}x + ${pgAlgB} = ${rhs}</strong></span><button onclick="newAlgebraPuzzle()" class="btn-kawaii bg-purple-500 text-white bubbly font-bold px-3.5 py-1.5 rounded-xl text-xs">🎲 New Mystery Box</button></div>
      <div class="grid grid-cols-2 gap-4 items-center bg-pink-50 rounded-2xl p-4 border-2 border-pink-200 text-center"><div class="bg-white p-3 rounded-xl border-2 border-pink-300"><p class="text-xs font-extrabold text-pink-600 mb-1">Left Pan</p><div class="text-2xl">${'🎁'.repeat(pgAlgA)} + ${'🍓'.repeat(pgAlgB)}</div><p class="bubbly text-base text-slate-700 mt-1">${pgAlgA}x + ${pgAlgB}</p></div><div class="bg-white p-3 rounded-xl border-2 border-purple-300"><p class="text-xs font-extrabold text-purple-600 mb-1">Right Pan (=)</p><div class="text-xl leading-tight">${'🍓'.repeat(rhs)}</div><p class="bubbly text-base text-slate-700 mt-1">${rhs} Strawberries</p></div></div>
      <div class="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 space-y-1 text-sm font-extrabold text-emerald-900"><p>Step 1 (Subtract ${pgAlgB} 🍓 from both sides): ${pgAlgA}x = ${rhs - pgAlgB}</p><p class="bubbly text-xl text-pink-600">Step 2 (Divide by ${pgAlgA} 🎁): x = ${pgAlgX} strawberries inside each box!</p></div></div>`;
  }
}

function updateDimSum(basket, delta) {
  playSound('pop');
  if (basket === 'A') pgDimSumA = Math.max(1, Math.min(12, pgDimSumA + delta));
  else pgDimSumB = Math.max(1, Math.min(12, pgDimSumB + delta));
  renderInteractivePlayground('dimsum_counter');
}
function toggleDimSumOp() {
  playSound('pop');
  pgDimSumOp = pgDimSumOp === '+' ? '-' : '+';
  if (pgDimSumOp === '-' && pgDimSumB > pgDimSumA) pgDimSumB = pgDimSumA;
  renderInteractivePlayground('dimsum_counter');
}
function addHkdCoin(val) { playSound('pop'); if (pgWalletCoins.length < 16) pgWalletCoins.push(val); renderInteractivePlayground('hkd_wallet'); }
function removeHkdCoin(idx) { playSound('pop'); pgWalletCoins.splice(idx, 1); renderInteractivePlayground('hkd_wallet'); }
function clearHkdCoins() { playSound('boing'); pgWalletCoins = []; renderInteractivePlayground('hkd_wallet'); }
function adjustClock(dh, dm) {
  playSound('pop');
  let totalMins = pgClockHour * 60 + pgClockMin + dh * 60 + dm;
  pgClockHour = ((Math.floor(totalMins / 60) - 1) % 12 + 12) % 12 + 1;
  pgClockMin = ((totalMins % 60) + 60) % 60;
  renderInteractivePlayground('kawaii_clock');
}
function toggleTartSlice(idx) { playSound('pop'); pgTartSelected[idx] = !pgTartSelected[idx]; renderInteractivePlayground('fraction_bakery'); }
function setTartSlices(d) { playSound('pop'); pgTartDenominator = d; pgTartSelected = Array.from({length: d}, (_, i) => i < Math.ceil(d / 2)); renderInteractivePlayground('fraction_bakery'); }
function newAlgebraPuzzle() { playSound('pop'); pgAlgA = [2, 3, 4][Math.floor(Math.random() * 3)]; pgAlgX = Math.floor(Math.random() * 5) + 2; pgAlgB = Math.floor(Math.random() * 5) + 1; renderInteractivePlayground('algebra_scale'); }

const staticQuizBank = [
  { topicId: "p1_add", q: "🥟 Mochi ordered 9 Har Gow and Boba Kitty ordered 7 Siu Mai. How many dim sum altogether?", options: ["16", "15", "17", "14"], answer: "16", hint: "Altogether means add: 9+7=16." },
  { topicId: "p1_add", q: "🐼 Ocean Park has 18 bamboo shoots; Ying Ying eats 6. How many are left?", options: ["12", "11", "24", "13"], answer: "12", hint: "Left means subtract: 18−6=12." },
  { topicId: "p1_add", q: "🍓 Mochi picked 14 strawberries and BoLo Bear picked 9. What is the SUM?", options: ["23", "22", "24", "5"], answer: "23", hint: "Sum = 14+9=23." },
  { topicId: "p1_add", q: "🎈 25 balloons; 8 float away. What is the difference?", options: ["17", "18", "33", "15"], answer: "17", hint: "25−8=17." },
  { topicId: "p1_add", q: "🧁 Bakery has 11 egg tarts and bakes 15 more. Altogether?", options: ["26", "25", "4", "27"], answer: "26", hint: "11+15=26." },
  { topicId: "p1_add", q: "🚌 32 children on a bus; 14 get off. How many remain?", options: ["18", "16", "46", "20"], answer: "18", hint: "32−14=18." },
  { topicId: "p1_add", q: "🐟 Mochi catches 8 goldfish; Boba Kitty catches 12. Total?", options: ["20", "18", "4", "21"], answer: "20", hint: "8+12=20." },
  { topicId: "p1_add", q: "⭐ Sticker book has 40 stickers; Mochi uses 17. Left?", options: ["23", "27", "57", "24"], answer: "23", hint: "40−17=23." },
  { topicId: "p1_add", q: "🍡 6 fishball sticks + 9 fishball sticks. Altogether?", options: ["15", "14", "3", "16"], answer: "15", hint: "6+9=15." },
  { topicId: "p1_add", q: "📚 Class has 28 storybooks; teacher borrows 9. Remain?", options: ["19", "18", "37", "21"], answer: "19", hint: "28−9=19." },
  { topicId: "p1_add", q: "🧮 What is 13 + 8?", options: ["21", "20", "22", "5"], answer: "21", hint: "13+8=21." },
  { topicId: "p1_add", q: "🧮 What is 30 − 12?", options: ["18", "42", "22", "17"], answer: "18", hint: "30−12=18." },
  { topicId: "p1_add", q: "🧁 7 cream puffs + 6 cream puffs = ?", options: ["13", "12", "1", "14"], answer: "13", hint: "7+6=13." },
  { topicId: "p1_add", q: "🐼 22 bamboo leaves − 5 = ?", options: ["17", "27", "15", "18"], answer: "17", hint: "22−5=17." },
  { topicId: "p1_add", q: "🍓 Farm basket: 16 + 14 strawberries. Sum?", options: ["30", "28", "2", "32"], answer: "30", hint: "16+14=30." },
  { topicId: "p1_add", q: "🚌 45 seats; 19 empty. How many seats are filled?", options: ["26", "64", "24", "25"], answer: "26", hint: "45−19=26." },
  { topicId: "p1_add", q: "🎁 Gift bags: 10 pink + 11 purple. Altogether?", options: ["21", "20", "1", "22"], answer: "21", hint: "10+11=21." },
  { topicId: "p1_add", q: "✏️ 27 pencils; give away 8. Left?", options: ["19", "35", "18", "17"], answer: "19", hint: "27−8=19." },
  { topicId: "p1_add", q: "🥟 Dim sum steamer: 4 + 4 + 4. Total?", options: ["12", "8", "16", "10"], answer: "12", hint: "4+4+4=12." },
  { topicId: "p1_add", q: "⭐ Number bond to 10: 6 + ? = 10", options: ["4", "5", "3", "16"], answer: "4", hint: "6+4=10." },
  { topicId: "p1_add", q: "⭐ Number bond to 20: 12 + ? = 20", options: ["8", "7", "9", "32"], answer: "8", hint: "12+8=20." },
  { topicId: "p1_add", q: "🧮 19 + 6 = ?", options: ["25", "24", "26", "13"], answer: "25", hint: "19+6=25." },
  { topicId: "p1_add", q: "🧮 41 − 15 = ?", options: ["26", "56", "25", "24"], answer: "26", hint: "41−15=26." },
  { topicId: "p1_add", q: "🎈 9 balloons + 9 balloons = ?", options: ["18", "0", "99", "19"], answer: "18", hint: "9+9=18." },
  { topicId: "p1_add", q: "🐟 35 − 20 fish = ?", options: ["15", "55", "25", "14"], answer: "15", hint: "35−20=15." },
  { topicId: "p1_add", q: "📚 17 + 14 storybooks = ?", options: ["31", "3", "30", "32"], answer: "31", hint: "17+14=31." },
  { topicId: "p1_add", q: "🧁 50 − 23 = ?", options: ["27", "73", "33", "26"], answer: "27", hint: "50−23=27." },
  { topicId: "p1_add", q: "🍓 8 + 7 + 5 = ?", options: ["20", "15", "25", "19"], answer: "20", hint: "8+7=15; 15+5=20." },
  { topicId: "p1_add", q: "🐼 100 − 40 = ?", options: ["60", "140", "50", "70"], answer: "60", hint: "100−40=60." },
  { topicId: "p1_add", q: "🥟 21 dumplings − 9 eaten. Left?", options: ["12", "30", "11", "13"], answer: "12", hint: "21−9=12." },
  { topicId: "p1_hkd", q: "💳 Octopus has HK$35. MTR HK$6 + bun HK$9. Remaining?", options: ["HK$20", "HK$26", "HK$19", "HK$22"], answer: "HK$20", hint: "Spent $15; 35−15=20." },
  { topicId: "p1_hkd", q: "🪙 3 × HK$5 and 4 × HK$2. Total?", options: ["HK$23", "HK$20", "HK$25", "HK$19"], answer: "HK$23", hint: "15+8=23." },
  { topicId: "p1_hkd", q: "🧋 Bubble tea HK$18; pay HK$50. Change?", options: ["HK$32", "HK$28", "HK$40", "HK$30"], answer: "HK$32", hint: "50−18=32." },
  { topicId: "p1_hkd", q: "🚌 Octopus HK$40; two rides HK$7 each. Left?", options: ["HK$26", "HK$33", "HK$25", "HK$28"], answer: "HK$26", hint: "40−14=26." },
  { topicId: "p1_hkd", q: "🪙 One $10, two $5, three $1. Total?", options: ["HK$23", "HK$21", "HK$25", "HK$20"], answer: "HK$23", hint: "10+10+3=23." },
  { topicId: "p1_hkd", q: "🛒 Have HK$28; buy stickers HK$15. Left?", options: ["HK$13", "HK$15", "HK$18", "HK$12"], answer: "HK$13", hint: "28−15=13." },
  { topicId: "p1_hkd", q: "🍩 Egg waffle HK$25; pay $20+$10. Change?", options: ["HK$5", "HK$15", "HK$10", "HK$0"], answer: "HK$5", hint: "30−25=5." },
  { topicId: "p1_hkd", q: "🚇 Ferry HK$12; have HK$10. More needed?", options: ["HK$2", "HK$1", "HK$22", "HK$3"], answer: "HK$2", hint: "12−10=2." },
  { topicId: "p1_hkd", q: "🪙 Five $2 and two $5. Total?", options: ["HK$20", "HK$18", "HK$22", "HK$15"], answer: "HK$20", hint: "10+10=20." },
  { topicId: "p1_hkd", q: "💳 Start HK$50; spend $8 then $15. Remaining?", options: ["HK$27", "HK$35", "HK$23", "HK$42"], answer: "HK$27", hint: "50−8−15=27." },
  { topicId: "p1_hkd", q: "🪙 Four HK$10 coins. Total?", options: ["HK$40", "HK$14", "HK$30", "HK$44"], answer: "HK$40", hint: "4×10=40." },
  { topicId: "p1_hkd", q: "🧋 Drink HK$22; pay HK$50. Change?", options: ["HK$28", "HK$32", "HK$22", "HK$30"], answer: "HK$28", hint: "50−22=28." },
  { topicId: "p1_hkd", q: "🚌 Bus fare HK$5 twice. Total spent?", options: ["HK$10", "HK$5", "HK$15", "HK$7"], answer: "HK$10", hint: "5+5=10." },
  { topicId: "p1_hkd", q: "🪙 HK$1 + HK$2 + HK$5 + HK$10 = ?", options: ["HK$18", "HK$17", "HK$20", "HK$16"], answer: "HK$18", hint: "1+2+5+10=18." },
  { topicId: "p1_hkd", q: "💳 Octopus HK$60; spend HK$24. Left?", options: ["HK$36", "HK$44", "HK$30", "HK$84"], answer: "HK$36", hint: "60−24=36." },
  { topicId: "p1_hkd", q: "🛒 Toy HK$45; have HK$40. More needed?", options: ["HK$5", "HK$10", "HK$45", "HK$0"], answer: "HK$5", hint: "45−40=5." },
  { topicId: "p1_hkd", q: "🪙 Six $5 coins. Total?", options: ["HK$30", "HK$25", "HK$35", "HK$11"], answer: "HK$30", hint: "6×5=30." },
  { topicId: "p1_hkd", q: "🍩 Cake HK$38; pay HK$50. Change?", options: ["HK$12", "HK$18", "HK$10", "HK$22"], answer: "HK$12", hint: "50−38=12." },
  { topicId: "p1_hkd", q: "🚇 Two fares of HK$8. Total?", options: ["HK$16", "HK$8", "HK$18", "HK$10"], answer: "HK$16", hint: "8+8=16." },
  { topicId: "p1_hkd", q: "💳 Start $100; spend $35 and $20. Left?", options: ["HK$45", "HK$55", "HK$65", "HK$40"], answer: "HK$45", hint: "100−35−20=45." },
  { topicId: "p1_hkd", q: "🪙 Three $10 and one $5. Total?", options: ["HK$35", "HK$30", "HK$40", "HK$25"], answer: "HK$35", hint: "30+5=35." },
  { topicId: "p1_hkd", q: "🧋 Milk tea HK$16; pay four $5 coins. Change?", options: ["HK$4", "HK$1", "HK$6", "HK$0"], answer: "HK$4", hint: "20−16=4." },
  { topicId: "p1_hkd", q: "🪙 Two $20 notes. Total?", options: ["HK$40", "HK$20", "HK$22", "HK$30"], answer: "HK$40", hint: "20+20=40." },
  { topicId: "p1_hkd", q: "💳 Balance $70; top up $30. New balance?", options: ["HK$100", "HK$40", "HK$90", "HK$110"], answer: "HK$100", hint: "70+30=100." },
  { topicId: "p1_hkd", q: "🛒 Book HK$48; pay HK$50. Change?", options: ["HK$2", "HK$8", "HK$0", "HK$12"], answer: "HK$2", hint: "50−48=2." },
  { topicId: "p1_hkd", q: "🪙 Eight $1 coins and one $10. Total?", options: ["HK$18", "HK$9", "HK$19", "HK$28"], answer: "HK$18", hint: "8+10=18." },
  { topicId: "p1_hkd", q: "🚌 Three rides at HK$6. Total spent?", options: ["HK$18", "HK$12", "HK$24", "HK$9"], answer: "HK$18", hint: "3×6=18." },
  { topicId: "p1_hkd", q: "💳 Have HK$15; snack HK$12. Left?", options: ["HK$3", "HK$5", "HK$27", "HK$2"], answer: "HK$3", hint: "15−12=3." },
  { topicId: "p1_hkd", q: "🪙 One $50 note equals how many $10 coins?", options: ["5", "4", "6", "10"], answer: "5", hint: "50÷10=5." },
  { topicId: "p1_hkd", q: "🧋 Combo HK$27; pay HK$30. Change?", options: ["HK$3", "HK$7", "HK$2", "HK$13"], answer: "HK$3", hint: "30−27=3." },
  { topicId: "p1_clock", q: "⏰ Cartoon Club starts at half past three and lasts 45 minutes. Finish time?", options: ["4:15", "4:00", "3:45", "4:30"], answer: "4:15", hint: "3:30+45min=4:15." },
  { topicId: "p1_clock", q: "🕐 Long hand on 12, short hand on 7. Time?", options: ["7 o'clock", "12 o'clock", "7:30", "6 o'clock"], answer: "7 o'clock", hint: "Minute hand on 12 = o'clock." },
  { topicId: "p1_clock", q: "🕐 Half past 9 as digital time?", options: ["9:30", "9:00", "9:15", "10:30"], answer: "9:30", hint: "Half past = :30." },
  { topicId: "p1_clock", q: "⏰ School at 8:00; arrive 15 minutes early. Arrival?", options: ["7:45", "8:15", "7:30", "8:45"], answer: "7:45", hint: "15 min before 8:00 is 7:45." },
  { topicId: "p1_clock", q: "🕒 Quarter past 2 means…", options: ["2:15", "2:45", "2:30", "1:15"], answer: "2:15", hint: "Quarter past = :15." },
  { topicId: "p1_clock", q: "🕔 Lesson 10:00 lasts 1 hour. End?", options: ["11:00", "10:30", "12:00", "10:01"], answer: "11:00", hint: "10:00+1h=11:00." },
  { topicId: "p1_clock", q: "🕕 Quarter to 6 means…", options: ["5:45", "6:15", "6:45", "5:15"], answer: "5:45", hint: "Quarter to 6 = 5:45." },
  { topicId: "p1_clock", q: "🕖 From 2:20 to 2:50, minutes passed?", options: ["30 minutes", "20 minutes", "40 minutes", "70 minutes"], answer: "30 minutes", hint: "50−20=30." },
  { topicId: "p1_clock", q: "🕗 Short hand on 4, long hand on 6. Time?", options: ["Half past 4", "4 o'clock", "Quarter past 4", "4:06"], answer: "Half past 4", hint: "Long hand on 6 = half past." },
  { topicId: "p1_clock", q: "🕘 Cartoon 25 min starts 5:10. Finish?", options: ["5:35", "5:25", "5:45", "6:10"], answer: "5:35", hint: "5:10+25=5:35." },
  { topicId: "p1_clock", q: "🕐 3 o'clock digital?", options: ["3:00", "3:30", "12:03", "3:15"], answer: "3:00", hint: "o'clock = :00." },
  { topicId: "p1_clock", q: "⏰ From 1:00 to 1:30 is how many minutes?", options: ["30 minutes", "15 minutes", "60 minutes", "1 minute"], answer: "30 minutes", hint: "Half an hour = 30 min." },
  { topicId: "p1_clock", q: "🕒 Quarter past 5 digital?", options: ["5:15", "5:45", "5:30", "4:15"], answer: "5:15", hint: "Quarter past = :15." },
  { topicId: "p1_clock", q: "🕕 Half past 11 digital?", options: ["11:30", "11:00", "11:15", "12:30"], answer: "11:30", hint: "Half past = :30." },
  { topicId: "p1_clock", q: "🕖 Club starts 4:00, lasts 40 minutes. End?", options: ["4:40", "4:20", "5:00", "3:40"], answer: "4:40", hint: "4:00+40=4:40." },
  { topicId: "p1_clock", q: "🕗 Long hand on 3 means how many minutes?", options: ["15 minutes", "3 minutes", "30 minutes", "45 minutes"], answer: "15 minutes", hint: "Each number = 5 min; 3×5=15." },
  { topicId: "p1_clock", q: "🕘 Long hand on 9 means…", options: ["45 minutes", "9 minutes", "15 minutes", "30 minutes"], answer: "45 minutes", hint: "9×5=45; quarter to." },
  { topicId: "p1_clock", q: "🕐 How many minutes in 1 hour?", options: ["60", "30", "100", "24"], answer: "60", hint: "1 hour = 60 minutes." },
  { topicId: "p1_clock", q: "⏰ 6:00 plus 20 minutes?", options: ["6:20", "6:02", "5:40", "7:20"], answer: "6:20", hint: "6:00+20=6:20." },
  { topicId: "p1_clock", q: "🕒 9:50 plus 15 minutes?", options: ["10:05", "9:65", "9:35", "10:15"], answer: "10:05", hint: "9:50+10=10:00; +5=10:05." },
  { topicId: "p1_clock", q: "🕕 Short hand near 2, long hand on 12. Time?", options: ["2 o'clock", "12:02", "2:30", "12 o'clock"], answer: "2 o'clock", hint: "Long on 12 = o'clock." },
  { topicId: "p1_clock", q: "🕖 Break starts 10:15 and lasts 20 minutes. End?", options: ["10:35", "10:25", "10:45", "11:15"], answer: "10:35", hint: "10:15+20=10:35." },
  { topicId: "p1_clock", q: "🕗 What is 5 minutes before 12:00?", options: ["11:55", "12:05", "11:50", "12:55"], answer: "11:55", hint: "12:00−5=11:55." },
  { topicId: "p1_clock", q: "🕘 Half past 8 plus half an hour?", options: ["9:00", "8:60", "9:30", "8:00"], answer: "9:00", hint: "8:30+30=9:00." },
  { topicId: "p1_clock", q: "🕐 Digital 7:45 in words?", options: ["Quarter to 8", "Quarter past 7", "Half past 7", "7 o'clock"], answer: "Quarter to 8", hint: "7:45 = quarter to 8." },
  { topicId: "p1_clock", q: "⏰ How many 5-minute jumps from 12 to 6?", options: ["6", "5", "30", "12"], answer: "6", hint: "12→1→2→3→4→5→6 = 6 jumps." },
  { topicId: "p1_clock", q: "🕒 2:10 + 50 minutes?", options: ["3:00", "2:60", "3:10", "1:20"], answer: "3:00", hint: "2:10+50=3:00." },
  { topicId: "p1_clock", q: "🕕 Recess 15 minutes; starts 9:45. End?", options: ["10:00", "9:60", "10:15", "9:30"], answer: "10:00", hint: "9:45+15=10:00." },
  { topicId: "p1_clock", q: "🕖 Clock shows 1:00. After 90 minutes?", options: ["2:30", "1:90", "2:00", "3:00"], answer: "2:30", hint: "1:00+60=2:00; +30=2:30." },
  { topicId: "p1_clock", q: "🕗 Movie 1 hour 10 minutes from 3:20. End?", options: ["4:30", "4:20", "4:10", "5:20"], answer: "4:30", hint: "3:20+1h=4:20; +10=4:30." },
  { topicId: "p3_mult", q: "🥧 38 egg tarts into boxes of 6. Quotient & remainder?", options: ["6 boxes, Remainder 2", "6 boxes, Remainder 4", "5 boxes, Remainder 8", "7 boxes, Remainder 0"], answer: "6 boxes, Remainder 2", hint: "6×6=36; rem 2." },
  { topicId: "p3_mult", q: "🧋 5 trays × 8 cups. Product?", options: ["40", "13", "35", "45"], answer: "40", hint: "5×8=40." },
  { topicId: "p3_mult", q: "📦 48 cookies ÷ 6 friends. Each?", options: ["8", "7", "9", "42"], answer: "8", hint: "48÷6=8." },
  { topicId: "p3_mult", q: "🎁 29 stickers, 4 per pack. Quotient & remainder?", options: ["7 packs, Remainder 1", "7 packs, Remainder 0", "6 packs, Remainder 5", "8 packs, Remainder 1"], answer: "7 packs, Remainder 1", hint: "4×7=28; rem 1." },
  { topicId: "p3_mult", q: "🧁 7 boxes × 9 cupcakes. Total?", options: ["63", "16", "56", "72"], answer: "63", hint: "7×9=63." },
  { topicId: "p3_mult", q: "🚌 36 seats ÷ 9 per row. Rows?", options: ["4", "3", "5", "27"], answer: "4", hint: "36÷9=4." },
  { topicId: "p3_mult", q: "✏️ 25 ÷ 4. Remainder?", options: ["1", "0", "5", "6"], answer: "1", hint: "4×6=24; rem 1." },
  { topicId: "p3_mult", q: "🍓 6 bags × 12 strawberries. Product?", options: ["72", "18", "60", "66"], answer: "72", hint: "6×12=72." },
  { topicId: "p3_mult", q: "🎯 TRUE statement?", options: ["Remainder must be smaller than the divisor", "Remainder can be bigger than the divisor", "Quotient is always the leftover", "Product means divide"], answer: "Remainder must be smaller than the divisor", hint: "Remainder < divisor." },
  { topicId: "p3_mult", q: "🧮 56 ÷ 7 = ?", options: ["8", "7", "9", "49"], answer: "8", hint: "7×8=56." },
  { topicId: "p3_mult", q: "✖️ 8 × 7 = ?", options: ["56", "15", "54", "63"], answer: "56", hint: "8×7=56." },
  { topicId: "p3_mult", q: "➗ 81 ÷ 9 = ?", options: ["9", "8", "10", "72"], answer: "9", hint: "9×9=81." },
  { topicId: "p3_mult", q: "🧋 4 × 15 boba cups = ?", options: ["60", "19", "45", "55"], answer: "60", hint: "4×15=60." },
  { topicId: "p3_mult", q: "📦 50 ÷ 8. Quotient and remainder?", options: ["6 R 2", "6 R 0", "5 R 10", "7 R 2"], answer: "6 R 2", hint: "8×6=48; rem 2." },
  { topicId: "p3_mult", q: "🧁 9 × 9 = ?", options: ["81", "18", "72", "99"], answer: "81", hint: "9×9=81." },
  { topicId: "p3_mult", q: "🎁 100 ÷ 12. Remainder?", options: ["4", "8", "0", "12"], answer: "4", hint: "12×8=96; rem 4." },
  { topicId: "p3_mult", q: "🍓 3 groups of 11. Product?", options: ["33", "14", "30", "36"], answer: "33", hint: "3×11=33." },
  { topicId: "p3_mult", q: "🚌 64 ÷ 8 = ?", options: ["8", "7", "9", "56"], answer: "8", hint: "8×8=64." },
  { topicId: "p3_mult", q: "✏️ 7 × 6 = ?", options: ["42", "13", "36", "48"], answer: "42", hint: "7×6=42." },
  { topicId: "p3_mult", q: "🎯 45 ÷ 6. Quotient?", options: ["7", "8", "6", "9"], answer: "7", hint: "6×7=42; quotient 7 (rem 3)." },
  { topicId: "p3_mult", q: "🧮 12 × 5 = ?", options: ["60", "17", "50", "70"], answer: "60", hint: "12×5=60." },
  { topicId: "p3_mult", q: "📦 Equal share 36 into 4 boxes. Each?", options: ["9", "8", "10", "32"], answer: "9", hint: "36÷4=9." },
  { topicId: "p3_mult", q: "🧋 10 × 10 = ?", options: ["100", "20", "90", "110"], answer: "100", hint: "10×10=100." },
  { topicId: "p3_mult", q: "🎁 17 ÷ 5. Remainder?", options: ["2", "3", "0", "5"], answer: "2", hint: "5×3=15; rem 2." },
  { topicId: "p3_mult", q: "🧁 8 × 9 = ?", options: ["72", "17", "64", "81"], answer: "72", hint: "8×9=72." },
  { topicId: "p3_mult", q: "🍓 54 ÷ 6 = ?", options: ["9", "8", "10", "48"], answer: "9", hint: "6×9=54." },
  { topicId: "p3_mult", q: "🚌 5 × 14 = ?", options: ["70", "19", "60", "75"], answer: "70", hint: "5×14=70." },
  { topicId: "p3_mult", q: "✏️ 90 ÷ 10 = ?", options: ["9", "8", "10", "80"], answer: "9", hint: "90÷10=9." },
  { topicId: "p3_mult", q: "🎯 Product of 11 and 4?", options: ["44", "15", "40", "48"], answer: "44", hint: "11×4=44." },
  { topicId: "p3_mult", q: "🧮 28 ÷ 5 = ? (quotient only)", options: ["5", "4", "6", "23"], answer: "5", hint: "5×5=25; quotient 5." },
  { topicId: "p3_frac", q: "🍰 Cake in 8 slices; eat 3/8 + 2/8. Fraction LEFT?", options: ["3/8", "5/8", "2/8", "3/16"], answer: "3/8", hint: "Eaten 5/8; left 3/8." },
  { topicId: "p3_frac", q: "🥧 Tart cut into 4; eat 1 part. Fraction eaten?", options: ["1/4", "1/3", "3/4", "1/8"], answer: "1/4", hint: "1 of 4 = 1/4." },
  { topicId: "p3_frac", q: "⬆️ In 5/9, numerator is?", options: ["5", "9", "14", "1"], answer: "5", hint: "Top number = numerator." },
  { topicId: "p3_frac", q: "⬇️ In 2/7, denominator is?", options: ["7", "2", "9", "5"], answer: "7", hint: "Bottom number = denominator." },
  { topicId: "p3_frac", q: "➕ 2/8 + 3/8 = ?", options: ["5/8", "5/16", "6/8", "1/8"], answer: "5/8", hint: "Add tops: 5/8." },
  { topicId: "p3_frac", q: "🍕 6 slices; 4 taken. Fraction remaining?", options: ["2/6", "4/6", "2/4", "4/2"], answer: "2/6", hint: "2 left of 6 = 2/6." },
  { topicId: "p3_frac", q: "🔢 Larger fraction: 3/4 or 1/4?", options: ["3/4", "1/4", "They are equal", "Cannot tell"], answer: "3/4", hint: "Same bottom; bigger top wins." },
  { topicId: "p3_frac", q: "🥧 Shade 3 of 6. Fraction?", options: ["3/6", "6/3", "3/3", "2/6"], answer: "3/6", hint: "3/6." },
  { topicId: "p3_frac", q: "➖ 7/10 − 2/10 = ?", options: ["5/10", "5/0", "9/10", "5/20"], answer: "5/10", hint: "7−2=5 → 5/10." },
  { topicId: "p3_frac", q: "📝 Whole cake with denominator 8?", options: ["8/8", "0/8", "1/8", "8/1"], answer: "8/8", hint: "8/8 = 1 whole." },
  { topicId: "p3_frac", q: "➕ 1/5 + 2/5 = ?", options: ["3/5", "3/10", "2/5", "1/5"], answer: "3/5", hint: "1+2=3 → 3/5." },
  { topicId: "p3_frac", q: "⬆️ Numerator of 4/11?", options: ["4", "11", "15", "1"], answer: "4", hint: "Top = 4." },
  { topicId: "p3_frac", q: "⬇️ Denominator of 6/13?", options: ["13", "6", "19", "3"], answer: "13", hint: "Bottom = 13." },
  { topicId: "p3_frac", q: "🥧 Eat 5 of 8 slices. Fraction eaten?", options: ["5/8", "8/5", "3/8", "5/5"], answer: "5/8", hint: "5/8." },
  { topicId: "p3_frac", q: "➖ 9/12 − 4/12 = ?", options: ["5/12", "5/0", "13/12", "5/24"], answer: "5/12", hint: "9−4=5." },
  { topicId: "p3_frac", q: "🔢 Which equals one half?", options: ["4/8", "3/8", "5/8", "2/8"], answer: "4/8", hint: "4/8 = 1/2." },
  { topicId: "p3_frac", q: "🍕 10 equal slices; 7 left. Fraction left?", options: ["7/10", "3/10", "7/7", "10/7"], answer: "7/10", hint: "7/10." },
  { topicId: "p3_frac", q: "➕ 4/9 + 3/9 = ?", options: ["7/9", "7/18", "1/9", "12/9"], answer: "7/9", hint: "4+3=7." },
  { topicId: "p3_frac", q: "📝 Proper fraction example?", options: ["3/5", "5/3", "5/5", "8/1"], answer: "3/5", hint: "Top < bottom." },
  { topicId: "p3_frac", q: "🥧 Compare 2/6 and 5/6. Larger?", options: ["5/6", "2/6", "Equal", "Neither"], answer: "5/6", hint: "5>2 same denominator." },
  { topicId: "p3_frac", q: "➖ 1 − 3/8 = ?", options: ["5/8", "3/8", "4/8", "11/8"], answer: "5/8", hint: "8/8−3/8=5/8." },
  { topicId: "p3_frac", q: "⬆️ Memory: Numerator is…", options: ["The top number", "The bottom number", "Always 1", "The whole"], answer: "The top number", hint: "N = North/Up." },
  { topicId: "p3_frac", q: "⬇️ Memory: Denominator is…", options: ["The bottom number", "The top number", "Always even", "The leftover"], answer: "The bottom number", hint: "D = Down." },
  { topicId: "p3_frac", q: "🥧 2/2 means…", options: ["1 whole", "2 wholes", "Zero", "One half"], answer: "1 whole", hint: "2/2=1." },
  { topicId: "p3_frac", q: "➕ 5/7 + 1/7 = ?", options: ["6/7", "6/14", "4/7", "7/7"], answer: "6/7", hint: "5+1=6." },
  { topicId: "p3_frac", q: "🔢 Smallest: 1/8, 3/8, 7/8?", options: ["1/8", "3/8", "7/8", "All equal"], answer: "1/8", hint: "Smallest numerator." },
  { topicId: "p3_frac", q: "🍕 Half of a cake cut into 10 slices is?", options: ["5/10", "2/10", "1/10", "10/5"], answer: "5/10", hint: "Half of 10 = 5." },
  { topicId: "p3_frac", q: "➖ 6/6 − 1/6 = ?", options: ["5/6", "5/0", "7/6", "1"], answer: "5/6", hint: "6−1=5." },
  { topicId: "p3_frac", q: "📝 Fraction for 1 slice of 3?", options: ["1/3", "3/1", "1/1", "2/3"], answer: "1/3", hint: "1/3." },
  { topicId: "p3_frac", q: "🥧 3/3 + 0/3 = ?", options: ["3/3", "0/3", "3/6", "6/3"], answer: "3/3", hint: "3+0=3 → still one whole." },
  { topicId: "p3_area", q: "🌷 Flower bed 9 m by 4 m. Perimeter and Area?", options: ["Perimeter: 26 m, Area: 36 m²", "Perimeter: 36 m, Area: 26 m²", "Perimeter: 13 m, Area: 36 m²", "Perimeter: 26 m, Area: 18 m²"], answer: "Perimeter: 26 m, Area: 36 m²", hint: "P=26; A=36." },
  { topicId: "p3_area", q: "📏 Rectangle 6 cm × 3 cm. Perimeter?", options: ["18 cm", "9 cm", "18 cm²", "12 cm"], answer: "18 cm", hint: "P=(6+3)×2=18." },
  { topicId: "p3_area", q: "🟩 Rectangle 6 cm × 3 cm. Area?", options: ["18 cm²", "18 cm", "9 cm²", "12 cm²"], answer: "18 cm²", hint: "A=6×3=18." },
  { topicId: "p3_area", q: "🚧 Square side 5 m. Perimeter?", options: ["20 m", "25 m", "10 m", "15 m"], answer: "20 m", hint: "P=4×5=20." },
  { topicId: "p3_area", q: "🟩 Square side 5 m. Area?", options: ["25 m²", "20 m²", "10 m²", "15 m²"], answer: "25 m²", hint: "A=5×5=25." },
  { topicId: "p3_area", q: "🌷 Fence for 8 m × 2 m bed?", options: ["20 m", "16 m", "10 m", "18 m"], answer: "20 m", hint: "P=(8+2)×2=20." },
  { topicId: "p3_area", q: "📐 Area of 7 m × 5 m?", options: ["35 m²", "24 m²", "12 m²", "70 m²"], answer: "35 m²", hint: "7×5=35." },
  { topicId: "p3_area", q: "✨ Correct unit for AREA?", options: ["m²", "m", "cm", "km/h"], answer: "m²", hint: "Square units." },
  { topicId: "p3_area", q: "🚧 Correct unit for PERIMETER?", options: ["m", "m²", "cm²", "%"], answer: "m", hint: "Length unit." },
  { topicId: "p3_area", q: "🌷 Length 10 m, width 6 m. Perimeter?", options: ["32 m", "60 m", "16 m", "30 m"], answer: "32 m", hint: "P=(10+6)×2=32." },
  { topicId: "p3_area", q: "🟩 Area of 10 m × 6 m?", options: ["60 m²", "32 m²", "16 m²", "30 m²"], answer: "60 m²", hint: "10×6=60." },
  { topicId: "p3_area", q: "📏 Square side 8 cm. Perimeter?", options: ["32 cm", "16 cm", "64 cm", "24 cm"], answer: "32 cm", hint: "4×8=32." },
  { topicId: "p3_area", q: "🟩 Square side 8 cm. Area?", options: ["64 cm²", "32 cm²", "16 cm²", "48 cm²"], answer: "64 cm²", hint: "8×8=64." },
  { topicId: "p3_area", q: "🌷 Garden 12 m × 3 m. Perimeter?", options: ["30 m", "36 m", "15 m", "24 m"], answer: "30 m", hint: "(12+3)×2=30." },
  { topicId: "p3_area", q: "📐 Area 12 m × 3 m?", options: ["36 m²", "30 m²", "15 m²", "48 m²"], answer: "36 m²", hint: "12×3=36." },
  { topicId: "p3_area", q: "🚧 Rectangle P=20 m, L=6 m. Width?", options: ["4 m", "5 m", "8 m", "14 m"], answer: "4 m", hint: "(6+W)×2=20 → W=4." },
  { topicId: "p3_area", q: "🟩 Floor 9 m × 9 m. Area?", options: ["81 m²", "36 m²", "18 m²", "72 m²"], answer: "81 m²", hint: "9×9=81." },
  { topicId: "p3_area", q: "📏 Perimeter of 2 m × 2 m square?", options: ["8 m", "4 m", "16 m", "6 m"], answer: "8 m", hint: "4×2=8." },
  { topicId: "p3_area", q: "🌷 Fence around 15 m × 10 m park?", options: ["50 m", "150 m", "25 m", "40 m"], answer: "50 m", hint: "(15+10)×2=50." },
  { topicId: "p3_area", q: "✨ Area means…", options: ["Covering the inside", "Walking around the edge", "Counting only corners", "Speed"], answer: "Covering the inside", hint: "Area = inside." },
  { topicId: "p3_area", q: "🚧 Perimeter means…", options: ["Distance around the outside", "Covering the inside", "Height only", "Volume"], answer: "Distance around the outside", hint: "Perimeter = around." },
  { topicId: "p3_area", q: "🟩 4 m × 7 m area?", options: ["28 m²", "22 m²", "11 m²", "47 m²"], answer: "28 m²", hint: "4×7=28." },
  { topicId: "p3_area", q: "📏 4 m × 7 m perimeter?", options: ["22 m", "28 m", "11 m", "14 m"], answer: "22 m", hint: "(4+7)×2=22." },
  { topicId: "p3_area", q: "🌷 Area 40 m², length 8 m. Width?", options: ["5 m", "10 m", "32 m", "48 m"], answer: "5 m", hint: "40÷8=5." },
  { topicId: "p3_area", q: "📐 Square area 49 m². Side?", options: ["7 m", "14 m", "24.5 m", "6 m"], answer: "7 m", hint: "7×7=49." },
  { topicId: "p3_area", q: "🟩 Area 54 cm², width 6 cm. Length?", options: ["9 cm", "48 cm", "15 cm", "8 cm"], answer: "9 cm", hint: "54÷6=9." },
  { topicId: "p3_area", q: "🚧 Strip 11 m × 1 m. Perimeter?", options: ["24 m", "12 m", "11 m", "22 m"], answer: "24 m", hint: "(11+1)×2=24." },
  { topicId: "p3_area", q: "📏 cm² means…", options: ["Square centimetres (area)", "Centimetres (length)", "Cubic cm", "Percent"], answer: "Square centimetres (area)", hint: "cm² = area." },
  { topicId: "p3_area", q: "🌷 Which area is larger: 5×5 or 4×7?", options: ["4×7 = 28 m²", "5×5 = 25 m²", "They are equal", "Cannot tell"], answer: "4×7 = 28 m²", hint: "28 > 25." },
  { topicId: "p3_area", q: "🟩 Which area is larger: 5×5 or 6×4?", options: ["5×5 = 25 m²", "6×4 = 24 m²", "They are equal", "Neither"], answer: "5×5 = 25 m²", hint: "25 > 24." },
  { topicId: "p5_pct", q: "🛍️ HK$150 with 20% OFF. Pay?", options: ["HK$120", "HK$30", "HK$130", "HK$125"], answer: "HK$120", hint: "Pay 80%: 150×0.8=120." },
  { topicId: "p5_pct", q: "🎀 HK$200, 25% OFF. Selling price?", options: ["HK$150", "HK$50", "HK$175", "HK$160"], answer: "HK$150", hint: "200×0.75=150." },
  { topicId: "p5_pct", q: "💯 30% as a decimal?", options: ["0.3", "3", "0.03", "30"], answer: "0.3", hint: "30/100=0.3." },
  { topicId: "p5_pct", q: "🏷️ Discount on HK$80 at 10% OFF?", options: ["HK$8", "HK$72", "HK$10", "HK$18"], answer: "HK$8", hint: "10% of 80=8." },
  { topicId: "p5_pct", q: "🛍️ HK$250 bag, 20% OFF. SAVE?", options: ["HK$50", "HK$200", "HK$20", "HK$230"], answer: "HK$50", hint: "250×0.2=50." },
  { topicId: "p5_pct", q: "🎀 English '20% OFF' means you pay…", options: ["80% of the original price", "20% of the original price", "120% of the original", "Half price"], answer: "80% of the original price", hint: "OFF 20% → pay 80%." },
  { topicId: "p5_pct", q: "🔢 1/4 as a percentage?", options: ["25%", "4%", "14%", "40%"], answer: "25%", hint: "1/4=25%." },
  { topicId: "p5_pct", q: "🧮 HK$120 with 50% OFF. Pay?", options: ["HK$60", "HK$50", "HK$70", "HK$110"], answer: "HK$60", hint: "Half of 120=60." },
  { topicId: "p5_pct", q: "💡 15% of HK$200?", options: ["HK$30", "HK$15", "HK$45", "HK$170"], answer: "HK$30", hint: "0.15×200=30." },
  { topicId: "p5_pct", q: "🛍️ HK$90 after 10% OFF. Pay?", options: ["HK$81", "HK$80", "HK$9", "HK$99"], answer: "HK$81", hint: "90×0.9=81." },
  { topicId: "p5_pct", q: "💯 50% as a fraction?", options: ["1/2", "1/50", "50/1", "2/5"], answer: "1/2", hint: "50%=1/2." },
  { topicId: "p5_pct", q: "🏷️ 40% of HK$50?", options: ["HK$20", "HK$40", "HK$10", "HK$30"], answer: "HK$20", hint: "0.4×50=20." },
  { topicId: "p5_pct", q: "🛍️ Original 300, 30% OFF. Pay?", options: ["HK$210", "HK$90", "HK$270", "HK$200"], answer: "HK$210", hint: "300×0.7=210." },
  { topicId: "p5_pct", q: "🎀 Save amount: 300 at 30% OFF?", options: ["HK$90", "HK$210", "HK$30", "HK$100"], answer: "HK$90", hint: "300×0.3=90." },
  { topicId: "p5_pct", q: "🔢 0.25 as a percent?", options: ["25%", "0.25%", "2.5%", "250%"], answer: "25%", hint: "0.25=25%." },
  { topicId: "p5_pct", q: "🧮 10% of 360?", options: ["36", "10", "3600", "26"], answer: "36", hint: "0.1×360=36." },
  { topicId: "p5_pct", q: "💡 HK$160 with 25% OFF. Pay?", options: ["HK$120", "HK$40", "HK$135", "HK$100"], answer: "HK$120", hint: "160×0.75=120." },
  { topicId: "p5_pct", q: "🛍️ 20% OFF vs 八折?", options: ["They are the same (pay 80%)", "20% OFF is bigger", "八折 is bigger", "Cannot compare"], answer: "They are the same (pay 80%)", hint: "八折 = pay 80%." },
  { topicId: "p5_pct", q: "🎀 5% of HK$200?", options: ["HK$10", "HK$5", "HK$15", "HK$40"], answer: "HK$10", hint: "0.05×200=10." },
  { topicId: "p5_pct", q: "💯 Convert 3/5 to percent?", options: ["60%", "35%", "15%", "3%"], answer: "60%", hint: "3/5=60%." },
  { topicId: "p5_pct", q: "🏷️ Price 180, pay 90%. Selling price?", options: ["HK$162", "HK$90", "HK$18", "HK$170"], answer: "HK$162", hint: "180×0.9=162." },
  { topicId: "p5_pct", q: "🛍️ 100% of HK$75?", options: ["HK$75", "HK$100", "HK$25", "HK$0"], answer: "HK$75", hint: "100%=whole." },
  { topicId: "p5_pct", q: "🎀 Original 80, 20% OFF. Pay?", options: ["HK$64", "HK$16", "HK$60", "HK$70"], answer: "HK$64", hint: "80×0.8=64." },
  { topicId: "p5_pct", q: "🔢 12% as a decimal?", options: ["0.12", "1.2", "0.012", "12"], answer: "0.12", hint: "12/100=0.12." },
  { topicId: "p5_pct", q: "🧮 Discount 15% on 400. Save?", options: ["HK$60", "HK$15", "HK$340", "HK$45"], answer: "HK$60", hint: "400×0.15=60." },
  { topicId: "p5_pct", q: "💡 After saving 60 on 400, pay?", options: ["HK$340", "HK$60", "HK$460", "HK$360"], answer: "HK$340", hint: "400−60=340." },
  { topicId: "p5_pct", q: "🛍️ 2/5 as percent?", options: ["40%", "25%", "20%", "45%"], answer: "40%", hint: "2/5=40%." },
  { topicId: "p5_pct", q: "🎀 HK$50 with 0% OFF. Pay?", options: ["HK$50", "HK$0", "HK$100", "HK$25"], answer: "HK$50", hint: "0% OFF = full price." },
  { topicId: "p5_pct", q: "💯 Which equals 75%?", options: ["3/4", "1/4", "7/5", "0.7"], answer: "3/4", hint: "75%=3/4." },
  { topicId: "p5_pct", q: "🏷️ Final price for d% OFF?", options: ["Original × (100−d)%", "Original × d%", "Original + d%", "Original ÷ d%"], answer: "Original × (100−d)%", hint: "Pay remaining percent." },
  { topicId: "p5_speed", q: "⛴️ Ferry 24 km/h for 30 minutes. Distance?", options: ["12 km", "48 km", "720 km", "18 km"], answer: "12 km", hint: "0.5×24=12." },
  { topicId: "p5_speed", q: "🚇 120 km in 2 hours. Speed?", options: ["60 km/h", "240 km/h", "122 km/h", "58 km/h"], answer: "60 km/h", hint: "120÷2=60." },
  { topicId: "p5_speed", q: "🔺 40 km/h for 3 hours. Distance?", options: ["120 km", "43 km", "37 km", "80 km"], answer: "120 km", hint: "40×3=120." },
  { topicId: "p5_speed", q: "⏱️ 15 minutes in hours?", options: ["0.25 hours", "0.15 hours", "15 hours", "0.5 hours"], answer: "0.25 hours", hint: "15/60=0.25." },
  { topicId: "p5_speed", q: "🚇 90 km at 45 km/h. Time?", options: ["2 hours", "1.5 hours", "45 hours", "135 hours"], answer: "2 hours", hint: "90÷45=2." },
  { topicId: "p5_speed", q: "⛴️ 8 km at 16 km/h. Time?", options: ["0.5 hours", "2 hours", "8 hours", "24 hours"], answer: "0.5 hours", hint: "8÷16=0.5." },
  { topicId: "p5_speed", q: "🧮 60 km/h for 0.5 h. Distance?", options: ["30 km", "60 km", "120 km", "15 km"], answer: "30 km", hint: "60×0.5=30." },
  { topicId: "p5_speed", q: "🚌 100 km in 2.5 h. Speed?", options: ["40 km/h", "250 km/h", "97.5 km/h", "50 km/h"], answer: "40 km/h", hint: "100÷2.5=40." },
  { topicId: "p5_speed", q: "🔺 Formula for SPEED?", options: ["Distance ÷ Time", "Speed × Time", "Distance × Time", "Time ÷ Distance"], answer: "Distance ÷ Time", hint: "S=D÷T." },
  { topicId: "p5_speed", q: "🚇 50 km/h for 4 h. Distance?", options: ["200 km", "54 km", "12.5 km", "46 km"], answer: "200 km", hint: "50×4=200." },
  { topicId: "p5_speed", q: "⛴️ 36 km/h for 2 h. Distance?", options: ["72 km", "18 km", "38 km", "70 km"], answer: "72 km", hint: "36×2=72." },
  { topicId: "p5_speed", q: "⏱️ 30 minutes in hours?", options: ["0.5 hours", "30 hours", "0.3 hours", "3 hours"], answer: "0.5 hours", hint: "30/60=0.5." },
  { topicId: "p5_speed", q: "🚇 150 km at 50 km/h. Time?", options: ["3 hours", "2 hours", "100 hours", "5 hours"], answer: "3 hours", hint: "150÷50=3." },
  { topicId: "p5_speed", q: "🔺 Formula for DISTANCE?", options: ["Speed × Time", "Distance ÷ Time", "Time ÷ Speed", "Speed ÷ Time"], answer: "Speed × Time", hint: "D=S×T." },
  { topicId: "p5_speed", q: "🚌 80 km in 2 hours. Speed?", options: ["40 km/h", "160 km/h", "78 km/h", "42 km/h"], answer: "40 km/h", hint: "80÷2=40." },
  { topicId: "p5_speed", q: "⛴️ 20 km/h for 0.25 h. Distance?", options: ["5 km", "80 km", "20.25 km", "15 km"], answer: "5 km", hint: "20×0.25=5." },
  { topicId: "p5_speed", q: "🧮 Time formula?", options: ["Distance ÷ Speed", "Speed × Distance", "Speed ÷ Distance", "Distance × Time"], answer: "Distance ÷ Speed", hint: "T=D÷S." },
  { topicId: "p5_speed", q: "🚇 70 km/h for 1.5 h. Distance?", options: ["105 km", "71.5 km", "46.7 km", "140 km"], answer: "105 km", hint: "70×1.5=105." },
  { topicId: "p5_speed", q: "⏱️ 45 minutes in hours?", options: ["0.75 hours", "0.45 hours", "45 hours", "0.25 hours"], answer: "0.75 hours", hint: "45/60=0.75." },
  { topicId: "p5_speed", q: "🚌 210 km at 70 km/h. Time?", options: ["3 hours", "2 hours", "140 hours", "4 hours"], answer: "3 hours", hint: "210÷70=3." },
  { topicId: "p5_speed", q: "⛴️ Average speed if 60 km in 1.5 h?", options: ["40 km/h", "90 km/h", "61.5 km/h", "30 km/h"], answer: "40 km/h", hint: "60÷1.5=40." },
  { topicId: "p5_speed", q: "🚇 90 km/h for 10 minutes. Distance? (10 min=1/6 h)", options: ["15 km", "900 km", "9 km", "100 km"], answer: "15 km", hint: "90×(1/6)=15." },
  { topicId: "p5_speed", q: "🔺 Units of speed often are…", options: ["km/h", "km²", "hours only", "%"], answer: "km/h", hint: "Kilometres per hour." },
  { topicId: "p5_speed", q: "🚌 45 km/h for 4 h. Distance?", options: ["180 km", "49 km", "11.25 km", "160 km"], answer: "180 km", hint: "45×4=180." },
  { topicId: "p5_speed", q: "⛴️ 12 km in 0.5 h. Speed?", options: ["24 km/h", "6 km/h", "12.5 km/h", "18 km/h"], answer: "24 km/h", hint: "12÷0.5=24." },
  { topicId: "p5_speed", q: "🧮 200 km at 80 km/h. Time?", options: ["2.5 hours", "2 hours", "120 hours", "3 hours"], answer: "2.5 hours", hint: "200÷80=2.5." },
  { topicId: "p5_speed", q: "🚇 If speed doubles and time same, distance…", options: ["Doubles", "Halves", "Stays same", "Becomes zero"], answer: "Doubles", hint: "D=S×T." },
  { topicId: "p5_speed", q: "⏱️ 2 hours 30 minutes as hours?", options: ["2.5 hours", "2.3 hours", "230 hours", "2.05 hours"], answer: "2.5 hours", hint: "2 + 0.5 = 2.5." },
  { topicId: "p5_speed", q: "🚌 55 km/h for 2 h. Distance?", options: ["110 km", "57 km", "27.5 km", "100 km"], answer: "110 km", hint: "55×2=110." },
  { topicId: "p5_speed", q: "⛴️ 96 km at 32 km/h. Time?", options: ["3 hours", "2 hours", "64 hours", "4 hours"], answer: "3 hours", hint: "96÷32=3." },
  { topicId: "p5_alg", q: "⚖️ 3y + 7 = 34. Find y.", options: ["9", "8", "11", "7"], answer: "9", hint: "3y=27; y=9." },
  { topicId: "p5_alg", q: "🎁 2x + 3 = 11. Find x.", options: ["4", "7", "5", "3"], answer: "4", hint: "2x=8; x=4." },
  { topicId: "p5_alg", q: "⚖️ x + 12 = 20. Find x.", options: ["8", "32", "12", "10"], answer: "8", hint: "x=20−12=8." },
  { topicId: "p5_alg", q: "🎁 5x = 45. Find x.", options: ["9", "8", "40", "50"], answer: "9", hint: "x=45÷5=9." },
  { topicId: "p5_alg", q: "⚖️ 4x − 6 = 14. Find x.", options: ["5", "2", "8", "20"], answer: "5", hint: "4x=20; x=5." },
  { topicId: "p5_alg", q: "🎁 2x = 18. Find x.", options: ["9", "16", "20", "11"], answer: "9", hint: "x=18÷2=9." },
  { topicId: "p5_alg", q: "⚖️ y − 9 = 15. Find y.", options: ["24", "6", "15", "21"], answer: "24", hint: "y=15+9=24." },
  { topicId: "p5_alg", q: "🎁 3x + 5 = 20. Find x.", options: ["5", "15", "8", "4"], answer: "5", hint: "3x=15; x=5." },
  { topicId: "p5_alg", q: "⚖️ Subtract 4 from left side; you must…", options: ["Subtract 4 from the right too", "Add 4 to the right", "Subtract 4 from left only", "Multiply both by 4"], answer: "Subtract 4 from the right too", hint: "Same operation both sides." },
  { topicId: "p5_alg", q: "🎁 6x = 42. Find x.", options: ["7", "6", "36", "48"], answer: "7", hint: "x=42÷6=7." },
  { topicId: "p5_alg", q: "⚖️ x − 5 = 11. Find x.", options: ["16", "6", "55", "15"], answer: "16", hint: "x=11+5=16." },
  { topicId: "p5_alg", q: "🎁 4x + 2 = 18. Find x.", options: ["4", "5", "16", "8"], answer: "4", hint: "4x=16; x=4." },
  { topicId: "p5_alg", q: "⚖️ 7x = 56. Find x.", options: ["8", "7", "49", "9"], answer: "8", hint: "56÷7=8." },
  { topicId: "p5_alg", q: "🎁 2x + 8 = 20. Find x.", options: ["6", "14", "10", "4"], answer: "6", hint: "2x=12; x=6." },
  { topicId: "p5_alg", q: "⚖️ y + 3 = 3. Find y.", options: ["0", "6", "1", "3"], answer: "0", hint: "y=0." },
  { topicId: "p5_alg", q: "🎁 5x − 10 = 15. Find x.", options: ["5", "1", "25", "3"], answer: "5", hint: "5x=25; x=5." },
  { topicId: "p5_alg", q: "⚖️ 10 = 2x. Find x.", options: ["5", "8", "12", "20"], answer: "5", hint: "x=10÷2=5." },
  { topicId: "p5_alg", q: "🎁 3x − 3 = 12. Find x.", options: ["5", "3", "9", "15"], answer: "5", hint: "3x=15; x=5." },
  { topicId: "p5_alg", q: "⚖️ Meaning of '=' in algebra?", options: ["Both sides are equal / balanced", "Always multiply", "Guess randomly", "Ignore left side"], answer: "Both sides are equal / balanced", hint: "Balance the scale." },
  { topicId: "p5_alg", q: "🎁 8x = 64. Find x.", options: ["8", "7", "56", "9"], answer: "8", hint: "64÷8=8." },
  { topicId: "p5_alg", q: "⚖️ x/2 = 9. Find x. (x ÷ 2 = 9)", options: ["18", "4.5", "11", "7"], answer: "18", hint: "x=9×2=18." },
  { topicId: "p5_alg", q: "🎁 4x + 4 = 24. Find x.", options: ["5", "6", "20", "7"], answer: "5", hint: "4x=20; x=5." },
  { topicId: "p5_alg", q: "⚖️ 9 + x = 17. Find x.", options: ["8", "26", "9", "7"], answer: "8", hint: "x=17−9=8." },
  { topicId: "p5_alg", q: "🎁 2x − 1 = 13. Find x.", options: ["7", "6", "14", "12"], answer: "7", hint: "2x=14; x=7." },
  { topicId: "p5_alg", q: "⚖️ If x=3, value of 5x+1?", options: ["16", "15", "8", "19"], answer: "16", hint: "5×3+1=16." },
  { topicId: "p5_alg", q: "🎁 7 + 2x = 17. Find x.", options: ["5", "10", "24", "4"], answer: "5", hint: "2x=10; x=5." },
  { topicId: "p5_alg", q: "⚖️ Undo addition with…", options: ["Subtraction", "Multiplication", "More addition", "Squaring"], answer: "Subtraction", hint: "Inverse of + is −." },
  { topicId: "p5_alg", q: "🎁 Undo multiplication with…", options: ["Division", "Addition", "More multiplication", "Subtraction only"], answer: "Division", hint: "Inverse of × is ÷." },
  { topicId: "p5_alg", q: "⚖️ 12 = x + 4. Find x.", options: ["8", "16", "3", "48"], answer: "8", hint: "x=12−4=8." },
  { topicId: "p5_alg", q: "🎁 3(x) = 21 means…", options: ["x = 7", "x = 18", "x = 24", "x = 3"], answer: "x = 7", hint: "21÷3=7." }
];


let currentQuizObj = null;
let quizAnswered = false;
let quizNumberCount = 0;

function generateDynamicHKQuestion(topicId) {
  if (topicId === 'p1_add') {
    const a = Math.floor(Math.random() * 15) + 8, b = Math.floor(Math.random() * 12) + 5, ans = a + b;
    return { topicId, q: `🍓 Mochi picked ${a} pink strawberries and Boba Kitty picked ${b} sweet strawberries at a Yuen Long farm. What is the SUM of their strawberries?`, options: shuffleArray([String(ans), String(ans + 2), String(ans - 1), String(ans + 10)]), answer: String(ans), hint: `'Sum' means add them together: ${a} + ${b}!` };
  }
  if (topicId === 'p1_hkd') {
    const fiveCount = Math.floor(Math.random() * 3) + 2, twoCount = Math.floor(Math.random() * 4) + 1, ans = fiveCount * 5 + twoCount * 2;
    return { topicId, q: `🪙 BoLo Bear opens his piggy bank and finds ${fiveCount} five-dollar coins (HK$5) and ${twoCount} two-dollar coins (HK$2). How much money does he have altogether?`, options: shuffleArray([`HK$${ans}`, `HK$${ans + 5}`, `HK$${ans - 2}`, `HK$${ans + 3}`]), answer: `HK$${ans}`, hint: `Multiply ${fiveCount} × $5 = $${fiveCount*5}, and ${twoCount} × $2 = $${twoCount*2}, then add!` };
  }
  if (topicId === 'p3_mult') {
    const boxes = Math.floor(Math.random() * 6) + 4, perBox = Math.floor(Math.random() * 6) + 5, ans = boxes * perBox;
    return { topicId, q: `🧋 A Causeway Bay tea shop prepares ${boxes} trays, with ${perBox} cups of strawberry milk tea on each tray. What is the PRODUCT (total cups)?`, options: shuffleArray([String(ans), String(ans + boxes), String(ans - 2), String(boxes + perBox)]), answer: String(ans), hint: `'Product' means multiply: ${boxes} × ${perBox}!` };
  }
  if (topicId === 'p5_pct') {
    const price = [80, 100, 120, 200, 250][Math.floor(Math.random() * 5)], disc = [10, 20, 25, 30][Math.floor(Math.random() * 4)], pay = Math.round(price * (100 - disc) / 100);
    return { topicId, q: `🎀 A plushie bunny in Tsim Sha Tsui has an original price of HK$${price}. During the weekend sale, it is ${disc}% OFF! What is the selling price?`, options: shuffleArray([`HK$${pay}`, `HK$${price - disc}`, `HK$${Math.round(price * disc / 100)}`, `HK$${pay + 10}`]), answer: `HK$${pay}`, hint: `Pay ${100 - disc}% of $${price}: compute $${price} × ${(100 - disc)/100}!` };
  }
  const matches = staticQuizBank.filter(x => topicId === 'ALL' || x.topicId === topicId);
  const base = matches[Math.floor(Math.random() * matches.length)] || staticQuizBank[0];
  return { ...base, options: shuffleArray([...base.options]) };
}

function shuffleArray(arr) {
  const copy = [...new Set(arr)];
  while (copy.length < 4) copy.push(String(Math.floor(Math.random() * 40) + 5));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function changeQuizTopic() { playSound('pop'); loadNextQuizQuestion(); }

function loadNextQuizQuestion() {
  quizAnswered = false;
  quizNumberCount++;
  const selectedTopic = document.getElementById('quizTopicSelect').value || 'ALL';
  const matchingStatic = staticQuizBank.filter(q => selectedTopic === 'ALL' || q.topicId === selectedTopic);
  if (Math.random() < 0.9 && matchingStatic.length > 0) {
    const raw = matchingStatic[Math.floor(Math.random() * matchingStatic.length)];
    currentQuizObj = { ...raw, options: shuffleArray([...raw.options]) };
  } else {
    const pickId = selectedTopic === 'ALL' ? curriculumTopics[Math.floor(Math.random() * curriculumTopics.length)].id : selectedTopic;
    currentQuizObj = generateDynamicHKQuestion(pickId);
  }
  const topicMeta = curriculumTopics.find(t => t.id === currentQuizObj.topicId) || curriculumTopics[0];
  document.getElementById('quizBadgeTopic').textContent = `${topicMeta.emoji} ${topicMeta.band} • ${topicMeta.title}`;
  document.getElementById('quizQuestionCounter').textContent = `Question #${quizNumberCount}`;
  document.getElementById('quizQuestionText').textContent = currentQuizObj.q;
  document.getElementById('quizHintBox').classList.add('hidden');
  document.getElementById('quizFeedbackBox').classList.add('hidden');
  const optsGrid = document.getElementById('quizOptionsGrid');
  optsGrid.innerHTML = currentQuizObj.options.map((opt, i) => {
    const letters = ['A', 'B', 'C', 'D'];
    return `<button onclick="submitQuizAnswer(${i})" id="quizOpt-${i}" class="btn-kawaii text-left bg-white hover:bg-pink-50 border-3 border-2 border-purple-200 hover:border-pink-400 rounded-2xl p-4 flex items-center gap-3 shadow-sm"><span class="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 bubbly font-bold flex items-center justify-center flex-shrink-0">${letters[i]}</span><span class="font-extrabold text-slate-800 text-base sm:text-lg">${opt}</span></button>`;
  }).join('');
  appState.mochiMood = 'happy';
  refreshAllMascotSVGs();
  document.getElementById('quizMochiMoodTitle').textContent = "Mochi's Cheering For You! 🌟";
  document.getElementById('quizMochiMoodMsg').textContent = "Spot the key English maths words, take your time, and tap an answer!";
}

function showQuizHint() {
  playSound('pop');
  const box = document.getElementById('quizHintBox');
  box.textContent = `💡 Mochi's Hint: ${currentQuizObj.hint}`;
  box.classList.remove('hidden');
}

function submitQuizAnswer(idx) {
  if (quizAnswered) return;
  quizAnswered = true;
  const chosen = currentQuizObj.options[idx];
  const isCorrect = chosen === currentQuizObj.answer;
  const feedbackBox = document.getElementById('quizFeedbackBox');
  feedbackBox.classList.remove('hidden');
  currentQuizObj.options.forEach((opt, i) => {
    const btn = document.getElementById(`quizOpt-${i}`);
    if (opt === currentQuizObj.answer) { btn.classList.replace('border-purple-200', 'border-emerald-500'); btn.classList.add('bg-emerald-50'); }
    else if (i === idx && !isCorrect) { btn.classList.replace('border-purple-200', 'border-rose-400'); btn.classList.add('bg-rose-50'); }
  });
  if (isCorrect) {
    playSound('correct'); spawnConfettiBurst();
    appState.gems += 5; appState.streak += 1; appState.jokeCounter += 1; appState.mochiMood = 'cheer';
    triggerMochiAnimation('mochi-jump');
    feedbackBox.className = 'rounded-2xl p-4 border-2 bg-emerald-50 border-emerald-400 text-emerald-900 font-extrabold';
    feedbackBox.innerHTML = `🎉 Yay!! Spot on! The answer is <strong>${currentQuizObj.answer}</strong>! You earned <strong>+5 💎 Star Gems</strong>!`;
    document.getElementById('quizMochiMoodTitle').textContent = "Superstar Maths Genius!! 🥳";
    document.getElementById('quizMochiMoodMsg').textContent = `"Woohoo! My bunny ears are wiggling with joy! Streak: ${appState.streak} 🔥!"`;
    if (appState.jokeCounter >= 3) {
      appState.jokeCounter = 0; appState.gems += 5; playSound('fanfare');
      const unlockedJoke = mathsJokes[Math.floor(Math.random() * mathsJokes.length)];
      document.getElementById('unlockedJokeText').textContent = `🔓 UNLOCKED (+5 Bonus 💎): "${unlockedJoke}"`;
      showToast('😂', '3-in-a-row! Funny Maths Joke + 5 Bonus Gems Unlocked!');
    }
  } else {
    playSound('boing'); appState.streak = 0; appState.mochiMood = 'oops';
    triggerMochiAnimation('mochi-wobble');
    feedbackBox.className = 'rounded-2xl p-4 border-2 bg-rose-50 border-rose-300 text-rose-900 font-extrabold';
    feedbackBox.innerHTML = `🙈 Oopsie-daisy! Not quite! The correct answer is <strong>${currentQuizObj.answer}</strong>.<br><span class="text-sm font-bold">${currentQuizObj.hint}</span>`;
    document.getElementById('quizMochiMoodTitle').textContent = "Hehe, Brain Tickle! 🐰💭";
    document.getElementById('quizMochiMoodMsg').textContent = `"Even bunnies hop into puddles sometimes! Check the hint and let's crush the next one!"`;
  }
  updateHeaderCounters();
  refreshAllMascotSVGs();
}

const cafeItems = [
  { name: '🍓 Strawberry Boba Tea', emoji: '🧋' },
  { name: '🥯 Crispy Pineapple Bun', emoji: '🥯' },
  { name: '🥧 Golden HK Egg Tart', emoji: '🥧' },
  { name: '🍮 Sweet Mango Pudding', emoji: '🍮' }
];
let currentCafeOrder = null;

function resetCafeOrder() {
  const level = document.getElementById('cafeLevelSelect').value;
  const item = cafeItems[Math.floor(Math.random() * cafeItems.length)];
  const useKitty = Math.random() < 0.5;
  document.getElementById('cafeCustomerSvg').innerHTML = useKitty ? getBobaKittySVG() : getBoLoBearSVG();
  document.getElementById('cafeCustomerName').textContent = useKitty ? 'Boba Kitty' : 'BoLo the Pineapple Bun Bear';
  document.getElementById('cafeItemBadge').textContent = item.name;
  document.getElementById('cafeFeedbackBanner').classList.add('hidden');
  let q = '', ans = 0;
  if (level === 'easy') {
    const a = Math.floor(Math.random() * 12) + 5, b = Math.floor(Math.random() * 9) + 3;
    ans = a + b; q = `"Yum! Please add ${a} spoons of strawberry syrup and ${b} tapioca pearls! What is ${a} + ${b}?"`;
  } else if (level === 'medium') {
    const qty = Math.floor(Math.random() * 5) + 3, price = [6, 8, 9, 12][Math.floor(Math.random() * 4)];
    ans = qty * price; q = `"Hello Chef! I'd like ${qty} orders of ${item.name} at HK$${price} each. How much is ${qty} × ${price}?"`;
  } else {
    const orig = [40, 60, 80, 100][Math.floor(Math.random() * 4)], off = [10, 25, 50][Math.floor(Math.random() * 3)];
    ans = Math.round(orig * (100 - off) / 100); q = `"VIP Voucher time! My HK$${orig} ${item.name} combo has ${off}% OFF! How many dollars do I pay?"`;
  }
  const choices = shuffleArray([String(ans), String(ans + 4), String(Math.max(1, ans - 3)), String(ans + 10)]);
  currentCafeOrder = { ans: String(ans), choices };
  document.getElementById('cafeOrderQuestion').textContent = q;
  document.getElementById('cafeChoicesGrid').innerHTML = choices.map(c => `<button onclick="serveCafeCustomer('${c}')" class="btn-kawaii bg-pink-100 hover:bg-pink-200 border-3 border-2 border-pink-300 text-pink-900 bubbly text-2xl font-bold py-4 rounded-2xl shadow-sm">${c}</button>`).join('');
}

function serveCafeCustomer(val) {
  const banner = document.getElementById('cafeFeedbackBanner');
  banner.classList.remove('hidden');
  if (val === currentCafeOrder.ans) {
    playSound('correct'); spawnConfettiBurst();
    appState.gems += 5; appState.cafeServed += 1;
    document.getElementById('cafeServedCount').textContent = appState.cafeServed;
    updateHeaderCounters();
    banner.className = 'rounded-2xl p-3.5 text-center font-extrabold text-base border-2 bg-emerald-50 border-emerald-400 text-emerald-800';
    banner.textContent = `🧋 Order Up! Delicious! Customer tipped you +5 💎 Star Gems! Next customer arriving...`;
    setTimeout(resetCafeOrder, 1300);
  } else {
    playSound('boing');
    banner.className = 'rounded-2xl p-3.5 text-center font-extrabold text-base border-2 bg-amber-50 border-amber-400 text-amber-900';
    banner.textContent = `🙈 Oops! Too salty! Try tapping another number for this recipe!`;
  }
}

const boutiqueAccessories = [
  { id: 'rainbow_bow', name: 'Rainbow Ear Bow', emoji: '🎀', cost: 0 },
  { id: 'tiara', name: 'Princess Gem Tiara', emoji: '👑', cost: 15 },
  { id: 'star_glasses', name: 'Superstar Glasses', emoji: '🤩', cost: 20 },
  { id: 'eggtart_badge', name: 'HK Egg Tart Badge', emoji: '🥧', cost: 15 },
  { id: 'magic_wand', name: 'Starlight Wand', emoji: '🪄', cost: 25 },
  { id: 'wizard_hat', name: 'Maths Wizard Hat', emoji: '🧙‍♀️', cost: 30 }
];

const albumStickers = [
  { id: 'sticker_eggtart', name: 'Golden Egg Tart', emoji: '🥧', desc: 'Fresh out of the Wan Chai oven!', cost: 0 },
  { id: 'sticker_boba', name: 'Strawberry Boba', emoji: '🧋', desc: 'Extra chewy tapioca pearls!', cost: 15 },
  { id: 'sticker_ferry', name: 'Star Ferry Boat', emoji: '⛴️', desc: 'Sailing Victoria Harbour!', cost: 20 },
  { id: 'sticker_panda', name: 'Ocean Park Panda', emoji: '🐼', desc: 'Bamboo geometry master!', cost: 20 },
  { id: 'sticker_dimsum', name: 'Happy Har Gow', emoji: '🥟', desc: 'Steamy Sunday Yum Cha!', cost: 25 },
  { id: 'sticker_trophy', name: 'HK Maths Queen', emoji: '🏆', desc: 'Ultimate P1–P6 Superstar!', cost: 35 }
];

function renderDressUpView() {
  document.getElementById('dressupGemCount').textContent = appState.gems;
  document.getElementById('accessoriesGrid').innerHTML = boutiqueAccessories.map(item => {
    const unlocked = appState.unlockedAccessories.includes(item.id);
    const equipped = appState.equippedAccessories.includes(item.id);
    return `<div class="rounded-2xl p-3.5 border-2 text-center space-y-2 transition ${equipped ? 'bg-pink-50 border-pink-400 shadow-sm' : 'bg-slate-50 border-slate-200'}"><div class="text-3xl">${item.emoji}</div><p class="bubbly text-sm font-bold text-slate-800">${item.name}</p>${unlocked ? `<button onclick="toggleAccessory('${item.id}')" class="btn-kawaii w-full py-1.5 rounded-xl font-extrabold text-xs ${equipped ? 'bg-pink-500 text-white' : 'bg-white border-2 border-pink-300 text-pink-700'}">${equipped ? '✓ Wearing' : 'Wear'}</button>` : `<button onclick="buyAccessory('${item.id}', ${item.cost})" class="btn-kawaii w-full py-1.5 rounded-xl font-extrabold text-xs bg-amber-300 hover:bg-amber-400 text-amber-950">Unlock 💎 ${item.cost}</button>`}</div>`;
  }).join('');
  document.getElementById('stickerCountBadge').textContent = `${appState.unlockedStickers.length} / ${albumStickers.length} Collected`;
  document.getElementById('stickersGrid').innerHTML = albumStickers.map(st => {
    const owned = appState.unlockedStickers.includes(st.id);
    return `<div class="rounded-2xl p-3.5 border-2 text-center space-y-1.5 ${owned ? 'bg-amber-50 border-amber-300' : 'bg-slate-100 border-dashed border-slate-300'}"><div class="text-4xl ${owned ? '' : 'grayscale opacity-40'}">${st.emoji}</div><p class="bubbly text-sm font-bold text-slate-800">${st.name}</p><p class="text-[11px] font-bold text-slate-500">${owned ? st.desc : 'Locked Sticker'}</p>${owned ? `<span class="inline-block text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">★ Collected!</span>` : `<button onclick="buySticker('${st.id}', ${st.cost})" class="btn-kawaii w-full py-1 rounded-xl font-extrabold text-xs bg-purple-500 text-white">Collect 💎 ${st.cost}</button>`}</div>`;
  }).join('');
  refreshAllMascotSVGs();
}

function buyAccessory(id, cost) {
  if (appState.gems < cost) { playSound('boing'); showToast('💎', `Need ${cost - appState.gems} more Gems! Play Quiz Quest or Boba Cafe!`); return; }
  playSound('fanfare'); spawnConfettiBurst();
  appState.gems -= cost; appState.unlockedAccessories.push(id);
  toggleAccessory(id); updateHeaderCounters(); renderDressUpView();
}

function toggleAccessory(id) {
  playSound('pop');
  if (id === 'tiara' && !appState.equippedAccessories.includes('tiara')) appState.equippedAccessories = appState.equippedAccessories.filter(x => x !== 'wizard_hat');
  if (id === 'wizard_hat' && !appState.equippedAccessories.includes('wizard_hat')) appState.equippedAccessories = appState.equippedAccessories.filter(x => x !== 'tiara');
  if (appState.equippedAccessories.includes(id)) appState.equippedAccessories = appState.equippedAccessories.filter(x => x !== id);
  else appState.equippedAccessories.push(id);
  renderDressUpView();
}

function UnequipAllAccessories() { playSound('pop'); appState.equippedAccessories = []; renderDressUpView(); }

function buySticker(id, cost) {
  if (appState.gems < cost) { playSound('boing'); showToast('💎', `Need ${cost - appState.gems} more Gems to unlock this sticker!`); return; }
  playSound('fanfare'); spawnConfettiBurst();
  appState.gems -= cost; appState.unlockedStickers.push(id);
  updateHeaderCounters(); renderDressUpView();
  showToast('🌟', 'New Hong Kong Kawaii Sticker added to your album!');
}

const mathsVocabulary = [
  { term: 'Sum / Altogether', zh: '和 / 總共', emoji: '➕', level: 'P1–P2', def: 'The total result when you add two or more numbers together.', ex: 'The sum of 8 and 5 is 13 (8 + 5 = 13).' },
  { term: 'Difference', zh: '差 (相差)', emoji: '➖', level: 'P1–P2', def: 'The result when you subtract one number from another.', ex: 'The difference between 15 and 6 is 9 (15 − 6 = 9).' },
  { term: 'Product', zh: '積 (乘積)', emoji: '✖️', level: 'P2–P3', def: 'The answer when two or more numbers are multiplied together.', ex: 'The product of 4 and 6 is 24 (4 × 6 = 24).' },
  { term: 'Quotient', zh: '商', emoji: '➗', level: 'P3–P4', def: 'The main whole-number answer when you divide one number by another.', ex: 'In 20 ÷ 4 = 5, the quotient is 5.' },
  { term: 'Remainder', zh: '餘數', emoji: '🎁', level: 'P3–P4', def: 'The amount left over after dividing into equal groups.', ex: '14 ÷ 4 = 3 with a remainder of 2.' },
  { term: 'Numerator', zh: '分子 (分數上方數字)', emoji: '⬆️', level: 'P3–P4', def: 'The TOP number in a fraction showing how many parts are chosen.', ex: 'In 3/8 of an egg tart, 3 is the numerator.' },
  { term: 'Denominator', zh: '分母 (分數下方數字)', emoji: '⬇️', level: 'P3–P4', def: 'The BOTTOM number in a fraction showing total equal parts in a whole.', ex: 'In 3/8 of an egg tart, 8 is the denominator.' },
  { term: 'Perimeter', zh: '周界', emoji: '🚧', level: 'P3–P4', def: 'The total distance around the outside edge of a 2D shape.', ex: 'A 5 cm by 3 cm card has perimeter (5 + 3) × 2 = 16 cm.' },
  { term: 'Area', zh: '面積', emoji: '🟩', level: 'P4', def: 'The amount of surface inside a flat shape, measured in square units (cm², m²).', ex: 'Area of a 5 m × 3 m garden = 15 m².' },
  { term: 'Multiple & Factor', zh: '倍數 與 因數', emoji: '🔢', level: 'P4', def: 'Factors divide evenly into a number; Multiples are in its times table!', ex: '3 is a factor of 12; 12 is a multiple of 3.' },
  { term: 'Percentage & Discount', zh: '百分率 與 折扣', emoji: '🛍️', level: 'P5–P6', def: 'Parts per 100 (%). Note: "20% OFF" in English means you pay 80% (八折)!', ex: '$100 item at 20% OFF costs $80.' },
  { term: 'Average Speed', zh: '平均速率', emoji: '🚇', level: 'P6', def: 'How much distance is travelled per unit of time (Speed = Distance ÷ Time).', ex: '120 km ÷ 2 hours = 60 km/h.' }
];

function toggleWordModal(show) {
  playSound('pop');
  const modal = document.getElementById('wordHelperModal');
  if (show) { modal.classList.remove('hidden'); renderVocabCards(); }
  else modal.classList.add('hidden');
}

function renderVocabCards() {
  const query = (document.getElementById('vocabSearchInput').value || '').toLowerCase().trim();
  const showZh = document.getElementById('chineseHintToggle').checked;
  const filtered = mathsVocabulary.filter(v => v.term.toLowerCase().includes(query) || v.def.toLowerCase().includes(query) || v.zh.includes(query));
  document.getElementById('vocabCardsContainer').innerHTML = filtered.map(v => `
    <div class="bg-purple-50/60 rounded-2xl p-4 border-2 border-purple-200 space-y-2">
      <div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2"><span class="text-2xl">${v.emoji}</span><div><h4 class="bubbly text-lg font-bold text-purple-900 leading-tight">${v.term}</h4>${showZh ? `<span class="text-xs font-extrabold text-pink-600">繁體中文: ${v.zh}</span>` : ''}</div></div><span class="text-[11px] font-extrabold bg-white px-2.5 py-0.5 rounded-full border border-purple-200 text-purple-700">${v.level}</span></div>
      <p class="text-sm font-bold text-slate-700">${v.def}</p>
      <div class="bg-white rounded-xl px-3 py-2 text-xs font-extrabold text-emerald-800 border border-emerald-200">✨ Example: ${v.ex}</div>
    </div>`).join('');
}

function switchTab(tabName) {
  playSound('pop');
  ['hub', 'lesson', 'quiz', 'cafe', 'dressup'].forEach(t => {
    document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tabName);
    const btn = document.getElementById(`tab-${t}`);
    if (t === tabName) btn.className = 'nav-tab btn-kawaii whitespace-nowrap px-4 py-2 rounded-2xl bubbly text-sm sm:text-base font-bold bg-pink-500 text-white shadow-[0_4px_0_#be185d] border-2 border-pink-600';
    else btn.className = 'nav-tab btn-kawaii whitespace-nowrap px-4 py-2 rounded-2xl bubbly text-sm sm:text-base font-bold bg-white text-slate-700 hover:bg-pink-50 border-2 border-pink-200 shadow-[0_4px_0_#fbcfe8]';
  });
  if (tabName === 'lesson') renderLessonView();
  if (tabName === 'dressup') renderDressUpView();
  if (tabName === 'cafe' && !currentCafeOrder) resetCafeOrder();
}

function updateHeaderCounters() {
  document.getElementById('gemCountDisplay').textContent = appState.gems;
  document.getElementById('streakHeaderDisplay').textContent = appState.streak;
  document.getElementById('jokeMeterText').textContent = `${appState.jokeCounter} / 3`;
  const dressGem = document.getElementById('dressupGemCount');
  if (dressGem) dressGem.textContent = appState.gems;
}

function spawnConfettiBurst() {
  const colors = ['#FF6B9E', '#B983FF', '#FFD166', '#6EE7B7', '#60A5FA'];
  for (let i = 0; i < 32; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const size = Math.random() * 8 + 6;
    piece.style.width = `${size}px`; piece.style.height = `${size}px`;
    piece.style.left = `${50 + (Math.random() - 0.5) * 20}vw`; piece.style.top = `42vh`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 420}px`);
    piece.style.setProperty('--ty', `${(Math.random() - 0.8) * 340 + 180}px`);
    piece.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1400);
  }
}

let toastTimer = null;
function showToast(emoji, msg) {
  const toast = document.getElementById('kawaiiToast');
  document.getElementById('toastEmoji').textContent = emoji;
  document.getElementById('toastMessage').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3400);
}

window.onload = function () {
  refreshAllMascotSVGs();
  populateTopicDropdowns();
  renderTopicsHub();
  renderLessonView();
  loadNextQuizQuestion();
  resetCafeOrder();
  renderDressUpView();
  updateHeaderCounters();
};
