'use strict';

// ============================================================================
// 1. أنماط التلاوة (١٤ نمطاً) + المؤثرات الجديدة
// ============================================================================
const RECITATION_STYLES = [
      // --- فئة التلاوة والخشوع (4) ---
      {
        id: 'pure_studio',
        category: 'recitation',
        categoryLabel: 'التلاوة والخشوع',
        name: 'تلاوة استوديو نقية',
        badge: 'نقاء ووضوح',
        desc: 'توازن مثالي ونظيف بين وضوح الحروف ودفء الصوت دون مبالغة في الصدى.',
        params: {
          denoise: 42, warmth: 2.5, clarity: 3.5, jawab: 1.5, deess: 35,
          dynamics: 42, predelay: 18, decay: 1.1, wetMix: 18, saturation: 20, masterGain: 100
        }
      },
      {
        id: 'warm_khushu',
        category: 'recitation',
        categoryLabel: 'التلاوة والخشوع',
        name: 'تلاوة خشوعية دافئة',
        badge: 'خشوع وسكينة',
        desc: 'طابع هادئ ومريح للأذن يبرز دفء القرار والهمس الخاشع بصدى ناعم.',
        params: {
          denoise: 50, warmth: 4.5, clarity: 2.0, jawab: 0.5, deess: 45,
          dynamics: 38, predelay: 24, decay: 1.6, wetMix: 25, saturation: 30, masterGain: 100
        }
      },
      {
        id: 'clear_tartil',
        category: 'recitation',
        categoryLabel: 'التلاوة والخشوع',
        name: 'ترتيل واضح ومرتّب',
        badge: 'ترتيل متقن',
        desc: 'إبراز دقيق للحروف والوقفات والمدود بصدى قصير منضبط لوضوح تام.',
        params: {
          denoise: 48, warmth: 1.5, clarity: 4.5, jawab: 2.0, deess: 40,
          dynamics: 48, predelay: 14, decay: 0.8, wetMix: 14, saturation: 16, masterGain: 102
        }
      },
      {
        id: 'deep_tajwid',
        category: 'recitation',
        categoryLabel: 'التلاوة والخشوع',
        name: 'تجويد عميق ومخملي',
        badge: 'عمق ومخملي',
        desc: 'عمق غني للغنة والمدود والقرار مع نعومة مخملية وهارمونيات دافئة.',
        params: {
          denoise: 40, warmth: 5.5, clarity: 2.5, jawab: 1.0, deess: 42,
          dynamics: 46, predelay: 26, decay: 1.7, wetMix: 27, saturation: 38, masterGain: 100
        }
      },

      // --- فئة القاعات والفضاءات الصوتية (5) ---
      {
        id: 'grand_hall',
        category: 'spaces',
        categoryLabel: 'القاعات والفضاءات',
        name: 'محفل كبير / قاعة واسعة',
        badge: 'رحابة محفل',
        desc: 'رحابة صوتية واسعة تحاكي المحافل الكبرى مع الحفاظ على وضوح مخارج الحروف.',
        params: {
          denoise: 45, warmth: 3.5, clarity: 3.0, jawab: 2.0, deess: 38,
          dynamics: 45, predelay: 38, decay: 2.5, wetMix: 36, saturation: 25, masterGain: 100
        }
      },
      {
        id: 'sacred_sanctuary',
        category: 'spaces',
        categoryLabel: 'القاعات والفضاءات',
        name: 'مساحات الحرم / صدى روحاني',
        badge: 'صدى روحاني',
        desc: 'امتداد صوتي مهيب وروحاني بتأخير مسبق مدروس حتى لا تتداخل الكلمات.',
        params: {
          denoise: 42, warmth: 3.0, clarity: 2.5, jawab: 2.0, deess: 35,
          dynamics: 40, predelay: 52, decay: 3.4, wetMix: 44, saturation: 22, masterGain: 100
        }
      },
      {
        id: 'hijazi_mosque',
        category: 'spaces',
        categoryLabel: 'القاعات والفضاءات',
        name: 'مسجد حجازي هادئ',
        badge: 'رحابة معتدلة',
        desc: 'انسيابية صوتية دافئة وموزونة تمنح التلاوة أفقاً مريحاً دون تشتيت.',
        params: {
          denoise: 46, warmth: 3.5, clarity: 3.2, jawab: 1.5, deess: 38,
          dynamics: 42, predelay: 28, decay: 1.9, wetMix: 29, saturation: 24, masterGain: 100
        }
      },
      {
        id: 'classic_radio',
        category: 'spaces',
        categoryLabel: 'القاعات والفضاءات',
        name: 'إذاعة القرآن الكلاسيكية',
        badge: 'طابع إذاعي',
        desc: 'حضور إذاعي متماسك وواضح ومريح على مختلف السماعات وهواتف المستمعين.',
        params: {
          denoise: 55, warmth: 3.0, clarity: 3.5, jawab: 1.5, deess: 45,
          dynamics: 58, predelay: 16, decay: 1.0, wetMix: 16, saturation: 26, masterGain: 104
        }
      },
      {
        id: 'quran_majlis',
        category: 'spaces',
        categoryLabel: 'القاعات والفضاءات',
        name: 'مجلس قرآني حميمي',
        badge: 'قرب وحميمية',
        desc: 'صوت قريب ودافئ كأنه في مجلس قرآني صغير بصدى خفيف جداً ووضوح عالٍ.',
        params: {
          denoise: 52, warmth: 3.5, clarity: 3.8, jawab: 1.0, deess: 42,
          dynamics: 44, predelay: 10, decay: 0.55, wetMix: 10, saturation: 22, masterGain: 100
        }
      },

      // --- فئة الطبقات والنقاء الصوتي (5) ---
      {
        id: 'qarar_jawab_clarity',
        category: 'clarity',
        categoryLabel: 'الطبقات والنقاء',
        name: 'نقاء طبقة القرار والجواب',
        badge: 'توازن الطبقات',
        desc: 'موازنة دقيقة بين عمق القرار وصفاء الجواب لإبراز انتقالات المقامات بوضوح.',
        params: {
          denoise: 45, warmth: 4.0, clarity: 4.0, jawab: 3.5, deess: 36,
          dynamics: 44, predelay: 20, decay: 1.3, wetMix: 21, saturation: 24, masterGain: 100
        }
      },
      {
        id: 'articulation_ghunnah',
        category: 'clarity',
        categoryLabel: 'الطبقات والنقاء',
        name: 'إبراز مخارج الحروف والغنّة',
        badge: 'مخارج وغنة',
        desc: 'تركيز مدروس على وضوح المخارج وحروف الغنة والمدود لتسهيل المتابعة والتدبر.',
        params: {
          denoise: 54, warmth: 3.0, clarity: 5.5, jawab: 2.0, deess: 44,
          dynamics: 50, predelay: 15, decay: 0.9, wetMix: 15, saturation: 20, masterGain: 102
        }
      },
      {
        id: 'harshness_taming',
        category: 'clarity',
        categoryLabel: 'الطبقات والنقاء',
        name: 'تهدئة حدة الصرير والضوضاء',
        badge: 'تنعيم وتصفية',
        desc: 'تخفيف واضح لضوضاء الغرفة والصفير والحدة الناتجة عن تسجيلات الهاتف القريبة.',
        params: {
          denoise: 72, warmth: 2.5, clarity: 2.5, jawab: -0.5, deess: 72,
          dynamics: 52, predelay: 16, decay: 0.95, wetMix: 15, saturation: 14, masterGain: 100
        }
      },
      {
        id: 'night_qiyam',
        category: 'clarity',
        categoryLabel: 'الطبقات والنقاء',
        name: 'تلاوة ليلية هادئة (قيام)',
        badge: 'سكينة الليل',
        desc: 'تلاوة ليلية ناعمة ومريحة للسمع بتوازن لطيف بين الدفء والصفاء وامتداد هادئ.',
        params: {
          denoise: 58, warmth: 4.0, clarity: 2.2, jawab: 0.0, deess: 50,
          dynamics: 40, predelay: 26, decay: 1.5, wetMix: 22, saturation: 28, masterGain: 95
        }
      },
      {
        id: 'chest_gravitas',
        category: 'clarity',
        categoryLabel: 'الطبقات والنقاء',
        name: 'إبراز رنين الصدر والوقار',
        badge: 'وقار ورنين',
        desc: 'تعزيز رنين الصدر والثبات والوقار في التلاوة مع الحفاظ على صفاء الحروف.',
        params: {
          denoise: 46, warmth: 6.5, clarity: 3.0, jawab: 1.0, deess: 40,
          dynamics: 48, predelay: 22, decay: 1.4, wetMix: 22, saturation: 34, masterGain: 100
        }
      }
    ];

// قيم المؤثرات الخمسة الجديدة لكل نمط (mud: dB، والباقي نسب مئوية)
const EXTRA_DEFAULTS = { mud: -1.5, exciter: 12, chorus: 8, width: 100, echo: 0 };
const EXTRA_BY_STYLE = {
  pure_studio:         { mud: -2,   exciter: 12, chorus: 8,  width: 105, echo: 0 },
  warm_khushu:         { mud: -1,   exciter: 8,  chorus: 14, width: 110, echo: 6 },
  clear_tartil:        { mud: -3,   exciter: 20, chorus: 5,  width: 100, echo: 0 },
  deep_tajwid:         { mud: -1,   exciter: 10, chorus: 16, width: 112, echo: 5 },
  grand_hall:          { mud: -2,   exciter: 12, chorus: 18, width: 125, echo: 10 },
  sacred_sanctuary:    { mud: -2,   exciter: 10, chorus: 20, width: 135, echo: 16 },
  hijazi_mosque:       { mud: -2,   exciter: 12, chorus: 14, width: 118, echo: 8 },
  classic_radio:       { mud: -3,   exciter: 18, chorus: 0,  width: 90,  echo: 0 },
  quran_majlis:        { mud: -2,   exciter: 14, chorus: 6,  width: 100, echo: 0 },
  qarar_jawab_clarity: { mud: -2,   exciter: 14, chorus: 10, width: 108, echo: 0 },
  articulation_ghunnah:{ mud: -3.5, exciter: 25, chorus: 4,  width: 100, echo: 0 },
  harshness_taming:    { mud: -2,   exciter: 4,  chorus: 8,  width: 100, echo: 0 },
  night_qiyam:         { mud: -1.5, exciter: 6,  chorus: 14, width: 115, echo: 6 },
  chest_gravitas:      { mud: -0.5, exciter: 8,  chorus: 10, width: 105, echo: 0 }
};
RECITATION_STYLES.forEach((s) => {
  s.params = Object.assign({}, s.params, EXTRA_DEFAULTS, EXTRA_BY_STYLE[s.id] || {});
});

// ============================================================================
// 2. الحالة المركزية
// ============================================================================
const STORE_KEY = 'naqaa_tilawa_v2';

const state = {
  activeStyleId: RECITATION_STYLES[0].id,
  activeCategory: 'all',
  params: { ...RECITATION_STYLES[0].params },
  bypassMode: false,
  isLooping: true,

  audioCtx: null,
  chain: null,            // سلسلة المعالجة الحية
  sourceBuffer: null,
  sourceNode: null,
  isPlaying: false,
  playbackStartTime: 0,
  playbackOffset: 0,
  duration: 0,
  fileBaseName: 'تلاوة_محسنة',
  isSeeking: false,

  mediaRecorder: null,
  micStream: null,
  micChunks: [],
  micAnalyser: null,
  micSourceNode: null,
  isRecording: false,
  isPausedRec: false,
  recSeconds: 0,
  recTimerInterval: null,
  micPermissionState: 'prompt',

  animFrameId: null,
  isExporting: false,
  toastTimeout: null,
  impulseTimer: null
};

const isNative = () => !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());

function saveSettings() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      styleId: state.activeStyleId,
      params: state.params,
      dark: document.documentElement.classList.contains('dark'),
      loop: state.isLooping
    }));
  } catch (_) {}
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (s.styleId && RECITATION_STYLES.some((x) => x.id === s.styleId)) state.activeStyleId = s.styleId;
    if (s.params && typeof s.params === 'object') {
      Object.keys(state.params).forEach((k) => {
        if (typeof s.params[k] === 'number' && isFinite(s.params[k])) state.params[k] = s.params[k];
      });
    }
    if (typeof s.dark === 'boolean') document.documentElement.classList.toggle('dark', s.dark);
    if (typeof s.loop === 'boolean') state.isLooping = s.loop;
  } catch (_) {}
}

// ============================================================================
// 3. مراجع العناصر
// ============================================================================
const $ = (id) => document.getElementById(id);
const dom = {
  themeToggleBtn: $('themeToggleBtn'), themeIcon: $('themeIcon'), themeLabel: $('themeLabel'),
  resetAllBtn: $('resetAllBtn'), openGuideBtn: $('openGuideBtn'), closeGuideBtn: $('closeGuideBtn'),
  offlineGuideModal: $('offlineGuideModal'),
  toastBanner: $('toastBanner'), toastInner: $('toastInner'), toastMessage: $('toastMessage'), toastCloseBtn: $('toastCloseBtn'),
  dropZone: $('dropZone'), audioFileInput: $('audioFileInput'), chooseFileBtn: $('chooseFileBtn'),
  loadedFileName: $('loadedFileName'), activeSourceBadge: $('activeSourceBadge'),
  micStatusDot: $('micStatusDot'), micStatusText: $('micStatusText'), micPermissionBadge: $('micPermissionBadge'),
  checkMicPermBtn: $('checkMicPermBtn'), micPermissionDetailText: $('micPermissionDetailText'),
  recTimer: $('recTimer'), micLevelPercent: $('micLevelPercent'), micLevelBar: $('micLevelBar'),
  startRecBtn: $('startRecBtn'), pauseRecBtn: $('pauseRecBtn'), stopRecBtn: $('stopRecBtn'),
  modeProcessedBtn: $('modeProcessedBtn'), modeBypassBtn: $('modeBypassBtn'),
  liveStyleTag: $('liveStyleTag'), liveABTag: $('liveABTag'), visualizerCanvas: $('visualizerCanvas'),
  seekBar: $('seekBar'), currentTimeLabel: $('currentTimeLabel'), totalTimeLabel: $('totalTimeLabel'),
  playPauseBtn: $('playPauseBtn'), playPauseIcon: $('playPauseIcon'), playPauseText: $('playPauseText'),
  stopPlayBtn: $('stopPlayBtn'), loopBtn: $('loopBtn'), loopStatusText: $('loopStatusText'),
  autoEnhanceBtn: $('autoEnhanceBtn'), normalizeChk: $('normalizeChk'),
  exportFormatSelect: $('exportFormatSelect'), exportAudioBtn: $('exportAudioBtn'), exportBtnText: $('exportBtnText'),
  exportProgressBox: $('exportProgressBox'), exportStatusLabel: $('exportStatusLabel'),
  exportPercentLabel: $('exportPercentLabel'), exportProgressBar: $('exportProgressBar'),
  categoryTabs: $('categoryTabs'), presetsGrid: $('presetsGrid')
};

// ============================================================================
// 4. أدوات مساعدة
// ============================================================================
function showToast(message, type = 'info') {
  clearTimeout(state.toastTimeout);
  dom.toastMessage.textContent = message;
  dom.toastInner.className = type === 'error' ? 'toast-box error' : (type === 'success' ? 'toast-box success' : 'toast-box');
  dom.toastBanner.classList.remove('hidden');
  state.toastTimeout = setTimeout(() => dom.toastBanner.classList.add('hidden'), 4500);
}

function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function updateThemeUI() {
  const isDark = document.documentElement.classList.contains('dark');
  dom.themeIcon.textContent = isDark ? '☀️' : '🌙';
  dom.themeLabel.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
}

const dbToGain = (db) => Math.pow(10, db / 20);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function setBtnMode(btn, cls) {
  btn.className = `btn ${cls}`;
  btn.style.minHeight = '38px';
  btn.style.padding = '0.45rem 0.9rem';
  btn.style.fontSize = '0.78rem';
}

// ============================================================================
// 5. محرك الصوت: سلسلة معالجة واحدة تُستخدم للتشغيل الحي وللتصدير (نفس الصوت تماماً)
// ============================================================================
// منحنى التشبّع: يطابق الأصل عند الصفر ويحافظ على المستوى تقريباً
function makeSaturationCurve(amountPct) {
  const n = 4096;
  const curve = new Float32Array(n);
  const amt = clamp(amountPct, 0, 100) / 100;
  const d = 0.05 + 3.95 * amt;
  const norm = Math.sqrt(d * Math.tanh(d));
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    curve[i] = amt <= 0 ? x : Math.tanh(d * x) / norm;
  }
  return curve;
}

// منحنى الهارمونيات (للإشراقة): تشويه أقوى يُخلط بنسبة صغيرة
function makeExciterCurve() {
  const n = 2048;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    c[i] = Math.tanh(5 * x) * 0.9 + 0.08 * Math.tanh(3 * x + 0.4) - 0.08 * Math.tanh(0.4);
  }
  return c;
}

// استجابة صدى طبيعية: انعكاسات مبكرة + ذيل أسّي يخفت ويغمق مع الزمن
function generateRecitationImpulse(ctx, decaySec) {
  const decay = clamp(decaySec, 0.2, 5.0);
  const sr = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sr * (decay + 0.15)));
  const impulse = ctx.createBuffer(2, length, sr);
  const taps = [0.007, 0.013, 0.019, 0.029, 0.041, 0.057];
  const fadeStart = Math.max(1, length - Math.floor(sr * 0.08));

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sr;
      const env = Math.exp((-6.9 * t) / decay);
      const k = 0.85 - 0.68 * Math.min(1, t / decay);   // الذيل يصبح أغمق تدريجياً
      lp += ((Math.random() * 2 - 1) - lp) * k;
      let v = lp * env * 0.6;
      if (i > fadeStart) v *= 1 - (i - fadeStart) / (length - fadeStart);
      data[i] = v;
    }
    taps.forEach((tt, idx) => {
      const pos = Math.floor((tt + (ch ? 0.0021 : 0)) * sr);
      if (pos < length) data[pos] += (ch ? -1 : 1) * (0.55 / (1 + idx * 0.7));
    });
  }
  return impulse;
}

/**
 * يبني سلسلة المعالجة كاملة.
 * input → استريو → HPF → LPF → تنظيف الاحتقان → دفء → وضوح → إزالة صفير → هواء
 *       → [+ إشراقة هارمونية] → تشبّع → ضاغط + تعويض → [+ كورَس] → اتساع ستيريو
 *       → جاف / صدى قاعة → صدى مآذن → ماستر → محدد ذروة → خرج
 */
function buildChain(ctx, p, live) {
  const c = { ctx, live, activeSlot: 'A', lastDecay: p.decay };
  const g = () => ctx.createGain();
  const bq = (type, f, q) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; if (q != null) n.Q.value = q; return n; };

  c.input = g();
  c.stereo = g();
  c.stereo.channelCount = 2;
  c.stereo.channelCountMode = 'explicit';
  c.stereo.channelInterpretation = 'speakers';

  c.hpf = bq('highpass', 75, 0.7);
  c.lpf = bq('lowpass', 16500, 0.7);
  c.mud = bq('peaking', 320, 0.9);
  c.warmth = bq('lowshelf', 195);
  c.clarity = bq('peaking', 2650, 1.25);
  c.deess = bq('peaking', 6200, 2.4);
  c.jawab = bq('highshelf', 8800);

  c.excHp = bq('highpass', 3000, 0.7);
  c.excShaper = ctx.createWaveShaper();
  c.excShaper.curve = makeExciterCurve();
  c.excShaper.oversample = '2x';
  c.excGain = g();
  c.satIn = g();

  c.saturator = ctx.createWaveShaper();
  c.saturator.oversample = '2x';
  c.compressor = ctx.createDynamicsCompressor();
  c.compressor.knee.value = 18;
  c.compressor.attack.value = 0.015;
  c.compressor.release.value = 0.22;
  c.makeup = g();

  // كورَس: خطا تأخير مُعدَّلان بمذبذبين بطيئين لكل قناة
  c.post = g();
  c.chSplit = ctx.createChannelSplitter(2);
  c.chMerge = ctx.createChannelMerger(2);
  c.dL = ctx.createDelay(0.1); c.dL.delayTime.value = 0.018;
  c.dR = ctx.createDelay(0.1); c.dR.delayTime.value = 0.024;
  c.lfoL = ctx.createOscillator(); c.lfoL.frequency.value = 0.31;
  c.lfoR = ctx.createOscillator(); c.lfoR.frequency.value = 0.43;
  c.lfoGainL = g(); c.lfoGainL.gain.value = 0.0025;
  c.lfoGainR = g(); c.lfoGainR.gain.value = 0.0025;
  c.chorusGain = g();
  c.dryBus = g();

  // اتساع ستيريو (Mid/Side)
  c.wSplit = ctx.createChannelSplitter(2);
  c.wMerge = ctx.createChannelMerger(2);
  c.midL = g(); c.midL.gain.value = 0.5;
  c.midR = g(); c.midR.gain.value = 0.5;
  c.sideL = g(); c.sideL.gain.value = 0.5;
  c.sideR = g(); c.sideR.gain.value = -0.5;
  c.midBus = g();
  c.sideBus = g();
  c.sideInv = g(); c.sideInv.gain.value = -1;

  // صدى القاعة
  c.dryGain = g();
  c.wetGain = g();
  c.preDelay = ctx.createDelay(0.5);
  c.convA = ctx.createConvolver();
  c.convB = ctx.createConvolver();
  c.convGainA = g();
  c.convGainB = g();
  c.convA.buffer = generateRecitationImpulse(ctx, p.decay);
  c.convGainA.gain.value = 1;
  c.convGainB.gain.value = 0;
  c.wetDryMaster = g();

  // صدى المآذن
  c.echoSend = g();
  c.echoDelay = ctx.createDelay(1.0); c.echoDelay.delayTime.value = 0.31;
  c.echoLp = bq('lowpass', 3200, 0.6);
  c.echoFb = g(); c.echoFb.gain.value = 0.36;
  c.echoOut = g();

  c.bypassGain = g();
  c.master = g();
  c.limiter = ctx.createDynamicsCompressor();
  c.limiter.threshold.value = -1.5;
  c.limiter.knee.value = 0;
  c.limiter.ratio.value = 20;
  c.limiter.attack.value = 0.003;
  c.limiter.release.value = 0.08;

  // —— التوصيل ——
  c.input.connect(c.stereo);
  c.stereo.connect(c.hpf); c.hpf.connect(c.lpf); c.lpf.connect(c.mud); c.mud.connect(c.warmth);
  c.warmth.connect(c.clarity); c.clarity.connect(c.deess); c.deess.connect(c.jawab);
  c.jawab.connect(c.satIn);
  c.jawab.connect(c.excHp); c.excHp.connect(c.excShaper); c.excShaper.connect(c.excGain); c.excGain.connect(c.satIn);
  c.satIn.connect(c.saturator); c.saturator.connect(c.compressor); c.compressor.connect(c.makeup); c.makeup.connect(c.post);

  c.post.connect(c.dryBus);
  c.post.connect(c.chSplit);
  c.chSplit.connect(c.dL, 0); c.chSplit.connect(c.dR, 1);
  c.dL.connect(c.chMerge, 0, 0); c.dR.connect(c.chMerge, 0, 1);
  c.chMerge.connect(c.chorusGain); c.chorusGain.connect(c.dryBus);
  c.lfoL.connect(c.lfoGainL); c.lfoGainL.connect(c.dL.delayTime);
  c.lfoR.connect(c.lfoGainR); c.lfoGainR.connect(c.dR.delayTime);

  c.dryBus.connect(c.wSplit);
  c.wSplit.connect(c.midL, 0); c.wSplit.connect(c.sideL, 0);
  c.wSplit.connect(c.midR, 1); c.wSplit.connect(c.sideR, 1);
  c.midL.connect(c.midBus); c.midR.connect(c.midBus);
  c.sideL.connect(c.sideBus); c.sideR.connect(c.sideBus);
  c.midBus.connect(c.wMerge, 0, 0); c.midBus.connect(c.wMerge, 0, 1);
  c.sideBus.connect(c.wMerge, 0, 0);
  c.sideBus.connect(c.sideInv); c.sideInv.connect(c.wMerge, 0, 1);

  c.wMerge.connect(c.dryGain); c.dryGain.connect(c.wetDryMaster);
  c.wMerge.connect(c.preDelay);
  c.preDelay.connect(c.convA); c.preDelay.connect(c.convB);
  c.convA.connect(c.convGainA); c.convB.connect(c.convGainB);
  c.convGainA.connect(c.wetGain); c.convGainB.connect(c.wetGain);
  c.wetGain.connect(c.wetDryMaster);

  c.wetDryMaster.connect(c.echoSend);
  c.echoSend.connect(c.echoDelay); c.echoDelay.connect(c.echoLp);
  c.echoLp.connect(c.echoFb); c.echoFb.connect(c.echoDelay);
  c.echoLp.connect(c.echoOut); c.echoOut.connect(c.master);

  c.wetDryMaster.connect(c.master);
  c.input.connect(c.bypassGain); c.bypassGain.connect(c.master);
  c.master.connect(c.limiter);

  c.lfoL.start(0);
  c.lfoR.start(0);

  if (live) {
    c.analyser = ctx.createAnalyser();
    c.analyser.fftSize = 1024;
    c.analyser.smoothingTimeConstant = 0.82;
    c.limiter.connect(c.analyser);
    c.analyser.connect(ctx.destination);
  } else {
    c.limiter.connect(ctx.destination);
  }

  applyChainParams(c, p, { smooth: false, bypass: false });
  return c;
}

function applyChainParams(c, p, opts) {
  const ctx = c.ctx;
  const now = ctx.currentTime;
  const smooth = !!opts.smooth;
  const set = (param, v, tc = 0.035) => {
    if (smooth) param.setTargetAtTime(v, now, tc);
    else param.value = v;
  };
  const bypass = !!opts.bypass;

  set(c.wetDryMaster.gain, bypass ? 0 : 1, 0.025);
  set(c.bypassGain.gain, bypass ? 1 : 0, 0.025);

  set(c.hpf.frequency, 55 + (p.denoise / 100) * 95);
  set(c.lpf.frequency, 18500 - (p.denoise / 100) * 7500);
  set(c.mud.gain, p.mud);
  set(c.warmth.gain, p.warmth);
  set(c.clarity.gain, p.clarity);
  set(c.deess.gain, -(p.deess / 100) * 7.5);
  set(c.jawab.gain, p.jawab);

  set(c.excGain.gain, (p.exciter / 100) * 0.35);
  c.saturator.curve = makeSaturationCurve(p.saturation);

  set(c.compressor.ratio, 1.4 + (p.dynamics / 100) * 5.6);
  set(c.compressor.threshold, -12 - (p.dynamics / 100) * 18);
  set(c.makeup.gain, dbToGain((p.dynamics / 100) * 4.5));

  set(c.chorusGain.gain, (p.chorus / 100) * 0.55);
  const wd = p.width / 100;
  set(c.sideBus.gain, wd);

  set(c.preDelay.delayTime, p.predelay / 1000);
  const wetRatio = p.wetMix / 100;
  set(c.dryGain.gain, Math.cos(wetRatio * Math.PI * 0.5));
  set(c.wetGain.gain, Math.sin(wetRatio * Math.PI * 0.5) * 1.15);

  set(c.echoSend.gain, (p.echo / 100) * 0.6);
  set(c.echoOut.gain, 1);
  set(c.master.gain, (p.masterGain || 100) / 100);
}

// يبدّل استجابة الصدى بتلاشٍ متقاطع حتى لا يسمع المستخدم طقطقة
function crossfadeImpulse(c, decay) {
  const ctx = c.ctx;
  const now = ctx.currentTime;
  const nextSlot = c.activeSlot === 'A' ? 'B' : 'A';
  const conv = nextSlot === 'A' ? c.convA : c.convB;
  const gain = nextSlot === 'A' ? c.convGainA : c.convGainB;
  const prev = nextSlot === 'A' ? c.convGainB : c.convGainA;
  conv.buffer = generateRecitationImpulse(ctx, decay);
  const prevVal = prev.gain.value;
  gain.gain.cancelScheduledValues(now);
  prev.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(0, now);
  prev.gain.setValueAtTime(prevVal, now);
  gain.gain.linearRampToValueAtTime(1, now + 0.1);
  prev.gain.linearRampToValueAtTime(0, now + 0.1);
  c.activeSlot = nextSlot;
  c.lastDecay = decay;
}

function ensureAudioContext() {
  if (!state.audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('WebAudioUnsupported');
    state.audioCtx = new AC();
    state.chain = buildChain(state.audioCtx, state.params, true);
    applyChainParams(state.chain, state.params, { smooth: false, bypass: state.bypassMode });
    state.audioCtx.addEventListener('statechange', () => {
      if (state.audioCtx.state === 'interrupted') state.audioCtx.resume().catch(() => {});
    });
  }
  if (state.audioCtx.state === 'suspended') state.audioCtx.resume().catch(() => {});
  return state.audioCtx;
}

async function unlockAudioContextOnTap() {
  const ctx = ensureAudioContext();
  if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (_) {} }
  return ctx;
}

function applyParamsToLiveGraph(forceImpulse = false) {
  if (!state.audioCtx || !state.chain) return;
  applyChainParams(state.chain, state.params, { smooth: true, bypass: state.bypassMode });
  const c = state.chain;
  if (Math.abs(state.params.decay - c.lastDecay) > 0.04) {
    clearTimeout(state.impulseTimer);
    if (forceImpulse) crossfadeImpulse(c, state.params.decay);
    else state.impulseTimer = setTimeout(() => crossfadeImpulse(c, state.params.decay), 140);
  }
}

// ============================================================================
// 6. الأنماط والمؤشرات
// ============================================================================
function formatParamDisplay(key, val) {
  const num = Number(val);
  switch (key) {
    case 'denoise': case 'deess': case 'dynamics': case 'wetMix': case 'saturation':
    case 'masterGain': case 'exciter': case 'chorus': case 'width': case 'echo':
      return `${Math.round(num)}%`;
    case 'warmth': case 'clarity': case 'jawab': case 'mud':
      return `${num > 0 ? '+' : ''}${num.toFixed(1)} dB`;
    case 'predelay': return `${Math.round(num)} ms`;
    case 'decay': return `${num.toFixed(1)} s`;
    default: return String(num);
  }
}

function syncParamsToUIAndAudio(forceImpulse = true) {
  Object.keys(state.params).forEach((key) => {
    const slider = document.querySelector(`input[data-param="${key}"]`);
    const label = $(`val_${key}`);
    if (slider) slider.value = state.params[key];
    if (label) label.textContent = formatParamDisplay(key, state.params[key]);
  });
  const activeStyle = RECITATION_STYLES.find((s) => s.id === state.activeStyleId) || RECITATION_STYLES[0];
  dom.liveStyleTag.textContent = `النمط: ${activeStyle.name}`;
  dom.liveABTag.textContent = state.bypassMode ? 'قبل التحسين (الأصل)' : 'بعد التحسين';
  renderPresetsGrid();
  applyParamsToLiveGraph(forceImpulse);
  saveSettings();
}

function selectRecitationStyle(styleId) {
  const styleObj = RECITATION_STYLES.find((s) => s.id === styleId);
  if (!styleObj) return;
  ensureAudioContext();
  state.activeStyleId = styleObj.id;
  state.params = { ...styleObj.params };
  syncParamsToUIAndAudio(true);
  if (state.isPlaying) showToast(`تم التحويل فوراً إلى نمط: ${styleObj.name}`, 'info');
}

function isCustomModified() {
  const styleObj = RECITATION_STYLES.find((s) => s.id === state.activeStyleId);
  if (!styleObj) return true;
  return Object.keys(styleObj.params).some((k) => Number(styleObj.params[k]) !== Number(state.params[k]));
}

function renderPresetsGrid() {
  dom.presetsGrid.innerHTML = '';
  const filtered = state.activeCategory === 'all'
    ? RECITATION_STYLES
    : RECITATION_STYLES.filter((s) => s.category === state.activeCategory);
  const custom = isCustomModified();

  filtered.forEach((style) => {
    const isSelected = style.id === state.activeStyleId && !custom;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = isSelected ? 'preset-card active' : 'preset-card';
    card.innerHTML = `
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.35rem;">
          <span class="badge badge-offline" style="font-size:0.65rem;padding:0.15rem 0.5rem;">${style.categoryLabel}</span>
          <span class="badge badge-gold" style="font-size:0.65rem;padding:0.15rem 0.5rem;">${style.badge}</span>
        </div>
        <div style="font-size:0.88rem;font-weight:900;color:${isSelected ? 'var(--accent-gold-dark)' : 'var(--text-main)'};margin-bottom:0.25rem;">${style.name}</div>
        <p class="muted" style="margin:0;font-size:0.73rem;line-height:1.5;">${style.desc}</p>
      </div>
      <div style="font-size:0.74rem;font-weight:800;color:${isSelected ? 'var(--accent-emerald-bright)' : 'var(--accent-emerald)'};">
        ${isSelected ? '● النمط النشط الآن' : 'تطبيق النمط ←'}
      </div>`;
    card.addEventListener('click', () => selectRecitationStyle(style.id));
    dom.presetsGrid.appendChild(card);
  });
}

function bindCategoryTabs() {
  const tabs = dom.categoryTabs.querySelectorAll('.cat-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeCategory = tab.dataset.category || 'all';
      renderPresetsGrid();
    });
  });
}

function bindSliderEvents() {
  document.querySelectorAll('input[data-param]').forEach((sl) => {
    sl.addEventListener('input', () => {
      ensureAudioContext();
      const key = sl.dataset.param;
      state.params[key] = parseFloat(sl.value);
      const label = $(`val_${key}`);
      if (label) label.textContent = formatParamDisplay(key, state.params[key]);
      renderPresetsGrid();
      applyParamsToLiveGraph(false);
    });
    sl.addEventListener('change', saveSettings);
  });
}

// ============================================================================
// 7. التحسين التلقائي الذكي: تحليل التسجيل وضبط الضوضاء والوضوح
// ============================================================================
function analyzeBuffer(buf) {
  const sr = buf.sampleRate;
  const frame = Math.max(256, Math.floor(sr * 0.05));
  const ch0 = buf.getChannelData(0);
  const frames = [];
  for (let s = 0; s + frame <= ch0.length; s += frame) {
    let sq = 0, zc = 0, prev = ch0[s];
    for (let i = 0; i < frame; i++) {
      const v = ch0[s + i];
      sq += v * v;
      if ((v >= 0) !== (prev >= 0)) zc++;
      prev = v;
    }
    frames.push({ db: 10 * Math.log10(sq / frame + 1e-12), zcr: zc / frame });
  }
  if (frames.length < 4) return null;
  const sorted = frames.map((f) => f.db).sort((a, b) => a - b);
  const pct = (q) => sorted[Math.min(sorted.length - 1, Math.floor(q * (sorted.length - 1)))];
  const noise = pct(0.1), median = pct(0.5), loud = pct(0.95);
  const loudFrames = frames.filter((f) => f.db >= median);
  const zcr = loudFrames.reduce((a, f) => a + f.zcr, 0) / Math.max(1, loudFrames.length);
  return { noise, median, loud, range: loud - noise, dyn: loud - median, zcr };
}

function autoEnhance() {
  if (!state.sourceBuffer) return;
  const a = analyzeBuffer(state.sourceBuffer);
  if (!a) { showToast('التسجيل قصير جداً للتحليل التلقائي.', 'error'); return; }
  ensureAudioContext();
  const p = state.params;
  const notes = [];

  // ضوضاء الخلفية: -70dB نظيف … -35dB مزعج
  p.denoise = Math.round(clamp(20 + ((a.noise + 70) / 35) * 65, 20, 85));
  notes.push(a.noise > -45 ? 'ضوضاء خلفية واضحة' : 'تسجيل نظيف');

  // الديناميكية
  p.dynamics = Math.round(clamp(30 + (a.dyn - 6) * 2.2, 30, 65));

  // السطوع: معدل عبور الصفر يدل على الصفير/الحدة
  if (a.zcr > 0.13) { p.deess = 62; p.clarity = Math.min(p.clarity, 2.5); p.jawab = Math.min(p.jawab, 0.5); notes.push('حدة وصفير → تخفيفها'); }
  else if (a.zcr < 0.05) { p.clarity = Math.max(p.clarity, 5); p.deess = Math.min(p.deess, 30); p.exciter = Math.max(p.exciter, 22); notes.push('صوت مكتوم → زيادة الوضوح'); }
  else { p.deess = clamp(p.deess, 35, 50); }

  // تسجيل هادئ جداً → رفع المستوى
  if (a.loud < -28) p.masterGain = Math.max(p.masterGain, 120);

  syncParamsToUIAndAudio(false);
  showToast(`تم التحسين التلقائي (${notes.join('، ')}). عدّل المؤشرات كما تحب.`, 'success');
}

// ============================================================================
// 8. الميكروفون والتسجيل
// ============================================================================
function updateMicPermissionUI(permState, customMessage = '') {
  state.micPermissionState = permState;
  const detailEl = dom.micPermissionDetailText;
  const badge = dom.micPermissionBadge;
  badge.removeAttribute('style');

  const texts = {
    granted: ['صلاحية المايك: مفعّلة ✓', 'badge badge-offline', 'إذن الميكروفون مفعّل وجاهز للتسجيل المباشر بجودة تلاوة دون ضغط صوتي مزعج.'],
    denied: ['صلاحية المايك: محظورة', 'badge', 'تم رفض إذن الميكروفون. من إعدادات الهاتف ← التطبيقات ← نقاء التلاوة ← الأذونات فعّل «الميكروفون» (أو من إعدادات الموقع في المتصفح)، ثم اضغط «إعادة طلب إذن الميكروفون».'],
    unsupported: ['صلاحية المايك: عبر الطلب المباشر', 'badge badge-gold', 'سيعرض النظام نافذة الإذن مباشرة عند طلب الميكروفون. اضغط «بدء التسجيل» أو «إعادة طلب إذن الميكروفون».'],
    prompt: ['صلاحية المايك: بانتظار الإذن', 'badge badge-gold', 'عند الضغط على «بدء التسجيل» سيطلب النظام إذن الميكروفون، اسمح له للمتابعة.']
  };
  const t = texts[permState] || texts.prompt;
  badge.textContent = t[0];
  badge.className = t[1];
  if (permState === 'denied') {
    badge.style.background = 'rgba(225,29,72,0.14)';
    badge.style.color = '#e11d48';
    badge.style.borderColor = 'rgba(225,29,72,0.35)';
  }
  if (detailEl) detailEl.textContent = customMessage || t[2];
}

async function monitorMicrophonePermission() {
  if (!navigator.permissions || !navigator.permissions.query) { updateMicPermissionUI('unsupported'); return; }
  try {
    const status = await navigator.permissions.query({ name: 'microphone' });
    updateMicPermissionUI(status.state);
    status.onchange = () => updateMicPermissionUI(status.state);
  } catch (_) {
    updateMicPermissionUI('unsupported');
  }
}

async function requestRecitationMicrophoneStream() {
  if (!window.isSecureContext && !['localhost', '127.0.0.1'].includes(location.hostname) && location.protocol !== 'file:') {
    const err = new Error('InsecureContext'); err.name = 'SecurityError'; throw err;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    const err = new Error('MediaDevicesUnavailable'); err.name = 'NotSupportedError'; throw err;
  }
  const constraints = { audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } };
  try {
    return await navigator.mediaDevices.getUserMedia(constraints);
  } catch (err) {
    const name = err && err.name ? err.name : '';
    if (['OverconstrainedError', 'ConstraintNotSatisfiedError', 'NotSupportedError', 'TypeError'].includes(name)) {
      return await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    throw err;
  }
}

function describeMicError(err) {
  const name = err && err.name ? err.name : '';
  if (name === 'SecurityError') return 'يتطلب الميكروفون اتصالاً آمناً (HTTPS) أو تشغيل التطبيق نفسه.';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') return 'تم رفض إذن الميكروفون. فعّل «الميكروفون» من إعدادات التطبيق/المتصفح ثم اضغط «إعادة طلب إذن الميكروفون».';
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return 'لم يتم العثور على ميكروفون متصل بالجهاز.';
  if (name === 'NotReadableError' || name === 'TrackStartError') return 'الميكروفون مشغول بتطبيق أو مكالمة أخرى حالياً. أغلقها وأعد المحاولة.';
  if (name === 'NotSupportedError') return 'الجهاز أو المتصفح لا يدعم الوصول المباشر للميكروفون.';
  return 'تعذر تشغيل الميكروفون. تأكد من إعطاء الصلاحية وحاول مرة أخرى.';
}

async function checkOrRequestMicPermission() {
  await unlockAudioContextOnTap();
  try {
    const testStream = await requestRecitationMicrophoneStream();
    testStream.getTracks().forEach((t) => t.stop());
    updateMicPermissionUI('granted', 'تم التحقق بنجاح! صلاحية الميكروفون مفعّلة وجاهزة لتسجيل التلاوة.');
    showToast('صلاحية الميكروفون مفعّلة وجاهزة للتسجيل!', 'success');
  } catch (err) {
    const name = err && err.name ? err.name : '';
    const msg = describeMicError(err);
    updateMicPermissionUI(['NotAllowedError', 'PermissionDeniedError'].includes(name) ? 'denied'
      : (state.micPermissionState === 'granted' ? 'granted' : 'prompt'), msg);
    showToast(msg, 'error');
  }
}

function cleanupRecordingResources() {
  clearInterval(state.recTimerInterval);
  state.isRecording = false;
  state.isPausedRec = false;
  if (state.micStream) { state.micStream.getTracks().forEach((t) => t.stop()); state.micStream = null; }
  if (state.micSourceNode) { try { state.micSourceNode.disconnect(); } catch (_) {} state.micSourceNode = null; }
  state.micAnalyser = null;
  dom.startRecBtn.disabled = false;
  dom.pauseRecBtn.disabled = true;
  dom.pauseRecBtn.textContent = 'إيقاف مؤقت';
  dom.stopRecBtn.disabled = true;
  dom.micStatusDot.classList.remove('rec-pulse');
  dom.micLevelBar.style.width = '0%';
  dom.micLevelPercent.textContent = '0%';
}

async function startMicrophoneRecording() {
  if (typeof MediaRecorder === 'undefined') {
    showToast('هذا الجهاز لا يدعم التسجيل المباشر. ارفع ملفاً صوتياً بدلاً من ذلك.', 'error');
    return;
  }
  try {
    stopPlayback(true);
    const ctx = await unlockAudioContextOnTap();
    const stream = await requestRecitationMicrophoneStream();
    updateMicPermissionUI('granted');

    state.micStream = stream;
    state.micChunks = [];
    state.micSourceNode = ctx.createMediaStreamSource(stream);
    state.micAnalyser = ctx.createAnalyser();
    state.micAnalyser.fftSize = 256;
    state.micSourceNode.connect(state.micAnalyser);

    const mimeCandidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    state.mediaRecorder = recorder;

    recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) state.micChunks.push(ev.data); };
    recorder.onerror = () => { cleanupRecordingResources(); showToast('حدث خطأ أثناء التسجيل.', 'error'); };
    recorder.onstop = async () => {
      cleanupRecordingResources();
      dom.micStatusText.textContent = 'تم حفظ التسجيل — شغّل وبدّل بين الأنماط وأنت تسمع';
      if (state.micChunks.length > 0) {
        const blob = new Blob(state.micChunks, { type: recorder.mimeType || 'audio/webm' });
        const arrBuf = await blob.arrayBuffer();
        const stamp = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        await loadAudioArrayBuffer(arrBuf, `تسجيل_تلاوة_${stamp}`, 'مايك');
      }
    };

    recorder.start(250);
    state.isRecording = true;
    state.isPausedRec = false;
    state.recSeconds = 0;
    dom.recTimer.textContent = '00:00';
    dom.startRecBtn.disabled = true;
    dom.pauseRecBtn.disabled = false;
    dom.stopRecBtn.disabled = false;
    dom.micStatusDot.classList.add('rec-pulse');
    dom.micStatusText.textContent = 'جاري التسجيل الآن... اقرأ التلاوة بخشوع';
    state.recTimerInterval = setInterval(() => {
      if (!state.isPausedRec) { state.recSeconds += 1; dom.recTimer.textContent = formatTime(state.recSeconds); }
    }, 1000);
    showToast('بدأ التسجيل من المايك، اقرأ الآن...', 'info');
  } catch (err) {
    console.error('Mic error:', err);
    cleanupRecordingResources();
    const name = err && err.name ? err.name : '';
    const msg = describeMicError(err);
    if (['NotAllowedError', 'PermissionDeniedError'].includes(name)) updateMicPermissionUI('denied', msg);
    dom.micStatusText.textContent = msg;
    showToast(msg, 'error');
  }
}

function togglePauseRecording() {
  if (!state.mediaRecorder || !state.isRecording) return;
  if (!state.isPausedRec) {
    state.mediaRecorder.pause();
    state.isPausedRec = true;
    dom.pauseRecBtn.textContent = 'استئناف التسجيل';
    dom.micStatusText.textContent = 'التسجيل متوقف مؤقتاً';
    dom.micStatusDot.classList.remove('rec-pulse');
  } else {
    state.mediaRecorder.resume();
    state.isPausedRec = false;
    dom.pauseRecBtn.textContent = 'إيقاف مؤقت';
    dom.micStatusText.textContent = 'جاري التسجيل الآن... اقرأ التلاوة بخشوع';
    dom.micStatusDot.classList.add('rec-pulse');
  }
}

function stopMicrophoneRecording() {
  if (state.mediaRecorder && state.isRecording) state.mediaRecorder.stop();
}

// ============================================================================
// 9. تحميل الملفات والتشغيل
// ============================================================================
async function loadAudioArrayBuffer(arrayBuffer, title, sourceType) {
  try {
    const ctx = await unlockAudioContextOnTap();
    const decoded = await new Promise((resolve, reject) => {
      // الصيغة القديمة (callbacks) أوسع دعماً على Safari / WebView قديم
      const r = ctx.decodeAudioData(arrayBuffer, resolve, reject);
      if (r && typeof r.then === 'function') r.then(resolve, reject);
    });
    stopPlayback(true);
    state.sourceBuffer = decoded;
    state.duration = decoded.duration;
    state.playbackOffset = 0;
    state.fileBaseName = title.replace(/\.[^/.]+$/, '').replace(/[\\/:*?"<>|]+/g, '_') || 'تلاوة_محسنة';

    dom.totalTimeLabel.textContent = formatTime(state.duration);
    dom.currentTimeLabel.textContent = '00:00';
    dom.seekBar.value = 0;
    dom.playPauseBtn.disabled = false;
    dom.stopPlayBtn.disabled = false;
    dom.exportAudioBtn.disabled = false;
    dom.autoEnhanceBtn.disabled = false;
    dom.activeSourceBadge.textContent = `المصدر: ${sourceType} (${formatTime(state.duration)})`;
    dom.loadedFileName.textContent = `الملف الجاهز: ${title}`;
    showToast(`تم تحميل «${title}» بنجاح! اضغط تشغيل للاستماع وتجربة الأنماط.`, 'success');
  } catch (err) {
    console.error('Decode error:', err);
    showToast('تعذر قراءة الملف الصوتي. تأكد أن الملف صوتي صالح (MP3, WAV, M4A, OGG...).', 'error');
  }
}

function getCurrentPlaybackTime() {
  if (!state.sourceBuffer) return 0;
  if (!state.isPlaying || !state.audioCtx) return state.playbackOffset;
  const elapsed = state.audioCtx.currentTime - state.playbackStartTime;
  let pos = state.playbackOffset + elapsed;
  if (state.isLooping && state.duration > 0) pos = pos % state.duration;
  else if (pos >= state.duration) pos = state.duration;
  return Math.max(0, pos);
}

function detachSource() {
  if (state.sourceNode) {
    try { state.sourceNode.onended = null; state.sourceNode.stop(); state.sourceNode.disconnect(); } catch (_) {}
    state.sourceNode = null;
  }
}

function createAndStartBufferSource(offsetSec) {
  if (!state.sourceBuffer || !state.audioCtx) return;
  detachSource();
  const src = state.audioCtx.createBufferSource();
  src.buffer = state.sourceBuffer;
  src.loop = state.isLooping;
  src.connect(state.chain.input);

  const safeOffset = clamp(offsetSec, 0, Math.max(0, state.duration - 0.02));
  state.playbackOffset = safeOffset;
  state.playbackStartTime = state.audioCtx.currentTime;
  state.isPlaying = true;

  src.onended = () => {
    if (src !== state.sourceNode) return;
    if (!state.isLooping && state.isPlaying) stopPlayback(true);   // عند نهاية التلاوة نرجع للبداية
  };
  src.start(0, safeOffset);
  state.sourceNode = src;
  dom.playPauseIcon.textContent = '⏸';
  dom.playPauseText.textContent = 'إيقاف مؤقت';
}

async function togglePlayPause() {
  if (!state.sourceBuffer) return;
  await unlockAudioContextOnTap();
  applyParamsToLiveGraph(false);
  if (!state.isPlaying) {
    const startAt = state.playbackOffset >= state.duration - 0.05 ? 0 : state.playbackOffset;
    createAndStartBufferSource(startAt);
  } else {
    state.playbackOffset = getCurrentPlaybackTime();
    state.isPlaying = false;
    detachSource();
    dom.playPauseIcon.textContent = '▶';
    dom.playPauseText.textContent = 'متابعة التشغيل';
  }
}

function stopPlayback(resetPosition = true) {
  state.isPlaying = false;
  detachSource();
  if (resetPosition) {
    state.playbackOffset = 0;
    dom.seekBar.value = 0;
    dom.currentTimeLabel.textContent = '00:00';
  }
  dom.playPauseIcon.textContent = '▶';
  dom.playPauseText.textContent = 'تشغيل التلاوة';
}

// ============================================================================
// 10. التصدير: MP3 حقيقي (LAME) أو WAV — بنفس سلسلة المعالجة الحية
// ============================================================================
function encodeWavBlob(audioBuffer) {
  const numChannels = audioBuffer.numberOfChannels;
  const sampleRate = audioBuffer.sampleRate;
  const samples = audioBuffer.length;
  const blockAlign = numChannels * 2;
  const dataSize = samples * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); view.setUint32(4, 36 + dataSize, true); ws(8, 'WAVE'); ws(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true); view.setUint16(34, 16, true);
  ws(36, 'data'); view.setUint32(40, dataSize, true);
  const chans = [];
  for (let ch = 0; ch < numChannels; ch++) chans.push(audioBuffer.getChannelData(ch));
  let off = 44;
  for (let i = 0; i < samples; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const s = clamp(chans[ch][i], -1, 1);
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      off += 2;
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

function toInt16(f32) {
  const out = new Int16Array(f32.length);
  for (let i = 0; i < f32.length; i++) {
    const s = clamp(f32[i], -1, 1);
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

async function encodeMp3Blob(audioBuffer, kbps, onProgress) {
  if (typeof lamejs === 'undefined') throw new Error('lamejs-missing');
  const channels = Math.min(2, audioBuffer.numberOfChannels);
  const encoder = new lamejs.Mp3Encoder(channels, audioBuffer.sampleRate, kbps);
  const left = toInt16(audioBuffer.getChannelData(0));
  const right = channels === 2 ? toInt16(audioBuffer.getChannelData(1)) : null;
  const block = 1152 * 8;
  const parts = [];
  let lastYield = performance.now();
  for (let i = 0; i < left.length; i += block) {
    const l = left.subarray(i, i + block);
    const buf = channels === 2 ? encoder.encodeBuffer(l, right.subarray(i, i + block)) : encoder.encodeBuffer(l);
    if (buf.length > 0) parts.push(new Uint8Array(buf));
    if (performance.now() - lastYield > 40) {
      onProgress && onProgress(Math.round((i / left.length) * 100));
      await new Promise((r) => setTimeout(r, 0));
      lastYield = performance.now();
    }
  }
  const end = encoder.flush();
  if (end.length > 0) parts.push(new Uint8Array(end));
  return new Blob(parts, { type: 'audio/mpeg' });
}

function normalizeBuffer(buf, targetPeak = 0.89) {
  let peak = 0;
  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; }
  }
  if (peak < 1e-4) return;
  const gain = clamp(targetPeak / peak, 0.5, 8);
  if (Math.abs(gain - 1) < 0.02) return;
  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < d.length; i++) d[i] *= gain;
  }
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1]);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

// المتصفح: تنزيل مباشر — تطبيق أندرويد: حفظ مؤقت ثم نافذة المشاركة/الحفظ
async function saveOrShareBlob(blob, filename) {
  if (isNative()) {
    const { Filesystem, Share } = window.Capacitor.Plugins;
    if (!Filesystem || !Share) throw new Error('native-plugins-missing');
    const data = await blobToBase64(blob);
    const written = await Filesystem.writeFile({ path: filename, data, directory: 'CACHE' });
    await Share.share({ title: filename, text: 'تلاوة محسّنة من نقاء التلاوة', url: written.uri, dialogTitle: 'احفظ أو شارك التلاوة' });
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 8000);
}

function setExportProgress(pct, label) {
  dom.exportPercentLabel.textContent = `${Math.round(pct)}%`;
  dom.exportProgressBar.style.width = `${pct}%`;
  if (label) dom.exportStatusLabel.textContent = label;
}

async function exportEnhancedAudio() {
  if (!state.sourceBuffer || state.isExporting) return;
  const fmt = dom.exportFormatSelect.value || 'mp3-192';
  const isMp3 = fmt.startsWith('mp3');
  const kbps = isMp3 ? parseInt(fmt.split('-')[1], 10) || 192 : 0;

  state.isExporting = true;
  dom.exportAudioBtn.disabled = true;
  dom.exportProgressBox.classList.remove('hidden');
  setExportProgress(8, 'جاري تطبيق أنماط ومؤثرات التلاوة محلياً...');

  try {
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const srcRate = state.sourceBuffer.sampleRate;
    // MP3 يدعم 44.1/48 كيلوهرتز فقط عملياً؛ المتصفح يعيد التقطيع تلقائياً
    const outRate = isMp3 ? (Math.abs(srcRate - 48000) < Math.abs(srcRate - 44100) ? 48000 : 44100) : clamp(srcRate, 22050, 96000);
    const p = { ...state.params };
    const tail = Math.min(4, p.decay * 0.7 + (p.echo > 0 ? 1.6 : 0.2));
    const totalLength = Math.ceil((state.sourceBuffer.duration + tail) * outRate);
    const offline = new OfflineCtx(2, totalLength, outRate);

    const src = offline.createBufferSource();
    src.buffer = state.sourceBuffer;
    const chain = buildChain(offline, p, false);
    applyChainParams(chain, p, { smooth: false, bypass: false });
    src.connect(chain.input);
    src.start(0);

    setExportProgress(25);
    const rendered = await offline.startRendering();
    setExportProgress(55, isMp3 ? `جاري تشفير MP3 (${kbps}kbps) محلياً...` : 'جاري تجهيز ملف WAV...');

    if (dom.normalizeChk.checked) normalizeBuffer(rendered);

    let blob;
    if (isMp3) blob = await encodeMp3Blob(rendered, kbps, (pct) => setExportProgress(55 + pct * 0.43));
    else blob = encodeWavBlob(rendered);

    setExportProgress(100);
    const style = RECITATION_STYLES.find((s) => s.id === state.activeStyleId);
    const slug = style ? style.name.replace(/\s+/g, '_').replace(/[\\/:*?"<>|]+/g, '') : 'محسن';
    const ext = isMp3 ? 'mp3' : 'wav';
    await saveOrShareBlob(blob, `${state.fileBaseName}_${slug}.${ext}`);

    dom.exportStatusLabel.textContent = `تم تجهيز الملف (${ext.toUpperCase()}) بنجاح بدون إنترنت!`;
    showToast(`تم تجهيز التلاوة المحسّنة بصيغة ${ext.toUpperCase()}!`, 'success');
  } catch (err) {
    console.error('Export error:', err);
    if (err && (err.name === 'AbortError' || /cancel/i.test(String(err.message)))) showToast('تم إلغاء الحفظ.', 'info');
    else showToast('حدث خطأ أثناء التصدير. جرّب مرة أخرى أو اختر صيغة WAV.', 'error');
  } finally {
    state.isExporting = false;
    dom.exportAudioBtn.disabled = !state.sourceBuffer;
    setTimeout(() => { dom.exportProgressBox.classList.add('hidden'); dom.exportProgressBar.style.width = '0%'; }, 2500);
  }
}

// ============================================================================
// 11. المرئي (Visualizer) ومؤشر المايك
// ============================================================================
function resizeCanvas() {
  const canvas = dom.visualizerCanvas;
  const parent = canvas.parentElement;
  if (!parent) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = parent.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
  ctx.fill();
}

const vizCache = { arr: null, micArr: null };

function renderVisualizerLoop() {
  if (document.hidden) { state.animFrameId = null; return; }

  if (state.isRecording && !state.isPausedRec && state.micAnalyser) {
    const n = state.micAnalyser.frequencyBinCount;
    if (!vizCache.micArr || vizCache.micArr.length !== n) vizCache.micArr = new Uint8Array(n);
    state.micAnalyser.getByteTimeDomainData(vizCache.micArr);
    let peak = 0;
    for (let i = 0; i < n; i++) { const v = Math.abs((vizCache.micArr[i] - 128) / 128); if (v > peak) peak = v; }
    const pct = Math.min(100, Math.round(peak * 165));
    dom.micLevelBar.style.width = `${pct}%`;
    dom.micLevelPercent.textContent = `${pct}%`;
  }

  if (state.sourceBuffer && state.isPlaying) {
    const pos = getCurrentPlaybackTime();
    if (!state.isSeeking) {
      dom.currentTimeLabel.textContent = formatTime(pos);
      if (state.duration > 0) dom.seekBar.value = Math.round((pos / state.duration) * 1000);
    }
  }

  const canvas = dom.visualizerCanvas;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#040c09';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

  const analyser = (state.isRecording && !state.isPausedRec && state.micAnalyser)
    ? state.micAnalyser
    : (state.isPlaying && state.chain && state.chain.analyser ? state.chain.analyser : null);

  if (analyser) {
    const bufLen = analyser.frequencyBinCount;
    if (!vizCache.arr || vizCache.arr.length !== bufLen) vizCache.arr = new Uint8Array(bufLen);
    analyser.getByteFrequencyData(vizCache.arr);
    const barCount = Math.min(72, Math.max(24, Math.floor(w / 14)));
    const gap = w / barCount;
    const barWidth = Math.max(3, gap * 0.58);
    const dim = state.bypassMode && !state.isRecording;
    for (let i = 0; i < barCount; i++) {
      const idx = Math.floor((i / barCount) * (bufLen * 0.7));
      const norm = vizCache.arr[idx] / 255;
      const barH = Math.max(4, norm * (h * 0.72));
      const x = i * gap + (gap - barWidth) / 2;
      const y = (h - barH) / 2;
      const grad = ctx.createLinearGradient(0, y, 0, y + barH);
      if (dim) { grad.addColorStop(0, '#94a3b8'); grad.addColorStop(1, '#475569'); }
      else { grad.addColorStop(0, '#fbbf24'); grad.addColorStop(0.55, '#10b981'); grad.addColorStop(1, '#059669'); }
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, x, y, barWidth, barH, 4);
    }
  } else {
    const barCount = 48;
    const gap = w / barCount;
    const barWidth = Math.max(3, gap * 0.45);
    for (let i = 0; i < barCount; i++) {
      const wave = Math.sin(i * 0.32) * 0.5 + 0.5;
      const barH = 6 + wave * 14;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
      drawRoundedRect(ctx, i * gap + (gap - barWidth) / 2, (h - barH) / 2, barWidth, barH, 3);
    }
  }
  state.animFrameId = requestAnimationFrame(renderVisualizerLoop);
}

function startVizLoop() {
  if (!state.animFrameId) state.animFrameId = requestAnimationFrame(renderVisualizerLoop);
}

// ============================================================================
// 12. الأحداث والتهيئة
// ============================================================================
function openFilePicker() { unlockAudioContextOnTap(); dom.audioFileInput.click(); }

async function handleFile(file) {
  if (!file) return;
  try {
    const buf = await file.arrayBuffer();
    await loadAudioArrayBuffer(buf, file.name, 'ملف الهاتف');
  } catch (_) {
    showToast('تعذر فتح الملف. جرّب ملفاً آخر.', 'error');
  }
}

dom.toastCloseBtn.addEventListener('click', () => dom.toastBanner.classList.add('hidden'));
dom.openGuideBtn.addEventListener('click', () => dom.offlineGuideModal.classList.add('open'));
dom.closeGuideBtn.addEventListener('click', () => dom.offlineGuideModal.classList.remove('open'));
dom.offlineGuideModal.addEventListener('click', (e) => { if (e.target === dom.offlineGuideModal) dom.offlineGuideModal.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') dom.offlineGuideModal.classList.remove('open'); });

dom.themeToggleBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  updateThemeUI();
  saveSettings();
});

dom.chooseFileBtn.addEventListener('click', (e) => { e.stopPropagation(); openFilePicker(); });
dom.dropZone.addEventListener('click', openFilePicker);
dom.dropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFilePicker(); } });
dom.dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dom.dropZone.classList.add('drag-over'); });
dom.dropZone.addEventListener('dragleave', () => dom.dropZone.classList.remove('drag-over'));
dom.dropZone.addEventListener('drop', async (e) => {
  e.preventDefault();
  dom.dropZone.classList.remove('drag-over');
  await handleFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]);
});
dom.audioFileInput.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  await handleFile(file);
  e.target.value = '';
});

dom.startRecBtn.addEventListener('click', startMicrophoneRecording);
dom.pauseRecBtn.addEventListener('click', togglePauseRecording);
dom.stopRecBtn.addEventListener('click', stopMicrophoneRecording);
dom.checkMicPermBtn.addEventListener('click', checkOrRequestMicPermission);

dom.playPauseBtn.addEventListener('click', togglePlayPause);
dom.stopPlayBtn.addEventListener('click', () => stopPlayback(true));
dom.autoEnhanceBtn.addEventListener('click', autoEnhance);

// شريط التقديم: لا يتنافس مع حلقة التحديث أثناء السحب
['pointerdown', 'touchstart', 'mousedown'].forEach((ev) => dom.seekBar.addEventListener(ev, () => { state.isSeeking = true; }, { passive: true }));
['pointerup', 'touchend', 'mouseup', 'blur'].forEach((ev) => dom.seekBar.addEventListener(ev, () => { setTimeout(() => { state.isSeeking = false; }, 0); }, { passive: true }));
dom.seekBar.addEventListener('input', () => {
  if (!state.sourceBuffer || state.duration <= 0) return;
  state.isSeeking = true;
  dom.currentTimeLabel.textContent = formatTime((parseInt(dom.seekBar.value, 10) / 1000) * state.duration);
});
dom.seekBar.addEventListener('change', () => {
  if (!state.sourceBuffer || state.duration <= 0) return;
  const target = (parseInt(dom.seekBar.value, 10) / 1000) * state.duration;
  if (state.isPlaying) createAndStartBufferSource(target);
  else state.playbackOffset = target;
  state.isSeeking = false;
});

dom.loopBtn.addEventListener('click', () => {
  if (state.isPlaying) {                      // نثبّت الموضع الحالي قبل تغيير وضع التكرار
    state.playbackOffset = getCurrentPlaybackTime();
    state.playbackStartTime = state.audioCtx.currentTime;
  }
  state.isLooping = !state.isLooping;
  dom.loopStatusText.textContent = state.isLooping ? 'مفعل' : 'متوقف';
  if (state.sourceNode) state.sourceNode.loop = state.isLooping;
  saveSettings();
});

dom.modeProcessedBtn.addEventListener('click', () => {
  ensureAudioContext();
  state.bypassMode = false;
  setBtnMode(dom.modeProcessedBtn, 'btn-emerald');
  setBtnMode(dom.modeBypassBtn, 'btn-ghost');
  syncParamsToUIAndAudio(false);
});
dom.modeBypassBtn.addEventListener('click', () => {
  ensureAudioContext();
  state.bypassMode = true;
  setBtnMode(dom.modeBypassBtn, 'btn-gold');
  setBtnMode(dom.modeProcessedBtn, 'btn-ghost');
  syncParamsToUIAndAudio(false);
});

dom.exportAudioBtn.addEventListener('click', exportEnhancedAudio);

dom.resetAllBtn.addEventListener('click', () => {
  state.activeStyleId = RECITATION_STYLES[0].id;
  state.params = { ...RECITATION_STYLES[0].params };
  state.bypassMode = false;
  setBtnMode(dom.modeProcessedBtn, 'btn-emerald');
  setBtnMode(dom.modeBypassBtn, 'btn-ghost');
  syncParamsToUIAndAudio(true);
  showToast('تمت إعادة ضبط النمط والمؤشرات إلى «تلاوة استوديو نقية».', 'info');
});

window.addEventListener('resize', resizeCanvas);
window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 250));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    startVizLoop();
    if (state.audioCtx && state.audioCtx.state === 'suspended' && state.isPlaying) state.audioCtx.resume().catch(() => {});
  }
});

window.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  dom.loopStatusText.textContent = state.isLooping ? 'مفعل' : 'متوقف';
  updateThemeUI();
  monitorMicrophonePermission();
  bindCategoryTabs();
  syncParamsToUIAndAudio(false);
  bindSliderEvents();
  resizeCanvas();
  startVizLoop();

  // تسجيل الـ Service Worker للمتصفح فقط (التطبيق الأصلي لا يحتاجه)
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !isNative()) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
