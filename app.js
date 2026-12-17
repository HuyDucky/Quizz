/* =========================================================================
   1. DỮ LIỆU MẶC ĐỊNH & LƯU TRỮ LOCALSTORAGE
   ========================================================================= */
const STORE_KEY = 'quizmaster_lofi_pro_v1';

const DEFAULT_DATA = {
  profile: {
    name: 'Học Viên',
    coins: 120,
    xp: 0,
    level: 1,
    bossKills: 0,
    equippedSkin: 'lofi_boy',
    ownedSkins: ['lofi_boy'],
    equippedFrame: 'none',
    ownedFrames: ['none'],
    questDate: '',
    questProgress: 0,
    questClaimed: false
  },
  settings: {
    theme: 'light',
    sfx: true,
    shuffleOpts: false,
    pomoMins: 25
  },
  activeSubjectId: 'sub_triet',
  srs: {},
  dailyLogs: {},
  examHistory: [],
  subjects: [
    {
      id: 'sub_triet',
      name: 'Triết học Mác - Lênin',
      bossName: 'Boss Cú Triết Gia',
      bossType: 'owl',
      questions: [
        {
          id: 'th_1', kind: 'quiz', topic: 'Chủ nghĩa duy vật biện chứng',
          question: 'Theo Triết học Mác - Lênin, mối quan hệ giữa vật chất và ý thức được biểu hiện như thế nào trong hoạt động thực tiễn?',
          options: {
            A: 'Vật chất quyết định ý thức, ý thức có tính độc lập tương đối và tác động trở lại vật chất.',
            B: 'Ý thức hoàn toàn quyết định vật chất và tạo ra thế giới hiện thực.',
            C: 'Vật chất và ý thức hoàn toàn độc lập, không có mối liên hệ hay tác động qua lại nào.',
            D: 'Ý thức chỉ phản ánh thụ động, không có khả năng tác động ngược lại vật chất.'
          },
          answer: 'A',
          explanation: 'Vật chất quyết định nguồn gốc, nội dung, bản chất của ý thức; đồng thời ý thức tác động trở lại vật chất thông qua hoạt động thực tiễn của con người.',
          starred: false, note: ''
        },
        {
          id: 'th_2', kind: 'quiz', topic: 'Phép biện chứng duy vật',
          question: 'Quy luật nào được coi là "hạt nhân" của phép biện chứng duy vật?',
          options: {
            A: 'Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến thay đổi về chất',
            B: 'Quy luật thống nhất và đấu tranh của các mặt đối lập',
            C: 'Quy luật phủ định của phủ định',
            D: 'Quy luật quan hệ sản xuất phù hợp với trình độ lực lượng sản xuất'
          },
          answer: 'B',
          explanation: 'Quy luật mâu thuẫn (thống nhất và đấu tranh của các mặt đối lập) chỉ ra nguồn gốc, động lực bên trong của mọi sự vận động và phát triển.',
          starred: false, note: ''
        },
        {
          id: 'th_3', kind: 'quiz', topic: 'Lý luận nhận thức',
          question: 'Tiêu chuẩn khách quan duy nhất để kiểm tra chân lý theo Triết học Mác - Lênin là gì?',
          options: { A: 'Lý luận khoa học', B: 'Cảm giác của con người', C: 'Thực tiễn', D: 'Số đông công nhận' },
          answer: 'C',
          explanation: 'Thực tiễn là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn duy nhất để kiểm tra chân lý.',
          starred: false, note: ''
        },
        {
          id: 'th_4', kind: 'quiz', topic: 'Chủ nghĩa duy vật lịch sử',
          question: 'Yếu tố nào giữ vai trò quyết định nhất trong lực lượng sản xuất?',
          options: { A: 'Công cụ lao động', B: 'Người lao động', C: 'Đối tượng lao động', D: 'Khoa học công nghệ' },
          answer: 'B',
          explanation: 'Người lao động với tri thức, kinh nghiệm và kỹ năng là chủ thể sáng tạo và sử dụng công cụ lao động.',
          starred: false, note: ''
        },
        {
          id: 'th_5', kind: 'quiz', topic: 'Phạm trù cơ bản',
          question: 'Cái gì dùng để chỉ những mối liên hệ ổn định, tất nhiên, lặp đi lặp lại giữa các mặt của sự vật?',
          options: { A: 'Hiện tượng', B: 'Bản chất', C: 'Ngẫu nhiên', D: 'Hình thức' },
          answer: 'B',
          explanation: 'Bản chất là tổng hợp tất cả những mặt, những mối liên hệ tất nhiên, tương đối ổn định bên trong sự vật.',
          starred: false, note: ''
        },
        {
          id: 'th_t1', kind: 'theory', topic: 'Chủ nghĩa duy vật biện chứng',
          question: 'Trình bày định nghĩa vật chất của V.I. Lênin và ý nghĩa phương pháp luận?',
          theoryAnswer: 'Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác.\nÝ nghĩa: Giải quyết triệt để vấn đề cơ bản của triết học trên lập trường duy vật biện chứng, khắc phục hạn chế của chủ nghĩa duy vật siêu hình.',
          explanation: 'Thuộc tính cơ bản nhất để phân biệt vật chất với ý thức là "thực tại khách quan".',
          starred: true, note: ''
        }
      ]
    },
    {
      id: 'sub_mmt',
      name: 'Mạng máy tính',
      bossName: 'Boss Rồng Gói Tin',
      bossType: 'dragon',
      questions: [
        {
          id: 'mmt_1', kind: 'quiz', topic: 'Giao thức & Cổng',
          question: 'Trong mô hình TCP/IP, giao thức nào hoạt động không kết nối (connectionless) ở tầng Transport?',
          options: { A: 'TCP', B: 'UDP', C: 'ICMP', D: 'HTTP' },
          answer: 'B',
          explanation: 'UDP truyền datagram nhanh, không thiết lập kết nối 3 bước và không đảm bảo thứ tự gói tin như TCP.',
          starred: false, note: ''
        },
        {
          id: 'mmt_2', kind: 'quiz', topic: 'Địa chỉ IP & Subnet',
          question: 'Địa chỉ IPv4 192.168.10.127/25 thuộc loại địa chỉ nào?',
          options: { A: 'Network Address', B: 'Host Address', C: 'Broadcast Address', D: 'Multicast Address' },
          answer: 'C',
          explanation: 'Prefix /25 chia dải thành 2 mạng con: 0–127 và 128–255. Địa chỉ cuối cùng .127 là Broadcast Address.',
          starred: false, note: ''
        },
        {
          id: 'mmt_3', kind: 'quiz', topic: 'Mô hình OSI',
          question: 'Thiết bị Switch hoạt động chủ yếu ở tầng nào trong mô hình OSI?',
          options: { A: 'Tầng Vật lý (Layer 1)', B: 'Tầng Liên kết dữ liệu (Layer 2)', C: 'Tầng Mạng (Layer 3)', D: 'Tầng Giao vận (Layer 4)' },
          answer: 'B',
          explanation: 'Switch chuyển tiếp Frame dựa trên bảng địa chỉ MAC ở tầng Data Link (Layer 2).',
          starred: false, note: ''
        },
        {
          id: 'mmt_4', kind: 'quiz', topic: 'Giao thức & Cổng',
          question: 'Cổng (Port) mặc định của giao thức HTTPS là bao nhiêu?',
          options: { A: '80', B: '21', C: '443', D: '53' },
          answer: 'C',
          explanation: 'HTTP dùng cổng 80, còn HTTPS (bảo mật TLS/SSL) dùng cổng mặc định 443.',
          starred: false, note: ''
        },
        {
          id: 'mmt_t1', kind: 'theory', topic: 'Giao thức & Cổng',
          question: 'Trình bày quy trình bắt tay 3 bước (Three-Way Handshake) của giao thức TCP?',
          theoryAnswer: '1. SYN: Client gửi gói SYN (seq = x) tới Server.\n2. SYN-ACK: Server phản hồi SYN + ACK (ack = x + 1, seq = y).\n3. ACK: Client gửi gói ACK (ack = y + 1) hoàn tất thiết lập kết nối.',
          explanation: 'Giúp đồng bộ số thứ tự gói tin ở cả hai phía trước khi truyền dữ liệu.',
          starred: false, note: ''
        }
      ]
    }
  ]
};

let app = null;

function loadApp() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      app = Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_DATA)), parsed || {});
      app.profile = Object.assign({}, DEFAULT_DATA.profile, parsed.profile || {});
      app.settings = Object.assign({}, DEFAULT_DATA.settings, parsed.settings || {});
      if (!Array.isArray(app.profile.ownedSkins)) app.profile.ownedSkins = ['lofi_boy'];
      if (!Array.isArray(app.profile.ownedFrames)) app.profile.ownedFrames = ['none'];
      if (!app.srs || typeof app.srs !== 'object') app.srs = {};
      if (!app.dailyLogs || typeof app.dailyLogs !== 'object') app.dailyLogs = {};
      if (!Array.isArray(app.examHistory)) app.examHistory = [];
      if (!Array.isArray(app.subjects) || !app.subjects.length) {
        app.subjects = JSON.parse(JSON.stringify(DEFAULT_DATA.subjects));
      } else {
        app.subjects.forEach(s => { if (!Array.isArray(s.questions)) s.questions = []; });
      }
    } else {
      app = JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  } catch (e) {
    console.warn('Khôi phục dữ liệu mặc định do lỗi localStorage:', e);
    app = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
  checkDailyQuestReset();
  saveApp();
}

function saveApp() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(app)); } catch (e) { showToast('⚠️ Bộ nhớ đầy, hãy xuất JSON sao lưu!'); }
}

function todayKey(offset = 0) {
  const d = new Date(Date.now() - offset * 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function escapeHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function getSub() {
  let s = app.subjects.find(x => x.id === app.activeSubjectId);
  if (!s) { s = app.subjects[0]; app.activeSubjectId = s.id; }
  return s;
}

/* =========================================================================
   2. THUẬT TOÁN SM-2 CHUẨN (ĐÃ SỬA LỖI GHI ĐÈ 365 NGÀY) & KINH TẾ XU/XP
   ========================================================================= */
function getSrs(qId) {
  if (!app.srs[qId]) {
    app.srs[qId] = { reps: 0, interval: 0, ef: 2.5, dueAt: 0, level: 0, right: 0, wrong: 0 };
  }
  return app.srs[qId];
}

function isDue(qId) { return (getSrs(qId).dueAt || 0) <= Date.now(); }

function applySM2(qId, isCorrect, confidence = 'certain') {
  const p = getSrs(qId);
  const now = Date.now();
  let q = isCorrect ? (confidence === 'guess' ? 3 : confidence === 'unsure' ? 4 : 5) : 1;

  if (!isCorrect || confidence === 'guess') {
    if (!isCorrect) p.wrong++;
    else p.right++;
    p.reps = 0;
    p.interval = 0;
    p.level = 1;
    p.ef = Math.max(1.3, p.ef - (isCorrect ? 0.1 : 0.2));
    p.dueAt = now + 10 * 60 * 1000; // 10 phút sau ôn lại
    return 'Ôn lại sau 10 phút';
  }

  p.right++;
  if (p.reps === 0) p.interval = 1;
  else if (p.reps === 1) p.interval = 3;
  else p.interval = Math.round(p.interval * p.ef);

  p.reps++;
  p.ef = Math.max(1.3, p.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  p.level = p.interval >= 3 ? 3 : 2;
  p.dueAt = now + p.interval * 86400000;
  return `Nhắc lại sau ${p.interval} ngày`;
}

function logAnswer(isCorrect, coinGain = 0, xpGain = 0) {
  const k = todayKey(0);
  if (!app.dailyLogs[k]) app.dailyLogs[k] = { answered: 0, correct: 0 };
  app.dailyLogs[k].answered++;
  if (isCorrect) app.dailyLogs[k].correct++;

  if (isCorrect) {
    app.profile.coins += coinGain;
    app.profile.xp += xpGain;
    const needXp = app.profile.level * 100;
    if (app.profile.xp >= needXp) {
      app.profile.xp -= needXp;
      app.profile.level++;
      showToast(`🎉 Lên cấp LV ${app.profile.level}! Thưởng +30 Xu!`);
      app.profile.coins += 30;
    }
    checkDailyQuestReset();
    if (!app.profile.questClaimed) {
      app.profile.questProgress++;
      if (app.profile.questProgress >= 10) {
        app.profile.questClaimed = true;
        app.profile.coins += 50;
        showToast('🏆 Hoàn thành nhiệm vụ hôm nay! Nhận +50 Xu!');
      }
    }
  }
  saveApp();
  refreshTopAndSidebar();
}

function checkDailyQuestReset() {
  const t = todayKey(0);
  if (app.profile.questDate !== t) {
    app.profile.questDate = t;
    app.profile.questProgress = 0;
    app.profile.questClaimed = false;
  }
}

function calcStreak() {
  let streak = 0, off = 0;
  if (!(app.dailyLogs[todayKey(0)]?.answered > 0)) off = 1;
  while (off < 365) {
    if (app.dailyLogs[todayKey(off)]?.answered > 0) { streak++; off++; }
    else break;
  }
  return streak;
}

/* =========================================================================
   3. PIXELFX PROCEDURAL PIXEL-ART ENGINE (FRAME-DRIVEN STATE MACHINE)
   - Không dùng setTimeout lồng nhau: toàn bộ Wind-up -> Strike -> Impact -> Recover
     chạy đồng bộ trong update(dt), không bao giờ kẹt tư thế khi bấm nhanh.
   - Tự động hủy requestAnimationFrame (rafId) khi tạm dừng (Pause/Resume).
   ========================================================================= */
const SHOP_SKINS = [
  {
    id: 'lofi_boy', name: 'Học Viên Lofi', price: 0,
    desc: 'Kiếm Năng Lượng • Super Art: THUNDER BREAKER',
    skillName: 'Dash Slash', ultiName: 'THUNDER BREAKER',
    ultiDesc: 'Thiên Lôi Giáng — Phá khiên & Gây sát thương chí mạng!',
    palette: { body: '#60a5fa', dark: '#1d4ed8', hair: '#5c3a21', headGear: 'headphones', gearColor: '#38bdf8', weapon: 'sword', fx: ['#0284c7', '#38bdf8', '#bae6fd', '#ffffff'] }
  },
  {
    id: 'sakura_mage', name: 'Pháp Sư Astra', price: 100,
    desc: 'Cầu Hoa Đào • Super Art: PETAL TEMPEST',
    skillName: 'Sakura Orb', ultiName: 'PETAL TEMPEST',
    ultiDesc: 'Bão Tuyết Anh Đào — Nổ tung toàn sàn đấu!',
    palette: { body: '#f472b6', dark: '#be185d', hair: '#fbcfe8', headGear: 'witch_hat', gearColor: '#db2777', weapon: 'staff', fx: ['#be185d', '#f472b6', '#fbcfe8', '#ffffff'] }
  },
  {
    id: 'cyber_knight', name: 'Kiếm Sĩ Gale', price: 220,
    desc: 'Song Kiếm Phong Bạo • Super Art: TEMPEST DRAW',
    skillName: 'Tempest Slash', ultiName: 'TEMPEST DRAW',
    ultiDesc: 'Nhất Đao Đoạn Phong — Chém xuyên phòng thủ!',
    palette: { body: '#334155', dark: '#0f172a', hair: '#06b6d4', headGear: 'visor', gearColor: '#22d3ee', weapon: 'blade', fx: ['#0891b2', '#22d3ee', '#a5f3fc', '#ffffff'] }
  },
  {
    id: 'frost_blade', name: 'Băng Kiếm Frost', price: 160,
    desc: 'Thương Băng Giá • Super Art: ABSOLUTE ZERO',
    skillName: 'Ice Lance', ultiName: 'ABSOLUTE ZERO',
    ultiDesc: 'Băng Phong Vạn Dặm — Đóng băng & Nghiền nát!',
    palette: { body: '#38bdf8', dark: '#0369a1', hair: '#e0f2fe', headGear: 'hood', gearColor: '#7dd3fc', weapon: 'sword', fx: ['#0369a1', '#38bdf8', '#e0f2fe', '#ffffff'] }
  },
  {
    id: 'star_scholar', name: 'Học Giả Tinh Tú', price: 350,
    desc: 'Cầu Lửa Sao Băng • Super Art: SOLAR SMITE',
    skillName: 'Star Fireball', ultiName: 'SOLAR SMITE',
    ultiDesc: 'Thánh Quang Trừng Phạt — Cột sáng hủy diệt từ bầu trời!',
    palette: { body: '#7c3aed', dark: '#4c1d95', hair: '#fde047', headGear: 'crown', gearColor: '#f59e0b', weapon: 'scepter', fx: ['#d97706', '#fbbf24', '#fef08a', '#ffffff'] }
  }
];

const SHOP_FRAMES = [
  { id: 'none', name: 'Mặc định', price: 0, aura: null },
  { id: 'sakura', name: 'Hào Quang Anh Đào', price: 80, aura: '#f472b6' },
  { id: 'gold', name: 'Hào Quang Hoàng Kim', price: 150, aura: '#fbbf24' },
  { id: 'cyber', name: 'Hào Quang Neon Cyber', price: 200, aura: '#22d3ee' }
];

class PixelFxArena {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.W = 320;
    this.H = 180;
    this.groundY = 148;
    this.time = 0;
    this.freezeTimer = 0;
    this.shakeTimer = 0;
    this.shakeAmp = 0;
    this.particles = [];
    this.vfxList = [];
    this.floatTexts = [];
    this.left = this.makeActor('lofi_boy', 84, 1, false);
    this.right = this.makeActor('sakura_mage', 236, -1, true);
    this.running = false;
    this.rafId = null;
    this.lastTs = 0;
    this.initAmbientParticles();
  }

  initAmbientParticles() {
    this.particles = [];
    for (let i = 0; i < 14; i++) {
      this.particles.push({
        x: Math.random() * this.W, y: Math.random() * (this.groundY - 10),
        vx: (Math.random() - 0.5) * 12, vy: -4 - Math.random() * 8,
        size: Math.random() > 0.6 ? 2 : 1,
        color: i % 2 === 0 ? '#93c5fd' : '#f9a8d4',
        alpha: 0.3 + Math.random() * 0.5, ambient: true
      });
    }
  }

  makeActor(skinOrBossId, homeX, dir, isBoss = false) {
    return {
      id: skinOrBossId, isBoss, homeX, x: homeX, y: this.groundY, dir,
      pose: 'GUARD', poseTimer: 0, recoilX: 0, flashTimer: 0,
      shield: false, auraColor: null, afterImages: [],
      action: null
    };
  }

  configure(leftSkin, rightId, rightIsBoss = false, leftAura = null) {
    this.resetAnimations();
    this.left = this.makeActor(leftSkin, 84, 1, false);
    this.left.auraColor = leftAura;
    this.right = this.makeActor(rightId, 236, -1, rightIsBoss);
    this.render();
  }

  resetAnimations() {
    this.freezeTimer = 0;
    this.shakeTimer = 0;
    this.vfxList = [];
    this.floatTexts = [];
    this.initAmbientParticles();
    [this.left, this.right].forEach(a => {
      if (!a) return;
      a.x = a.homeX;
      a.recoilX = 0;
      a.pose = 'GUARD';
      a.poseTimer = 0;
      a.flashTimer = 0;
      a.afterImages = [];
      a.action = null;
    });
  }

  start() {
    if (this.running || !this.ctx) return;
    this.running = true;
    this.lastTs = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
      this.lastTs = now;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  triggerAttack(side, opts = {}) {
    const att = side === 'left' ? this.left : this.right;
    const def = side === 'left' ? this.right : this.left;
    const isUlti = !!opts.isUlti;
    const blocked = !!opts.blocked;
    const dmg = opts.dmg || 100;

    if (att.action) {
      att.x = att.homeX;
      att.action = null;
    }

    const skinObj = SHOP_SKINS.find(s => s.id === att.id) || SHOP_SKINS[0];
    const pal = skinObj.palette.fx;
    const melee = !att.isBoss && (att.id === 'lofi_boy' || att.id === 'cyber_knight' || att.id === 'frost_blade');

    att.pose = 'WIND_UP';
    att.poseTimer = 0.20;
    att.action = {
      phase: 'WIND_UP',
      timer: 0.18,
      hitDelay: melee ? 0.05 : 0.16,
      def, isUlti, blocked, dmg, pal, melee
    };

    const count = isUlti ? 18 : 9;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count;
      this.particles.push({
        x: att.x + Math.cos(ang) * 24, y: att.y - 20 + Math.sin(ang) * 24,
        vx: -Math.cos(ang) * 65, vy: -Math.sin(ang) * 65,
        size: isUlti ? 3 : 2, color: pal[i % pal.length], life: 0.22
      });
    }
  }

  stepActorAction(att, dt) {
    const act = att.action;
    if (!act) return;
    act.timer -= dt;
    if (act.timer > 0) return;

    if (act.phase === 'WIND_UP') {
      att.pose = act.isUlti ? 'ULTI' : 'STRIKE';
      att.poseTimer = act.isUlti ? 0.50 : 0.34;
      if (act.melee) {
        for (let k = 1; k <= 4; k++) {
          att.afterImages.push({ x: att.x + (act.def.x - att.x) * (k / 5), alpha: 0.55 - k * 0.1 });
        }
        att.x = act.def.x - att.dir * 34;
      }
      this.spawnSkillVfx(att, act.def, act.isUlti, act.pal);
      act.phase = 'IMPACT';
      act.timer = act.hitDelay;
    } else if (act.phase === 'IMPACT') {
      const def = act.def;
      this.freezeTimer = act.isUlti ? 0.14 : 0.08;
      this.shakeTimer = act.isUlti ? 0.32 : 0.16;
      this.shakeAmp = act.isUlti ? 5 : 2.5;

      if (act.blocked) {
        def.flashTimer = 0.24;
        this.vfxList.push({ type: 'shield_hit', x: def.x, y: def.y - 22, t: 0, dur: 0.34, colors: ['#0284c7', '#38bdf8', '#ffffff'] });
        this.floatTexts.push({ x: def.x, y: def.y - 46, text: 'BLOCKED!', color: '#38bdf8', t: 0 });
      } else {
        def.recoilX = att.dir * (act.isUlti ? 18 : 10);
        def.flashTimer = 0.22;
        this.floatTexts.push({
          x: def.x, y: def.y - 46,
          text: act.isUlti ? `CRIT -${act.dmg}!` : `-${act.dmg}`,
          color: act.isUlti ? '#fbbf24' : '#fb7185', t: 0
        });

        const sparks = act.isUlti ? 22 : 10;
        for (let s = 0; s < sparks; s++) {
          this.particles.push({
            x: def.x, y: def.y - 20,
            vx: (Math.random() - 0.5) * 155, vy: -40 - Math.random() * 105,
            size: Math.random() > 0.5 ? 3 : 2, color: act.pal[s % act.pal.length], life: 0.42, gravity: 260
          });
        }
        const coins = act.isUlti ? 4 : 2;
        for (let c = 0; c < coins; c++) {
          this.particles.push({
            x: def.x + (Math.random() - 0.5) * 16, y: def.y - 26,
            vx: (Math.random() - 0.5) * 55, vy: -85 - Math.random() * 40,
            size: 4, color: '#fbbf24', life: 0.72, gravity: 240, isCoin: true
          });
        }
      }
      att.action = null;
    }
  }

  spawnSkillVfx(att, def, isUlti, pal) {
    if (att.isBoss) {
      this.vfxList.push({ type: 'projectile', x: att.x + att.dir * 16, y: att.y - 22, tx: def.x, ty: def.y - 20, t: 0, dur: 0.22, colors: ['#7e22ce', '#c084fc', '#f43f5e', '#ffffff'] });
      return;
    }
    if (isUlti) {
      if (att.id === 'lofi_boy') {
        this.vfxList.push({ type: 'lightning', x: def.x, y: def.y, t: 0, dur: 0.45, colors: pal });
      } else if (att.id === 'sakura_mage') {
        this.vfxList.push({ type: 'nova', x: def.x, y: def.y - 16, t: 0, dur: 0.50, colors: pal });
      } else if (att.id === 'cyber_knight') {
        this.vfxList.push({ type: 'beam', x: att.x + att.dir * 18, y: att.y - 22, tx: def.x, t: 0, dur: 0.42, colors: pal });
      } else if (att.id === 'frost_blade') {
        this.vfxList.push({ type: 'nova', x: def.x, y: def.y - 16, t: 0, dur: 0.52, colors: pal });
        this.vfxList.push({ type: 'lightning', x: def.x, y: def.y, t: 0, dur: 0.36, colors: pal });
      } else {
        this.vfxList.push({ type: 'holy_smite', x: def.x, y: def.y, t: 0, dur: 0.52, colors: pal });
      }
    } else {
      if (att.id === 'lofi_boy' || att.id === 'cyber_knight' || att.id === 'frost_blade') {
        this.vfxList.push({ type: 'slash', x: def.x - att.dir * 10, y: def.y - 20, dir: att.dir, double: att.id === 'cyber_knight', t: 0, dur: 0.28, colors: pal });
      } else {
        this.vfxList.push({ type: 'projectile', x: att.x + att.dir * 14, y: att.y - 22, tx: def.x, ty: def.y - 20, t: 0, dur: 0.20, colors: pal });
      }
    }
  }

  update(dt) {
    this.time += dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;

    this.particles.forEach(p => {
      if (p.ambient) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y < 4) { p.y = this.groundY - 6; p.x = Math.random() * this.W; }
        if (p.x < 0) p.x = this.W; if (p.x > this.W) p.x = 0;
      }
    });

    if (this.freezeTimer > 0) {
      this.freezeTimer -= dt;
      return;
    }

    [this.left, this.right].forEach(a => {
      this.stepActorAction(a, dt);
      if (a.poseTimer > 0) {
        a.poseTimer -= dt;
        if (a.poseTimer <= 0 && !a.action) a.pose = 'GUARD';
      }
      if (a.flashTimer > 0) a.flashTimer -= dt;
      a.x += (a.homeX - a.x) * Math.min(1, dt * 10);
      a.recoilX *= Math.pow(0.05, dt);
      a.afterImages.forEach(ai => ai.alpha -= dt * 1.8);
      a.afterImages = a.afterImages.filter(ai => ai.alpha > 0);
    });

    this.particles.forEach(p => {
      if (!p.ambient) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.gravity) p.vy += p.gravity * dt;
        if (p.isCoin && p.y > this.groundY - 4) { p.y = this.groundY - 4; p.vy = -Math.abs(p.vy) * 0.5; }
        p.life -= dt;
      }
    });
    this.particles = this.particles.filter(p => p.ambient || p.life > 0);

    this.vfxList.forEach(v => v.t += dt);
    this.vfxList = this.vfxList.filter(v => v.t < v.dur);

    this.floatTexts.forEach(ft => { ft.y -= 28 * dt; ft.t += dt; });
    this.floatTexts = this.floatTexts.filter(ft => ft.t < 0.95);
  }

  px(x, y, w, h, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  render() {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.clearRect(0, 0, this.W, this.H);

    if (this.shakeTimer > 0) {
      const sx = (Math.random() - 0.5) * 2 * this.shakeAmp;
      const sy = (Math.random() - 0.5) * 2 * this.shakeAmp;
      ctx.translate(Math.round(sx), Math.round(sy));
    }

    this.px(28, 18, 2, 2, 'rgba(255,255,255,0.6)');
    this.px(110, 14, 2, 2, 'rgba(253,224,71,0.7)');
    this.px(240, 22, 2, 2, 'rgba(255,255,255,0.6)');
    this.px(320, 15, 2, 2, 'rgba(165,243,252,0.7)');
    this.px(176, 16, 12, 12, '#fef08a');
    this.px(180, 14, 10, 10, '#17193b');

    this.px(0, this.groundY, this.W, this.H - this.groundY, '#1e1b4b');
    this.px(0, this.groundY, this.W, 2, '#6366f1');
    for (let gx = 8; gx < this.W; gx += 24) {
      this.px(gx, this.groundY + 6, 12, 2, 'rgba(129, 140, 248, 0.25)');
    }

    [this.left, this.right].forEach(a => {
      a.afterImages.forEach(ai => {
        ctx.globalAlpha = Math.max(0, ai.alpha * 0.5);
        this.drawActor(a, ai.x, a.y, true);
      });
    });
    ctx.globalAlpha = 1;

    this.drawActor(this.left, this.left.x + this.left.recoilX, this.left.y, false);
    this.drawActor(this.right, this.right.x + this.right.recoilX, this.right.y, false);

    this.vfxList.forEach(v => this.drawVfx(v));

    this.particles.forEach(p => {
      ctx.globalAlpha = p.ambient ? p.alpha : Math.min(1, p.life * 2.5);
      if (p.isCoin) {
        this.px(p.x - 2, p.y - 3, 5, 6, '#f59e0b');
        this.px(p.x - 1, p.y - 2, 3, 4, '#fef08a');
      } else {
        this.px(p.x, p.y, p.size, p.size, p.color);
      }
    });
    ctx.globalAlpha = 1;

    ctx.font = 'bold 11px "Be Vietnam Pro", monospace';
    ctx.textAlign = 'center';
    this.floatTexts.forEach(ft => {
      ctx.fillStyle = '#090d16';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    });

    ctx.restore();
  }

  drawActor(a, cx, cy, isGhost) {
    const step12 = Math.floor(this.time * 12);
    const bob = a.pose === 'GUARD' ? (step12 % 4 < 2 ? 0 : -1) : (a.pose === 'WIND_UP' ? 2 : -2);
    const x = Math.round(cx);
    const y = Math.round(cy + bob);

    this.px(x - 12, this.groundY - 2, 24, 4, 'rgba(0,0,0,0.45)');

    if (a.auraColor && !isGhost) {
      const r = 20 + (step12 % 3);
      this.ctx.strokeStyle = a.auraColor;
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(x - r, y - 42, r * 2, 42);
    }

    if (a.isBoss) this.drawBossSprite(a, x, y);
    else this.drawHeroSprite(a, x, y);

    if (a.shield && !isGhost) {
      this.ctx.strokeStyle = step12 % 2 === 0 ? '#38bdf8' : '#bae6fd';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(x, y - 20, 24, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }

  drawHeroSprite(a, x, y) {
    const skin = SHOP_SKINS.find(s => s.id === a.id) || SHOP_SKINS[0];
    const p = skin.palette;
    const flash = a.flashTimer > 0 && Math.floor(this.time * 30) % 2 === 0;
    const d = a.dir;
    const lean = a.pose === 'WIND_UP' ? -3 * d : (a.pose === 'STRIKE' || a.pose === 'ULTI' ? 4 * d : 0);

    this.px(x - 7, y - 10, 5, 10, flash ? '#fff' : '#1e293b');
    this.px(x + 2, y - 10, 5, 10, flash ? '#fff' : '#1e293b');
    this.px(x - 9 + lean, y - 24, 18, 15, flash ? '#fff' : p.body);
    this.px(x - 9 + lean, y - 13, 18, 4, flash ? '#fff' : p.dark);
    this.px(x - 8 + lean, y - 38, 16, 14, flash ? '#fff' : '#fed7aa');
    this.px(x - 9 + lean, y - 40, 18, 5, flash ? '#fff' : p.hair);
    this.px(x - 9 * d + lean - (d === 1 ? 0 : 4), y - 37, 4, 10, flash ? '#fff' : p.hair);

    const eyeX = x + (d === 1 ? 3 : -6) + lean;
    this.px(eyeX, y - 32, 3, 3, '#0f172a');

    if (p.headGear === 'headphones') {
      this.px(x - 10 + lean, y - 35, 3, 7, p.gearColor);
      this.px(x + 7 + lean, y - 35, 3, 7, p.gearColor);
      this.px(x - 9 + lean, y - 41, 18, 2, p.gearColor);
    } else if (p.headGear === 'witch_hat') {
      this.px(x - 12 + lean, y - 40, 24, 3, p.gearColor);
      this.px(x - 7 + lean, y - 46, 14, 6, p.gearColor);
      this.px(x - 3 + lean, y - 51, 6, 5, p.gearColor);
    } else if (p.headGear === 'visor') {
      this.px(x + (d === 1 ? 1 : -8) + lean, y - 33, 7, 3, p.gearColor);
    } else if (p.headGear === 'hood') {
      this.px(x - 10 + lean, y - 41, 20, 4, p.dark);
      this.px(x - 10 + lean, y - 37, 3, 12, p.dark);
      this.px(x + 7 + lean, y - 37, 3, 12, p.dark);
    } else if (p.headGear === 'crown') {
      this.px(x - 7 + lean, y - 43, 14, 3, p.gearColor);
      this.px(x - 7 + lean, y - 46, 2, 3, '#fef08a');
      this.px(x - 1 + lean, y - 46, 2, 3, '#fef08a');
      this.px(x + 5 + lean, y - 46, 2, 3, '#fef08a');
    }

    const handX = x + d * 10 + lean;
    const handY = y - 18;
    if (a.pose === 'WIND_UP') {
      this.px(x - d * 12, y - 34, 4, 18, p.fx[1]);
      this.px(x - d * 12, y - 36, 4, 4, '#ffffff');
    } else if (a.pose === 'STRIKE' || a.pose === 'ULTI') {
      this.px(handX, handY - 3, d * 22, 4, p.fx[1]);
      this.px(handX + d * 16, handY - 2, d * 8, 2, '#ffffff');
    } else {
      this.px(handX, handY - 12, 3, 16, p.fx[1]);
      this.px(handX - 1, handY - 14, 5, 3, '#ffffff');
    }
  }

  drawBossSprite(a, x, y) {
    const flash = a.flashTimer > 0 && Math.floor(this.time * 30) % 2 === 0;
    const isDragon = a.id === 'dragon';
    const mainCol = flash ? '#fff' : (isDragon ? '#e11d48' : '#7c3aed');
    const subCol = flash ? '#fff' : (isDragon ? '#fbbf24' : '#c4b5fd');

    this.px(x - 16, y - 40, 32, 36, mainCol);
    this.px(x - 10, y - 30, 20, 22, subCol);
    this.px(x - 24, y - 36, 8, 18, mainCol);
    this.px(x + 16, y - 36, 8, 18, mainCol);
    this.px(x - 12, y - 48, 6, 8, '#fbbf24');
    this.px(x + 6, y - 48, 6, 8, '#fbbf24');
    this.px(x - 9, y - 32, 5, 5, '#fef08a');
    this.px(x + 4, y - 32, 5, 5, '#fef08a');
    this.px(x - 8, y - 31, 2, 3, '#0f172a');
    this.px(x + 5, y - 31, 2, 3, '#0f172a');
  }

  drawVfx(v) {
    const p = Math.min(1, v.t / v.dur);
    const [c0, c1, c2, c3] = v.colors;
    if (v.type === 'slash') {
      const arcY = v.y - 16 + p * 32;
      this.px(v.x - 14, arcY, 28, 4, c1);
      this.px(v.x - 10, arcY - 3, 20, 2, c3);
      if (v.double) this.px(v.x - 12, v.y + 14 - p * 28, 24, 3, c2);
    } else if (v.type === 'projectile') {
      const cx = v.x + (v.tx - v.x) * p;
      const cy = v.y + (v.ty - v.y) * p;
      this.px(cx - 7, cy - 5, 14, 10, c0);
      this.px(cx - 5, cy - 3, 10, 6, c1);
      this.px(cx - 2, cy - 2, 5, 4, c3);
    } else if (v.type === 'lightning') {
      let lx = v.x;
      for (let ly = 0; ly < v.y; ly += 10) {
        const nx = v.x + ((ly / 10) % 2 === 0 ? -7 : 7);
        this.px(Math.min(lx, nx), ly, Math.abs(nx - lx) + 6, 11, c1);
        this.px(Math.min(lx, nx) + 2, ly, Math.abs(nx - lx) + 2, 11, c3);
        lx = nx;
      }
      this.px(v.x - 22 * (1 - p), v.y - 6, 44 * (1 - p), 6, c2);
    } else if (v.type === 'holy_smite') {
      const w = Math.max(4, Math.round(34 * (1 - p * 0.7)));
      this.px(v.x - w / 2, 0, w, v.y, c1);
      this.px(v.x - w / 4, 0, w / 2, v.y, c3);
    } else if (v.type === 'nova') {
      const rad = Math.round(10 + p * 48);
      this.ctx.strokeStyle = c1;
      this.ctx.lineWidth = 3;
      this.ctx.strokeRect(v.x - rad, v.y - rad * 0.6, rad * 2, rad * 1.2);
      this.ctx.strokeStyle = c3;
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(v.x - rad + 4, v.y - rad * 0.6 + 4, (rad - 4) * 2, (rad * 0.6 - 4) * 2);
    } else if (v.type === 'beam') {
      const x0 = Math.min(v.x, v.tx), bw = Math.abs(v.tx - v.x) + 20;
      const h = Math.max(3, Math.round(18 * (1 - p)));
      this.px(x0, v.y - h / 2, bw, h, c0);
      this.px(x0, v.y - h / 4, bw, h / 2, c3);
    } else if (v.type === 'shield_hit') {
      const r = 24 + p * 10;
      this.ctx.strokeStyle = c2;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(v.x, v.y, r, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }
}

let bossArenaFx = null;
let pvpArenaFx = null;

function createArenaInstance(canvasId) {
  if (window.PixelFxBundle && window.PixelFxBundle.ready) {
    return window.PixelFxBundle.createStage(canvasId);
  }
  if (window.RealPixelFx && window.RealPixelFx.ready) {
    return window.RealPixelFx.createStage(canvasId);
  }
  return new PixelFxArena(canvasId);
}

function updateEngineBadges(isReal, count) {
  ['bossEngineBadge', 'pvpEngineBadge'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (isReal) {
      el.textContent = `⚡ pixelfx Engine (${count} chiêu thật)`;
      el.classList.add('live');
    } else {
      el.textContent = '📦 Bản dựng sẵn (Chưa thấy thư mục src/)';
      el.classList.remove('live');
    }
  });
}

window.addEventListener('pixelfx-ready', (e) => {
  const cnt = e?.detail?.count || 0;
  updateEngineBadges(true, cnt);

  // Nâng cấp nóng sàn đấu Săn Boss sang pixelfx thật
  const wasBossRunning = bossArenaFx && bossArenaFx.running;
  if (bossArenaFx) bossArenaFx.stop();
  bossArenaFx = createArenaInstance('bossPfxCanvas');
  if (app) {
    const sub = getSub();
    const frameObj = SHOP_FRAMES.find(f => f.id === app.profile.equippedFrame) || SHOP_FRAMES[0];
    bossArenaFx.configure(app.profile.equippedSkin, sub.bossType || 'owl', true, frameObj.aura);
    if (wasBossRunning || document.getElementById('view-boss')?.classList.contains('active')) {
      bossArenaFx.start();
    }
  }

  // Nâng cấp nóng sàn đấu Đấu 1v1 sang pixelfx thật
  const wasPvpRunning = pvpArenaFx && pvpArenaFx.running;
  if (pvpArenaFx) pvpArenaFx.stop();
  pvpArenaFx = createArenaInstance('pvpPfxCanvas');
  if (pvp && pvp.active) {
    const frameObj = SHOP_FRAMES.find(f => f.id === app.profile.equippedFrame) || SHOP_FRAMES[0];
    pvpArenaFx.configure(pvp.p1.skin, pvp.p2.skin, false, frameObj.aura);
    pvpArenaFx.left.shield = pvp.p1.block;
    pvpArenaFx.right.shield = pvp.p2.block;
    if (wasPvpRunning || document.getElementById('view-pvp')?.classList.contains('active')) {
      pvpArenaFx.start();
    }
  }

  if (typeof showToast === 'function') {
    showToast(`⚡ Đã kích hoạt hoạt họa pixelfx thật (${cnt} kỹ năng)!`);
  }
});

window.addEventListener('pixelfx-status', (e) => {
  updateEngineBadges(Boolean(e?.detail?.ready), e?.detail?.count || 0);
});

function renderShopPixelPreview(canvasEl, skinId, auraColor = null) {
  if (!canvasEl) return;
  if (window.PixelFxBundle && window.PixelFxBundle.ready && window.PixelFxBundle.renderPreview) {
    window.PixelFxBundle.renderPreview(canvasEl, skinId, auraColor);
    return;
  }
  const tmp = new PixelFxArena(canvasEl.id);
  tmp.W = 96; tmp.H = 96; tmp.groundY = 82;
  tmp.left = tmp.makeActor(skinId, 48, 1, false);
  tmp.left.auraColor = auraColor;
  tmp.ctx.clearRect(0, 0, 96, 96);
  tmp.px(0, 82, 96, 14, '#1e1b4b');
  tmp.px(0, 82, 96, 2, '#6366f1');
  tmp.drawActor(tmp.left, 48, 82, false);
}

/* =========================================================================
   4. NAVIGATION, THEME & POMODORO
   ========================================================================= */
function switchView(name) {
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById('view-' + name);
  if (sec) sec.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + name);
  if (nb) nb.classList.add('active');

  document.querySelectorAll('.mobile-nav button').forEach(b => b.classList.remove('active'));
  const mnb = document.getElementById('mnav-' + name);
  if (mnb) mnb.classList.add('active');

  // Bước 2: Quản lý vòng đời Canvas — tự động tạm dừng sàn đấu không hiển thị
  if (name !== 'boss' && bossArenaFx) bossArenaFx.stop();
  if (name !== 'pvp' && pvpArenaFx) pvpArenaFx.stop();

  try {
    if (name === 'dashboard') renderDashboard();
    else if (name === 'practice') initPractice();
    else if (name === 'boss') initBossView();
    else if (name === 'pvp') {
      initPvpLobby();
      if (pvp.active && pvpArenaFx) pvpArenaFx.start();
    }
    else if (name === 'theory') initTheory();
    else if (name === 'flashcard') initFlashcards();
    else if (name === 'exam') renderExamHistory();
    else if (name === 'bank') { renderBankList(); renderSubjectManage(); }
    else if (name === 'shop') renderShop();
  } catch (err) {
    console.error('Lỗi chuyển tab:', name, err);
    showToast('⚠️ Đã xảy ra lỗi nhỏ khi mở mục này.');
  }
}

function refreshTopAndSidebar() {
  document.getElementById('topCoins').textContent = app.profile.coins;
  document.getElementById('topStreak').textContent = calcStreak();
  document.getElementById('topLevel').textContent = app.profile.level;

  const sub = getSub();
  const sel = document.getElementById('globalSubjectSelect');
  sel.innerHTML = app.subjects.map(s => `<option value="${s.id}" ${s.id === sub.id ? 'selected' : ''}>📚 ${escapeHTML(s.name)} (${s.questions.length})</option>`).join('');

  const dueCnt = sub.questions.filter(q => q.kind !== 'theory' && isDue(q.id)).length;
  const thCnt = sub.questions.filter(q => q.kind === 'theory').length;
  document.getElementById('badgeDue').textContent = dueCnt;
  document.getElementById('badgeTheory').textContent = thCnt;

  const qp = Math.min(10, app.profile.questProgress);
  document.getElementById('questDesc').textContent = app.profile.questClaimed
    ? '✅ Đã hoàn thành nhiệm vụ hôm nay!'
    : `Trả lời đúng 10 câu (${qp}/10)`;
  document.getElementById('questFill').style.width = `${(qp / 10) * 100}%`;
}

function onSubjectChange(id) {
  app.activeSubjectId = id;
  saveApp();
  refreshTopAndSidebar();
  const activeSec = document.querySelector('.view-section.active');
  if (activeSec) switchView(activeSec.id.replace('view-', ''));
}

function toggleThemeMenu(e) {
  e.stopPropagation();
  document.getElementById('themeMenu').classList.toggle('show');
}
document.addEventListener('click', () => document.getElementById('themeMenu').classList.remove('show'));

function setTheme(th) {
  app.settings.theme = th;
  document.body.classList.remove('theme-light', 'theme-sakura', 'theme-mint', 'theme-sepia', 'theme-dark');
  if (th !== 'light') document.body.classList.add('theme-' + th);
  document.querySelectorAll('#themeMenu .dropdown-item').forEach(b => b.classList.toggle('active', b.dataset.th === th));
  saveApp();
}

// Pomodoro
let pomoSec = 1500, pomoTimer = null;
function updatePomoUI() {
  const m = String(Math.floor(pomoSec / 60)).padStart(2, '0');
  const s = String(pomoSec % 60).padStart(2, '0');
  document.getElementById('pomoLabel').textContent = `${m}:${s}`;
}
function togglePomodoro() {
  if (pomoTimer) {
    clearInterval(pomoTimer); pomoTimer = null;
    showToast('🍅 Đã tạm dừng Pomodoro');
    return;
  }
  showToast('🍅 Bắt đầu phiên tập trung!');
  pomoTimer = setInterval(() => {
    pomoSec--;
    if (pomoSec <= 0) {
      clearInterval(pomoTimer); pomoTimer = null;
      pomoSec = (app.settings.pomoMins || 25) * 60;
      playSfx('ulti');
      app.profile.coins += 25;
      saveApp(); refreshTopAndSidebar();
      showToast('🎉 Hoàn thành Pomodoro! Thưởng +25 Xu!');
    }
    updatePomoUI();
  }, 1000);
}

/* =========================================================================
   5. SOUND EFFECTS (WEB AUDIO API — 100% OFFLINE)
   ========================================================================= */
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}
function playSfx(type) {
  if (!app.settings.sfx) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const tone = (f, d, w = 'triangle', delay = 0, vol = 0.14) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = w; o.frequency.setValueAtTime(f, t + delay);
    g.gain.setValueAtTime(0.001, t + delay);
    g.gain.exponentialRampToValueAtTime(vol, t + delay + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + delay + d);
    o.connect(g); g.connect(ctx.destination);
    o.start(t + delay); o.stop(t + delay + d + 0.02);
  };
  if (type === 'ok') { tone(523.25, 0.14, 'triangle', 0); tone(659.25, 0.16, 'triangle', 0.06); tone(783.99, 0.22, 'triangle', 0.12); }
  else if (type === 'bad') { tone(210, 0.22, 'sawtooth', 0, 0.1); tone(150, 0.25, 'sawtooth', 0.12, 0.1); }
  else if (type === 'ulti') { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'square', i * 0.06, 0.11)); }
}

function speakText(txt) {
  if (!txt || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  u.lang = 'vi-VN';
  window.speechSynthesis.speak(u);
}


// Tự động tạm dừng/chạy lại Canvas khi ẩn hoặc mở lại tab trình duyệt
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (bossArenaFx) bossArenaFx.stop();
    if (pvpArenaFx) pvpArenaFx.stop();
  } else {
    const bossActive = document.getElementById('view-boss')?.classList.contains('active');
    const pvpActive = document.getElementById('view-pvp')?.classList.contains('active');
    if (bossActive && bossArenaFx) bossArenaFx.start();
    if (pvpActive && pvp.active && pvpArenaFx) pvpArenaFx.start();
  }
});

/* =========================================================================
   6. CHẾ ĐỘ SĂN BOSS (BOSS RAID + PIXELFX)
   ========================================================================= */
let bossState = {
  playerHp: 100, playerMax: 100,
  bossHp: 500, bossMax: 500,
  combo: 0, shield: false, deck: [], idx: 0, answered: false,
  timer: null, secLeft: 20, currentOpts: [], correctKey: 'A'
};

function initBossView() {
  const sub = getSub();
  const quizQs = sub.questions.filter(q => q.kind !== 'theory' && q.options && q.answer);
  const frameObj = SHOP_FRAMES.find(f => f.id === app.profile.equippedFrame) || SHOP_FRAMES[0];
  const sk = SHOP_SKINS.find(s => s.id === app.profile.equippedSkin) || SHOP_SKINS[0];

  document.getElementById('playerNameLbl').textContent = app.profile.name || 'Học Viên';
  document.getElementById('playerSkinBadge').textContent = `(${sk.name})`;
  document.getElementById('bossNameLbl').textContent = sub.bossName || ('Boss ' + sub.name);
  document.getElementById('bossP1SkillTag').textContent = `⚔️ ${sk.skillName} • Ulti: ${sk.ultiName}`;
  document.getElementById('bossEnemySkillTag').textContent = `👾 ${sub.bossName || 'Boss'}`;

  if (!bossArenaFx) bossArenaFx = createArenaInstance('bossPfxCanvas');
  bossArenaFx.configure(app.profile.equippedSkin, sub.bossType || 'owl', true, frameObj.aura);
  bossArenaFx.start();

  if (!bossState.deck.length || bossState.subId !== sub.id) {
    bossState.subId = sub.id;
    resetBossBattle(quizQs);
  } else {
    updateBossBars();
  }
}

function resetBossBattle(customQs) {
  clearInterval(bossState.timer);
  const sub = getSub();
  const quizQs = customQs || sub.questions.filter(q => q.kind !== 'theory' && q.options && q.answer);
  bossState.playerHp = 100;
  bossState.playerMax = 100;
  bossState.bossMax = Math.max(300, Math.min(800, quizQs.length * 100));
  bossState.bossHp = bossState.bossMax;
  bossState.combo = 0;
  bossState.shield = false;
  bossState.deck = shuffleArr(quizQs);
  bossState.idx = 0;
  if (bossArenaFx) bossArenaFx.resetAnimations();

  document.getElementById('bossResultArea').style.display = 'none';
  document.getElementById('bossQuestionArea').style.display = 'block';
  updateBossBars();
  renderBossQuestion();
}

function updateBossBars() {
  document.getElementById('playerHpBar').style.width = `${Math.max(0, (bossState.playerHp / bossState.playerMax) * 100)}%`;
  document.getElementById('playerHpTxt').textContent = `${Math.max(0, bossState.playerHp)} / ${bossState.playerMax} HP`;
  document.getElementById('bossHpBar').style.width = `${Math.max(0, (bossState.bossHp / bossState.bossMax) * 100)}%`;
  document.getElementById('bossHpTxt').textContent = `${Math.max(0, bossState.bossHp)} / ${bossState.bossMax} HP`;
  document.getElementById('bossComboTxt').textContent = bossState.combo;

  const dots = document.querySelectorAll('#ultiDots .ulti-dot');
  const charge = bossState.combo % 5;
  dots.forEach((d, i) => d.classList.toggle('lit', i < charge));
}

function triggerUltiCutin(title, sub, desc) {
  const el = document.getElementById('ultiCutin');
  if (title) document.getElementById('ultiBannerText').textContent = title;
  if (sub) document.getElementById('ultiSubText').textContent = sub;
  if (desc) document.getElementById('ultiDescText').textContent = desc;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1200);
}

function renderBossQuestion() {
  clearInterval(bossState.timer);
  if (!bossState.deck.length) {
    document.getElementById('bossQText').textContent = 'Môn này chưa có câu trắc nghiệm nào. Hãy nạp thêm ở Ngân Hàng Đề!';
    document.getElementById('bossOptionsGrid').innerHTML = '';
    return;
  }
  if (bossState.idx >= bossState.deck.length) {
    bossState.deck = shuffleArr(bossState.deck);
    bossState.idx = 0;
  }
  const q = bossState.deck[bossState.idx];
  bossState.answered = false;
  document.getElementById('bossFeedback').className = 'feedback-panel';
  document.getElementById('btnBoss5050').disabled = false;
  document.getElementById('bossSubTag').textContent = `📚 ${getSub().name} • ${q.topic || 'Trắc nghiệm'}`;
  document.getElementById('bossQNum').textContent = `Đợt tấn công #${bossState.idx + 1}`;
  document.getElementById('bossQText').textContent = q.question;

  const keys = ['A', 'B', 'C', 'D'].filter(k => q.options[k]);
  const entries = shuffleArr(keys.map(k => ({ orig: k, text: q.options[k] })));
  const letters = ['A', 'B', 'C', 'D'];
  bossState.currentOpts = entries.map((e, i) => ({ key: letters[i], orig: e.orig, text: e.text }));
  bossState.correctKey = (bossState.currentOpts.find(x => x.orig === q.answer) || bossState.currentOpts[0]).key;

  const grid = document.getElementById('bossOptionsGrid');
  grid.innerHTML = '';
  bossState.currentOpts.forEach(o => {
    const btn = document.createElement('button');
    btn.id = 'bOpt_' + o.key;
    btn.className = 'opt-btn';
    btn.innerHTML = `<span class="opt-key">${o.key}</span><span>${escapeHTML(o.text)}</span>`;
    btn.onclick = () => answerBoss(o.key);
    grid.appendChild(btn);
  });

  bossState.secLeft = 20;
  document.getElementById('bossTimerTxt').textContent = '20s';
  bossState.timer = setInterval(() => {
    if (bossState.answered) { clearInterval(bossState.timer); return; }
    bossState.secLeft--;
    document.getElementById('bossTimerTxt').textContent = bossState.secLeft + 's';
    if (bossState.secLeft <= 0) { clearInterval(bossState.timer); answerBoss(null, true); }
  }, 1000);
}

function answerBoss(chosenKey, timeout = false) {
  if (bossState.answered) return;
  bossState.answered = true;
  clearInterval(bossState.timer);

  const q = bossState.deck[bossState.idx];
  const ok = !timeout && chosenKey === bossState.correctKey;

  bossState.currentOpts.forEach(o => {
    const b = document.getElementById('bOpt_' + o.key);
    if (!b) return;
    b.disabled = true;
    if (o.key === bossState.correctKey) b.classList.add('correct');
    else if (o.key === chosenKey) b.classList.add('wrong');
    else b.classList.add('dimmed');
  });

  const fb = document.getElementById('bossFeedback');
  const sk = SHOP_SKINS.find(s => s.id === app.profile.equippedSkin) || SHOP_SKINS[0];

  if (ok) {
    bossState.combo++;
    if (bossState.combo === 3) { // chuỗi 3: bật khiên
      bossState.shield = true;
      if (bossArenaFx) bossArenaFx.left.shield = true;
    }
    const isUlti = bossState.combo > 0 && bossState.combo % 5 === 0;
    const dmg = isUlti ? 250 : (90 + Math.min(40, bossState.combo * 10));
    bossState.bossHp = Math.max(0, bossState.bossHp - dmg);

    if (bossArenaFx) bossArenaFx.triggerAttack('left', { isUlti, dmg });

    if (isUlti) {
      triggerUltiCutin(sk.ultiName, `⚡ SUPER ART • COMBO x${bossState.combo} ⚡`, sk.ultiDesc || 'Sát thương chí mạng!');
      playSfx('ulti');
    } else {
      playSfx('ok');
    }

    const coinWin = isUlti ? 25 : 10;
    applySM2(q.id, true, 'certain');
    logAnswer(true, coinWin, isUlti ? 30 : 15);

    fb.className = 'feedback-panel show ok';
    document.getElementById('bossFbTitle').textContent = isUlti
      ? `⚡ TUYỆT KỸ ${sk.ultiName}! Gây ${dmg} sát thương (+${coinWin} Xu)`
      : `⚔️ ${sk.skillName}! Gây ${dmg} sát thương (+${coinWin} Xu)`;
  } else {
    bossState.combo = 0;
    const shielded = !!bossState.shield;
    const bossDmg = shielded ? 0 : 25;
    bossState.playerHp = Math.max(0, bossState.playerHp - bossDmg);

    if (bossArenaFx) {
      bossArenaFx.triggerAttack('right', { isUlti: false, blocked: shielded, dmg: bossDmg || 25 });
      if (shielded) setTimeout(() => { if (bossArenaFx) bossArenaFx.left.shield = false; }, 900);
    }
    bossState.shield = false;
    playSfx('bad');
    applySM2(q.id, false, 'guess');
    logAnswer(false, 0, 0);

    fb.className = 'feedback-panel show bad';
    document.getElementById('bossFbTitle').textContent = timeout
      ? (shielded ? '⏰ Hết giờ! Khiên đã chặn đòn phản công của Boss!' : `⏰ Hết giờ! Boss phản đòn -${bossDmg} HP!`)
      : (shielded ? `🛡️ Chưa đúng, nhưng khiên đã chặn đòn Boss! (Đáp án: ${bossState.correctKey})` : `💥 Chưa đúng! Boss phản đòn -${bossDmg} HP! (Đáp án: ${bossState.correctKey})`);
  }

  document.getElementById('bossFbExp').textContent = q.explanation || `Đáp án đúng là phương án ${bossState.correctKey}.`;
  updateBossBars();

  if (bossState.bossHp <= 0) {
    setTimeout(() => finishBossBattle(true), 950);
  } else if (bossState.playerHp <= 0) {
    setTimeout(() => finishBossBattle(false), 950);
  }
}

function finishBossBattle(win) {
  clearInterval(bossState.timer);
  document.getElementById('bossQuestionArea').style.display = 'none';
  document.getElementById('bossResultArea').style.display = 'block';
  if (win) {
    app.profile.bossKills++;
    app.profile.coins += 60;
    saveApp(); refreshTopAndSidebar();
    playSfx('ulti');
    document.getElementById('bossResultIcon').textContent = '🏆';
    document.getElementById('bossResultTitle').textContent = `Bạn đã hạ gục ${getSub().bossName || 'Boss'}!`;
    document.getElementById('bossResultDesc').textContent = 'Phần thưởng chiến thắng: +60 Xu & +50 XP. Tiếp tục chinh phục kiến thức nhé!';
  } else {
    document.getElementById('bossResultIcon').textContent = '💔';
    document.getElementById('bossResultTitle').textContent = 'Bạn đã cạn HP!';
    document.getElementById('bossResultDesc').textContent = 'Đừng nản nhé, những câu sai đã được SM-2 lưu lại để bạn ôn kỹ hơn.';
  }
}

function nextBossQuestion() {
  bossState.idx++;
  renderBossQuestion();
}

function useBoss5050() {
  if (bossState.answered) return;
  if (app.profile.coins < 10) { showToast('Không đủ 10 Xu!'); return; }
  app.profile.coins -= 10; saveApp(); refreshTopAndSidebar();
  const wrongs = shuffleArr(bossState.currentOpts.filter(o => o.key !== bossState.correctKey)).slice(0, 2);
  wrongs.forEach(o => { const b = document.getElementById('bOpt_' + o.key); if (b) { b.disabled = true; b.classList.add('dimmed'); } });
  document.getElementById('btnBoss5050').disabled = true;
  showToast('🪄 Đã loại bỏ 2 đáp án sai!');
}

function useBossHeal() {
  if (bossState.playerHp >= bossState.playerMax) { showToast('HP của bạn đã đầy!'); return; }
  if (app.profile.coins < 15) { showToast('Không đủ 15 Xu!'); return; }
  app.profile.coins -= 15;
  bossState.playerHp = Math.min(bossState.playerMax, bossState.playerHp + 30);
  saveApp(); refreshTopAndSidebar(); updateBossBars();
  if (bossArenaFx) bossArenaFx.floatTexts.push({ x: 78, y: 78, text: '+30 HP', color: '#10b981', t: 0 });
  showToast('💚 Đã hồi 30 HP!');
}

/* =========================================================================
   6B. ĐẤU TRƯỜNG SOLO 1V1 & TẠO PHÒNG CÙNG BẠN BÈ (STUN/TURN + RACE & RUSH)
   ========================================================================= */
const PVP_TURN_KEY = 'quizmaster_pvp_turn_v1';
// Dán link API lấy TURN server miễn phí từ Metered.ca vào dòng dưới (VD: 'https://tenapp.metered.live/api/v1/turn/credentials?apiKey=...')
// Khi đã dán link này và đẩy lên GitHub, MỌI người chơi sẽ tự dùng chung TURN xuyên mạng 4G/Wi-Fi mà không cần cài từng máy!
const PVP_TURN_FETCH_URL = '';

const PVP_DEFAULT_ICE = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:global.stun.twilio.com:3478' },
  {
    urls: 'turn:openrelay.metered.ca:80',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: 'turn:openrelay.metered.ca:443',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: 'turns:openrelay.metered.ca:443?transport=tcp',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  }
];
const PVP_LETTER_REF = /\b[A-D]\s*(và|,|&|hoặc)\s*[A-D]\b|\b(đáp án|phương án)\s*[A-D]\b/i;

let pvpFetchedIce = [];
let pvpTurnPromise = null;

function getSavedTurnConfig() {
  try { return (localStorage.getItem(PVP_TURN_KEY) || '').trim(); } catch (e) { return ''; }
}

function getEffectiveTurnUrl() {
  const saved = getSavedTurnConfig();
  if (saved && /^https?:\/\//i.test(saved)) return saved;
  return (PVP_TURN_FETCH_URL || '').trim();
}

function pvpPrefetchTurn(force = false) {
  const url = getEffectiveTurnUrl();
  if (!url) return Promise.resolve([]);
  if (pvpFetchedIce.length && !force) return Promise.resolve(pvpFetchedIce);
  pvpTurnPromise = fetch(url, { cache: 'no-store' })
    .then(r => r.json())
    .then(a => {
      if (Array.isArray(a) && a.length) pvpFetchedIce = a;
      return pvpFetchedIce;
    })
    .catch(() => pvpFetchedIce);
  return pvpTurnPromise;
}

function pvpWaitTurn() {
  const url = getEffectiveTurnUrl();
  if (!url || pvpFetchedIce.length) return Promise.resolve();
  if (!pvpTurnPromise) pvpPrefetchTurn();
  return Promise.race([pvpTurnPromise, new Promise(r => setTimeout(r, 4000))]);
}

function getPvpPeerOptions() {
  let extra = [];
  const saved = getSavedTurnConfig();
  if (saved && !/^https?:\/\//i.test(saved)) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) extra = parsed;
    } catch (e) {}
  }
  return {
    debug: 0,
    config: {
      iceServers: pvpFetchedIce.concat(extra, PVP_DEFAULT_ICE),
      iceCandidatePoolSize: 4
    }
  };
}

function configurePvpTurn() {
  const cur = getSavedTurnConfig();
  const val = prompt(
    'Dán link API TURN từ Metered.ca (https://...metered.live/api/v1/turn/credentials?apiKey=...)\nhoặc mảng JSON iceServers (để trống để dùng mặc định):',
    cur
  );
  if (val === null) return;
  const t = val.trim();
  try {
    if (!t) {
      localStorage.removeItem(PVP_TURN_KEY);
      pvpFetchedIce = [];
      showToast('🔄 Đã đặt lại cấu hình TURN mặc định.');
    } else if (/^https?:\/\//i.test(t)) {
      localStorage.setItem(PVP_TURN_KEY, t);
      pvpFetchedIce = [];
      pvpPrefetchTurn(true).then(list => {
        showToast(list.length ? `✅ Đã tải thành công ${list.length} máy chủ TURN xuyên mạng!` : '⚠️ Đã lưu link nhưng chưa tải được danh sách TURN, hãy kiểm tra lại API key.');
      });
    } else {
      const parsed = JSON.parse(t);
      if (!Array.isArray(parsed)) throw new Error('Not array');
      localStorage.setItem(PVP_TURN_KEY, t);
      showToast('✅ Đã lưu mảng JSON TURN server!');
    }
  } catch (err) {
    showToast('❌ Link hoặc chuỗi JSON iceServers không hợp lệ.');
  }
}

let pvp = {
  mode: 'online',        // 'online' | 'split' | 'bot'
  onlineStyle: 'race',   // 'race' (shared timed question) | 'rush' (continuous like video)
  active: false,
  inRoom: false,
  pin: '',
  isHost: true,
  guestConnected: false,
  roomCfg: { subId: 'all', style: 'race', maxHp: 1000, sec: 20, shuffle: true },
  pool: [],
  p1: { name: 'P1', skin: 'lofi_boy', hp: 1000, maxHp: 1000, combo: 0, maxCombo: 0, block: false, right: 0, total: 0, q: null, opts: [], ansKey: 'A', locked: false },
  p2: { name: 'P2', skin: 'cyber_knight', hp: 1000, maxHp: 1000, combo: 0, maxCombo: 0, block: false, right: 0, total: 0, q: null, opts: [], ansKey: 'A', locked: false },
  // Race mode state
  raceRound: 0,
  raceQ: null,
  raceStartMs: 0,
  raceSec: 20,
  raceTick: null,
  raceResolveTimer: null,
  raceAnswers: {},
  // Timers & P2P
  botTimer: null,
  peer: null,
  conn: null
};

function openSoloRoomQuick() {
  switchView('pvp');
  if (!pvp.active && !pvp.inRoom) selectPvpMode('online');
}

function skinOptionsHtml(selectedId) {
  return SHOP_SKINS.map(s => `<option value="${s.id}" ${s.id === selectedId ? 'selected' : ''}>${s.name} (${s.skillName})</option>`).join('');
}

function initPvpLobby() {
  pvpPrefetchTurn();
  const myName = app.profile.name || 'Học Viên';
  const mySkin = app.profile.equippedSkin || 'lofi_boy';

  const onName = document.getElementById('pvpOnlineMyName');
  if (onName && !onName.value) onName.value = myName;

  const onSkin = document.getElementById('pvpOnlineMySkin');
  if (onSkin) {
    const cur = onSkin.value || mySkin;
    onSkin.innerHTML = skinOptionsHtml(cur);
    onSkin.onchange = () => onOnlineSkinChanged(onSkin.value);
  }

  const p1Name = document.getElementById('pvpP1Name');
  if (p1Name && !p1Name.value) p1Name.value = myName;

  const p1SkinSel = document.getElementById('pvpP1SkinSelect');
  if (p1SkinSel) p1SkinSel.innerHTML = skinOptionsHtml(p1SkinSel.value || mySkin);

  const p2SkinSel = document.getElementById('pvpP2Skin');
  if (p2SkinSel) p2SkinSel.innerHTML = skinOptionsHtml(p2SkinSel.value || 'cyber_knight');

  const subSel = document.getElementById('pvpRoomSubSelect');
  if (subSel) {
    const curSub = subSel.value || app.activeSubjectId;
    subSel.innerHTML = `<option value="all">🌐 Tất cả môn học (${app.subjects.reduce((acc, s) => acc + s.questions.filter(q => q.kind !== 'theory').length, 0)} câu)</option>` +
      app.subjects.map(s => {
        const cnt = s.questions.filter(q => q.kind !== 'theory').length;
        return `<option value="${s.id}" ${s.id === curSub ? 'selected' : ''}>📚 ${escapeHTML(s.name)} (${cnt} câu)</option>`;
      }).join('');
  }

  if (!pvp.active && !pvp.inRoom) selectPvpMode(pvp.mode || 'online');
}

function selectPvpMode(m) {
  pvp.mode = m;
  ['online', 'split', 'bot'].forEach(k => {
    const b = document.getElementById('pvpModeBtn-' + k);
    if (b) b.classList.toggle('active', k === m);
  });
  document.getElementById('pvpOnlineConfig').style.display = m === 'online' ? 'flex' : 'none';
  document.getElementById('pvpLocalWrap').style.display = m === 'online' ? 'none' : 'flex';
  document.getElementById('pvpBotDiffWrap').style.display = m === 'bot' ? 'block' : 'none';
  document.getElementById('pvpP2KeyHint').style.display = m === 'bot' ? 'none' : 'block';
  if (m === 'bot') document.getElementById('pvpP2Name').value = 'Bot Trí Tuệ AI';
  else if (document.getElementById('pvpP2Name').value === 'Bot Trí Tuệ AI') document.getElementById('pvpP2Name').value = 'GALE (Bạn)';
}

function getPvpQuestionPool(subIdOverride = null) {
  const target = subIdOverride !== null ? subIdOverride : (document.getElementById('pvpAllSubjects')?.checked ? 'all' : app.activeSubjectId);
  let list = [];
  const subs = target === 'all' ? app.subjects : app.subjects.filter(s => s.id === target);
  subs.forEach(s => {
    s.questions.filter(q => q.kind !== 'theory' && q.options && q.answer && Object.values(q.options).filter(Boolean).length >= 2)
      .forEach(q => list.push(q));
  });
  return shuffleArr(list);
}

function buildPvpOpts(q, doShuffle) {
  const keys = ['A', 'B', 'C', 'D'].filter(k => q.options && q.options[k]);
  const safeShuffle = doShuffle && !keys.some(k => PVP_LETTER_REF.test(q.options[k]));
  let entries = keys.map(k => ({ orig: k, text: q.options[k] }));
  if (safeShuffle) entries = shuffleArr(entries);
  const letters = ['A', 'B', 'C', 'D'];
  const opts = entries.map((e, i) => ({ key: letters[i], orig: e.orig, text: e.text }));
  const ansKey = (opts.find(x => x.orig === q.answer) || opts[0]).key;
  return { opts, ansKey };
}

function showPvpBlockBanner(text) {
  const el = document.getElementById('pvpBlockBanner');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1400);
}

/* ---------------- ONLINE 5-DIGIT PIN SOLO ROOM (LIKE watch.html) ---------------- */
function copyPvpInviteLink() {
  if (!pvp.pin) return;
  const link = `${location.origin}${location.pathname}?pin=${pvp.pin}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(() => showToast('📋 Đã copy link mời! Gửi cho bạn bè để vào phòng ngay.')).catch(() => showToast(link));
  } else {
    prompt('Copy link mời vào phòng:', link);
  }
}

function renderOnlineLobbySlots() {
  const s1 = SHOP_SKINS.find(s => s.id === pvp.p1.skin) || SHOP_SKINS[0];
  const s2 = SHOP_SKINS.find(s => s.id === pvp.p2.skin) || SHOP_SKINS[2];

  document.getElementById('pvpRoomCodeText').textContent = pvp.pin || '-----';
  const styleLbl = pvp.roomCfg.style === 'race' ? `⚡ Đua tốc độ (${pvp.roomCfg.sec}s/câu)` : '🔥 Liên hoàn tự do (Giống video)';
  document.getElementById('pvpRoomMetaSummary').textContent = `${styleLbl} • ❤️ ${pvp.roomCfg.maxHp} HP`;

  document.getElementById('lobbyP1Name').textContent = pvp.p1.name;
  document.getElementById('lobbyP1Skill').textContent = `${s1.name} • ${s1.ultiName}`;
  renderShopPixelPreview(document.getElementById('lobbyCv1'), s1.id, null);

  const slot2 = document.getElementById('lobbySlot2');
  if (pvp.guestConnected) {
    slot2.className = 'room-slot ready';
    document.getElementById('lobbyP2Name').textContent = pvp.p2.name;
    document.getElementById('lobbyP2Skill').textContent = `${s2.name} • ${s2.ultiName}`;
    renderShopPixelPreview(document.getElementById('lobbyCv2'), s2.id, null);
  } else {
    slot2.className = 'room-slot waiting';
    document.getElementById('lobbyP2Name').textContent = '⏳ Đang chờ bạn bè vào...';
    document.getElementById('lobbyP2Skill').textContent = 'Gửi mã PIN 5 số hoặc bấm Copy link';
    const cv2 = document.getElementById('lobbyCv2');
    if (cv2) { const c = cv2.getContext('2d'); c.clearRect(0, 0, 96, 96); }
  }

  const startBtn = document.getElementById('btnHostLaunchOnline');
  const waitMsg = document.getElementById('pvpGuestWaitMsg');
  if (pvp.isHost) {
    startBtn.style.display = 'inline-flex';
    startBtn.disabled = !pvp.guestConnected;
    waitMsg.style.display = 'none';
  } else {
    startBtn.style.display = 'none';
    waitMsg.style.display = 'block';
  }
}

function onOnlineSkinChanged(newSkin) {
  if (!pvp.inRoom) return;
  if (pvp.isHost) pvp.p1.skin = newSkin;
  else pvp.p2.skin = newSkin;
  renderOnlineLobbySlots();
  if (pvp.conn && pvp.conn.open) {
    pvp.conn.send({ type: 'SKIN_UPDATE', role: pvp.isHost ? 'p1' : 'p2', skin: newSkin });
  }
}

function createOnlinePvpRoom() {
  if (typeof Peer === 'undefined') { showToast('⚠️ Cần kết nối Internet để tạo phòng Online!'); return; }
  const subId = document.getElementById('pvpRoomSubSelect').value;
  const pool = getPvpQuestionPool(subId);
  if (!pool.length) { showToast('⚠️ Môn này chưa có câu trắc nghiệm nào!'); return; }

  const myName = (document.getElementById('pvpOnlineMyName').value.trim() || app.profile.name || 'Chủ phòng').slice(0, 16);
  const mySkin = document.getElementById('pvpOnlineMySkin').value || app.profile.equippedSkin || 'lofi_boy';

  pvp.mode = 'online';
  pvp.isHost = true;
  pvp.inRoom = true;
  pvp.guestConnected = false;
  pvp.pool = pool;
  pvp.roomCfg = {
    subId,
    style: document.getElementById('pvpOnlineStyle').value || 'race',
    maxHp: parseInt(document.getElementById('pvpRoomHp').value, 10) || 1000,
    sec: parseInt(document.getElementById('pvpRoomSec').value, 10) || 20,
    shuffle: !!document.getElementById('pvpRoomShuffle').checked
  };
  pvp.onlineStyle = pvp.roomCfg.style;
  pvp.p1.name = myName;
  pvp.p1.skin = mySkin;

  if (pvp.peer) { try { pvp.peer.destroy(); } catch (e) {} }

  document.getElementById('pvpOnlineMenuGrid').style.display = 'none';
  document.getElementById('pvpOnlineWaitingLobby').style.display = 'flex';
  document.getElementById('pvpRoomCodeText').textContent = '.....';

  let tries = 0;
  let opened = false;
  const hostTimeout = setTimeout(() => {
    if (!opened && pvp.inRoom) {
      showToast('❌ Không kết nối được máy chủ PeerJS. Hãy kiểm tra mạng hoặc tắt AdBlock.');
      leaveOnlinePvpRoom();
    }
  }, 15000);

  const openPeer = () => {
    const pin = String(Math.floor(10000 + Math.random() * 90000));
    pvp.pin = pin;
    const peer = new Peer('qm-solo-' + pin, getPvpPeerOptions());
    pvp.peer = peer;

    peer.on('open', () => {
      opened = true;
      clearTimeout(hostTimeout);
      renderOnlineLobbySlots();
      const turnInfo = pvpFetchedIce.length ? ` (TURN: ${pvpFetchedIce.length} máy chủ)` : '';
      showToast('✨ Đã tạo phòng! Mã PIN: ' + pin + turnInfo);
    });

    peer.on('connection', conn => {
      if (pvp.guestConnected && pvp.conn && pvp.conn.open) {
        conn.on('open', () => conn.send({ type: 'FULL', msg: 'Phòng Solo 1v1 đã đủ 2 người!' }));
        return;
      }
      pvp.conn = conn;
      setupOnlineConn();
    });

    peer.on('error', err => {
      if (err.type === 'unavailable-id' && tries++ < 4) {
        try { peer.destroy(); } catch (e) {}
        openPeer();
        return;
      }
      clearTimeout(hostTimeout);
      showToast('❌ Lỗi tạo phòng (' + err.type + '). Hãy thử lại!');
      leaveOnlinePvpRoom();
    });
  };
  pvpWaitTurn().then(() => { if (pvp.inRoom) openPeer(); });
}

function joinOnlinePvpRoom() {
  if (typeof Peer === 'undefined') { showToast('⚠️ Cần kết nối Internet để vào phòng Online!'); return; }
  const pin = document.getElementById('pvpJoinCodeInput').value.trim();
  if (!/^\d{5}$/.test(pin)) { showToast('⚠️ Mã PIN phải gồm đúng 5 chữ số!'); return; }

  const myName = (document.getElementById('pvpOnlineMyName').value.trim() || app.profile.name || 'Khách').slice(0, 16);
  const mySkin = document.getElementById('pvpOnlineMySkin').value || app.profile.equippedSkin || 'cyber_knight';

  pvp.mode = 'online';
  pvp.isHost = false;
  pvp.pin = pin;
  pvp.p2.name = myName;
  pvp.p2.skin = mySkin;

  const statusEl = document.getElementById('pvpGuestStatus');
  statusEl.textContent = `⏳ Đang kết nối tới phòng PIN ${pin}...`;

  if (pvp.peer) { try { pvp.peer.destroy(); } catch (e) {} }

  const connTimeout = setTimeout(() => {
    if (!pvp.inRoom) {
      const turnHint = pvpFetchedIce.length
        ? `TURN đã nạp (${pvpFetchedIce.length} máy chủ).`
        : 'Chưa có TURN riêng (mạng 4G/khác Wi-Fi dễ bị chặn — hãy cài Metered TURN).';
      statusEl.textContent = `❌ Quá thời gian kết nối. ${turnHint}`;
      try { pvp.peer && pvp.peer.destroy(); } catch (e) {}
    }
  }, 24000);

  pvpWaitTurn().then(() => {
    const peer = new Peer(getPvpPeerOptions());
    pvp.peer = peer;

    peer.on('open', () => {
      statusEl.textContent = `📡 Đã thấy mạng, đang bắt tay với phòng ${pin}...`;
      const conn = peer.connect('qm-solo-' + pin, { reliable: true });
      pvp.conn = conn;
      setupOnlineConn(connTimeout);
      conn.on('open', () => {
        statusEl.textContent = `🤝 Đã kết nối! Đang đồng bộ phòng...`;
        conn.send({ type: 'JOIN', name: myName, skin: mySkin });
      });
    });

    peer.on('error', err => {
      clearTimeout(connTimeout);
      statusEl.textContent = err.type === 'peer-unavailable'
        ? '❌ Không tìm thấy phòng với mã PIN này (kiểm tra lại PIN hoặc chủ phòng đã thoát).'
        : '❌ Lỗi kết nối: ' + err.type;
    });
  });
}

function leaveOnlinePvpRoom() {
  pvp.inRoom = false;
  pvp.guestConnected = false;
  pvp.active = false;
  clearInterval(pvp.raceTick);
  clearTimeout(pvp.raceResolveTimer);
  clearInterval(pvp.keepAlive);
  if (pvpArenaFx) pvpArenaFx.stop();
  try { pvp.conn && pvp.conn.close(); } catch (e) {}
  try { pvp.peer && pvp.peer.destroy(); } catch (e) {}
  pvp.conn = null; pvp.peer = null;

  document.getElementById('pvpOnlineWaitingLobby').style.display = 'none';
  document.getElementById('pvpOnlineMenuGrid').style.display = 'grid';
  document.getElementById('pvpMatchBox').style.display = 'none';
  document.getElementById('pvpLobbyBox').style.display = 'flex';
  document.getElementById('pvpGuestStatus').textContent = '';
}

function hostStartOnlineMatch() {
  if (!pvp.isHost || !pvp.guestConnected || !pvp.conn || !pvp.conn.open) {
    showToast('⏳ Đang chờ bạn bè vào phòng!');
    return;
  }
  const pool = getPvpQuestionPool(pvp.roomCfg.subId);
  if (!pool.length) { showToast('⚠️ Không có câu hỏi nào!'); return; }
  pvp.pool = pool;
  const payload = {
    type: 'START_MATCH',
    pool: pvp.roomCfg.style === 'rush' ? pool : [],
    cfg: pvp.roomCfg,
    p1Name: pvp.p1.name, p1Skin: pvp.p1.skin,
    p2Name: pvp.p2.name, p2Skin: pvp.p2.skin
  };
  pvp.conn.send(payload);
  beginMatchUI(payload);
  if (pvp.roomCfg.style === 'race') {
    pvp.raceRound = 0;
    hostSendNextRaceQuestion();
  } else {
    dealPvpQuestion(1);
    dealPvpQuestion(2);
  }
}

function setupOnlineConn(connTimeout = null) {
  const c = pvp.conn;
  if (!c) return;

  clearInterval(pvp.keepAlive);
  pvp.keepAlive = setInterval(() => {
    if (pvp.conn && pvp.conn.open) {
      try { pvp.conn.send({ type: 'PING' }); } catch (e) {}
    }
  }, 8000);

  c.on('data', data => {
    if (!data || typeof data !== 'object' || !data.type || data.type === 'PING') return;

    if (data.type === 'FULL') {
      if (connTimeout) clearTimeout(connTimeout);
      showToast('❌ ' + (data.msg || 'Phòng đã đầy!'));
      leaveOnlinePvpRoom();
      return;
    }

    if (data.type === 'JOIN' && pvp.isHost) {
      pvp.guestConnected = true;
      pvp.p2.name = String(data.name || 'Khách').slice(0, 16);
      pvp.p2.skin = SHOP_SKINS.some(s => s.id === data.skin) ? data.skin : 'cyber_knight';
      c.send({
        type: 'LOBBY_SYNC',
        pin: pvp.pin,
        cfg: pvp.roomCfg,
        p1Name: pvp.p1.name, p1Skin: pvp.p1.skin,
        p2Name: pvp.p2.name, p2Skin: pvp.p2.skin
      });
      renderOnlineLobbySlots();
      playSfx('ok');
      showToast(`🎮 ${pvp.p2.name} đã vào phòng! Bấm Bắt đầu để chiến!`);
    } else if (data.type === 'LOBBY_SYNC' && !pvp.isHost) {
      if (connTimeout) clearTimeout(connTimeout);
      pvp.inRoom = true;
      pvp.guestConnected = true;
      pvp.pin = String(data.pin || pvp.pin);
      pvp.roomCfg = Object.assign({}, pvp.roomCfg, data.cfg || {});
      pvp.onlineStyle = pvp.roomCfg.style;
      pvp.p1.name = String(data.p1Name || 'Chủ phòng').slice(0, 16);
      pvp.p1.skin = data.p1Skin || 'lofi_boy';
      pvp.p2.name = String(data.p2Name || pvp.p2.name).slice(0, 16);
      pvp.p2.skin = data.p2Skin || pvp.p2.skin;
      document.getElementById('pvpOnlineMenuGrid').style.display = 'none';
      document.getElementById('pvpOnlineWaitingLobby').style.display = 'flex';
      renderOnlineLobbySlots();
      playSfx('ok');
      showToast('✅ Đã kết nối vào phòng PIN ' + pvp.pin);
    } else if (data.type === 'SKIN_UPDATE') {
      if (data.role === 'p1') pvp.p1.skin = data.skin;
      else pvp.p2.skin = data.skin;
      renderOnlineLobbySlots();
    } else if (data.type === 'START_MATCH') {
      pvp.roomCfg = Object.assign({}, pvp.roomCfg, data.cfg || {});
      pvp.onlineStyle = pvp.roomCfg.style;
      if (Array.isArray(data.pool) && data.pool.length) pvp.pool = data.pool;
      beginMatchUI(data);
      if (pvp.onlineStyle === 'rush') dealPvpQuestion(2);
    } else if (data.type === 'RACE_Q') {
      receiveRaceQuestion(data);
    } else if (data.type === 'RACE_ANS' && pvp.isHost) {
      hostReceiveRaceAnswer(2, data.key, data.ms);
    } else if (data.type === 'RACE_RESULT') {
      applyRaceResult(data);
    } else if (data.type === 'RUSH_HIT') {
      applyRemoteRushHit(data);
    }
  });

  c.on('close', () => {
    if (pvp.inRoom) {
      showToast('⚠️ Đối thủ đã rời phòng hoặc mất kết nối.');
      if (pvp.isHost) {
        pvp.guestConnected = false;
        if (pvp.active) exitPvpMatch();
        renderOnlineLobbySlots();
      } else {
        leaveOnlinePvpRoom();
      }
    }
  });
}

/* ---------------- MATCH INITIALIZATION (ONLINE, SPLIT, BOT) ---------------- */
function startPvpMatch() {
  clearInterval(pvp.botTimer);
  clearInterval(pvp.raceTick);
  clearTimeout(pvp.raceResolveTimer);
  clearInterval(pvp.keepAlive);

  const pool = getPvpQuestionPool();
  if (!pool.length) { showToast('⚠️ Không có câu hỏi trắc nghiệm nào để thi đấu!'); return; }
  pvp.pool = pool;
  pvp.onlineStyle = 'rush';

  const p1Name = document.getElementById('pvpP1Name').value.trim() || 'ASTRA (P1)';
  const p2Name = document.getElementById('pvpP2Name').value.trim() || 'GALE (P2)';
  const p1Skin = document.getElementById('pvpP1SkinSelect').value || app.profile.equippedSkin || 'lofi_boy';
  const p2Skin = document.getElementById('pvpP2Skin').value || 'cyber_knight';

  beginMatchUI({
    cfg: { style: 'rush', maxHp: 1000, sec: 20, shuffle: true },
    p1Name, p1Skin, p2Name, p2Skin
  });

  dealPvpQuestion(1);
  dealPvpQuestion(2);
  if (pvp.mode === 'bot') startPvpBotLoop();
}

function beginMatchUI(init) {
  clearInterval(pvp.botTimer);
  clearInterval(pvp.raceTick);
  clearTimeout(pvp.raceResolveTimer);
  clearInterval(pvp.keepAlive);

  const cfg = init.cfg || { style: 'rush', maxHp: 1000, sec: 20, shuffle: true };
  const maxHp = cfg.maxHp || 1000;
  pvp.active = true;

  pvp.p1 = { name: init.p1Name, skin: init.p1Skin, hp: maxHp, maxHp, combo: 0, maxCombo: 0, block: false, right: 0, total: 0, q: null, opts: [], ansKey: 'A', locked: false };
  pvp.p2 = { name: init.p2Name, skin: init.p2Skin, hp: maxHp, maxHp, combo: 0, maxCombo: 0, block: false, right: 0, total: 0, q: null, opts: [], ansKey: 'A', locked: false };

  document.getElementById('pvpLobbyBox').style.display = 'none';
  document.getElementById('pvpMatchBox').style.display = 'block';
  document.getElementById('pvpVictoryBox').style.display = 'none';
  document.getElementById('pvpPanelsWrap').style.display = 'grid';
  document.getElementById('pvpRoundReveal').classList.remove('show');
  document.getElementById('pvpRaceBar').classList.toggle('show', pvp.mode === 'online' && pvp.onlineStyle === 'race');

  document.getElementById('pvpHudP1Name').textContent = pvp.p1.name;
  document.getElementById('pvpHudP2Name').textContent = pvp.p2.name;

  const s1 = SHOP_SKINS.find(s => s.id === pvp.p1.skin) || SHOP_SKINS[0];
  const s2 = SHOP_SKINS.find(s => s.id === pvp.p2.skin) || SHOP_SKINS[2];
  const frameObj = SHOP_FRAMES.find(f => f.id === app.profile.equippedFrame) || SHOP_FRAMES[0];

  document.getElementById('pvpP1SkillTag').textContent = `🔵 ${s1.skillName} • Super Art: ${s1.ultiName}`;
  document.getElementById('pvpP2SkillTag').textContent = `🔴 ${s2.skillName} • Super Art: ${s2.ultiName}`;

  if (!pvpArenaFx) pvpArenaFx = createArenaInstance('pvpPfxCanvas');
  pvpArenaFx.configure(pvp.p1.skin, pvp.p2.skin, false, frameObj.aura);
  pvpArenaFx.start();

  const modeLbl = pvp.mode === 'online'
    ? (pvp.onlineStyle === 'race' ? `🌐 Phòng PIN ${pvp.pin} • Đua tốc độ 1v1` : `🌐 Phòng PIN ${pvp.pin} • Liên hoàn tự do`)
    : (pvp.mode === 'bot' ? '🤖 Luyện Solo vs Bot AI' : '🖥️ 2 Người chung 1 máy (Split-Screen)');
  document.getElementById('pvpMatchModeLbl').textContent = modeLbl;

  if (pvp.mode === 'online') {
    document.getElementById('pvpPanelsWrap').style.gridTemplateColumns = '1fr';
    document.getElementById('pvpPanel1').style.display = pvp.isHost ? 'flex' : 'none';
    document.getElementById('pvpPanel2').style.display = pvp.isHost ? 'none' : 'flex';
    document.getElementById('pvpP1PanelBadge').textContent = `🔵 ${pvp.p1.name} (Bạn)`;
    document.getElementById('pvpP2PanelBadge').textContent = `🔴 ${pvp.p2.name} (Bạn)`;
  } else {
    document.getElementById('pvpPanelsWrap').style.gridTemplateColumns = '';
    document.getElementById('pvpPanel1').style.display = 'flex';
    document.getElementById('pvpPanel2').style.display = 'flex';
    document.getElementById('pvpP1PanelBadge').textContent = `🔵 ${pvp.p1.name} • Phím 1–4`;
    document.getElementById('pvpP2PanelBadge').textContent = pvp.mode === 'bot' ? '🤖 Bot AI đang suy nghĩ...' : `🔴 ${pvp.p2.name} • Phím 7–0`;
  }

  updatePvpHud();
}

/* ---------------- ONLINE RACE MODE (SHARED QUESTION, FASTEST CORRECT STRIKES) ---------------- */
function hostSendNextRaceQuestion() {
  if (!pvp.active || !pvp.isHost) return;
  pvp.raceRound++;
  const q = pvp.pool[(pvp.raceRound - 1) % pvp.pool.length];
  if (pvp.raceRound % pvp.pool.length === 1 && pvp.raceRound > 1) pvp.pool = shuffleArr(pvp.pool);

  const built = buildPvpOpts(q, pvp.roomCfg.shuffle);
  pvp.raceAnswers = {};
  const payload = {
    type: 'RACE_Q',
    round: pvp.raceRound,
    sec: pvp.roomCfg.sec || 20,
    question: q.question,
    opts: built.opts,
    ansKey: built.ansKey,
    explanation: q.explanation || ''
  };
  if (pvp.conn && pvp.conn.open) pvp.conn.send(payload);
  receiveRaceQuestion(payload);
}

function receiveRaceQuestion(data) {
  if (!pvp.active) return;
  clearInterval(pvp.raceTick);
  document.getElementById('pvpRoundReveal').classList.remove('show');

  pvp.raceQ = data;
  pvp.raceSec = data.sec || 20;
  pvp.raceStartMs = Date.now();

  const myNum = pvp.isHost ? 1 : 2;
  const st = myNum === 1 ? pvp.p1 : pvp.p2;
  st.opts = data.opts;
  st.ansKey = data.ansKey;
  st.locked = false;

  document.getElementById('pvpRaceRoundLbl').textContent = `⚔️ Lượt ${data.round} • Ai đúng nhanh hơn sẽ ra đòn!`;
  document.getElementById('pvpRaceStatusLbl').textContent = 'Chọn đáp án nhanh (phím 1–4 hoặc bấm)!';

  const panel = document.getElementById('pvpPanel' + myNum);
  panel.classList.remove('stunned');
  document.getElementById(`pvpP${myNum}QText`).textContent = data.question;
  document.getElementById(`pvpP${myNum}Opts`).innerHTML = data.opts.map((o, idx) => `
    <button id="pvpOpt_${myNum}_${o.key}" class="pvp-opt" onclick="submitRaceAnswer('${o.key}')">
      <span class="opt-key" style="width:24px;height:24px;font-size:11px;">${o.key}</span>
      <span style="flex:1;">${escapeHTML(o.text)}</span>
      <span class="kbd-hint">${idx + 1}</span>
    </button>`).join('');

  pvp.raceTick = setInterval(() => {
    const elapsed = (Date.now() - pvp.raceStartMs) / 1000;
    const left = Math.max(0, pvp.raceSec - elapsed);
    document.getElementById('pvpRaceSec').textContent = String(Math.ceil(left));
    document.getElementById('pvpRaceFill').style.width = `${(left / pvp.raceSec) * 100}%`;
    if (left <= 0) {
      clearInterval(pvp.raceTick);
      if (pvp.isHost) hostResolveRaceRound();
    }
  }, 100);
}

function submitRaceAnswer(chosenKey) {
  if (!pvp.active || !pvp.raceQ) return;
  const myNum = pvp.isHost ? 1 : 2;
  const st = myNum === 1 ? pvp.p1 : pvp.p2;
  if (st.locked) return;
  st.locked = true;

  const ms = Date.now() - pvp.raceStartMs;
  const btn = document.getElementById(`pvpOpt_${myNum}_${chosenKey}`);
  if (btn) btn.style.borderColor = 'var(--accent)';
  document.getElementById('pvpRaceStatusLbl').textContent = `✅ Đã khóa đáp án ${chosenKey} (${(ms / 1000).toFixed(1)}s) — Đang chờ đối thủ...`;

  if (pvp.isHost) hostReceiveRaceAnswer(1, chosenKey, ms);
  else if (pvp.conn && pvp.conn.open) pvp.conn.send({ type: 'RACE_ANS', key: chosenKey, ms });
}

function hostReceiveRaceAnswer(playerNum, key, ms) {
  if (!pvp.active || !pvp.raceQ || pvp.raceAnswers[playerNum]) return;
  pvp.raceAnswers[playerNum] = { key, ms: Number(ms) || 99999 };
  if (pvp.raceAnswers[1] && pvp.raceAnswers[2]) {
    clearInterval(pvp.raceTick);
    hostResolveRaceRound();
  }
}

function hostResolveRaceRound() {
  if (!pvp.active || !pvp.raceQ) return;
  const q = pvp.raceQ;
  const a1 = pvp.raceAnswers[1] || { key: null, ms: 99999 };
  const a2 = pvp.raceAnswers[2] || { key: null, ms: 99999 };
  const ok1 = a1.key === q.ansKey;
  const ok2 = a2.key === q.ansKey;

  pvp.p1.total++; pvp.p2.total++;
  if (ok1) { pvp.p1.right++; pvp.p1.combo++; pvp.p1.maxCombo = Math.max(pvp.p1.maxCombo, pvp.p1.combo); if (pvp.p1.combo === 3) pvp.p1.block = true; }
  else pvp.p1.combo = 0;

  if (ok2) { pvp.p2.right++; pvp.p2.combo++; pvp.p2.maxCombo = Math.max(pvp.p2.maxCombo, pvp.p2.combo); if (pvp.p2.combo === 3) pvp.p2.block = true; }
  else pvp.p2.combo = 0;

  const events = [];
  const computeHit = (attNum, att, def, isFastest) => {
    const isUlti = att.combo > 0 && att.combo % 5 === 0;
    let dmg = isUlti ? 280 : (isFastest ? 170 : 90);
    let blocked = false;
    if (def.block && !isUlti) {
      blocked = true; def.block = false; dmg = 0;
    } else {
      if (isUlti) def.block = false;
      def.hp = Math.max(0, def.hp - dmg);
    }
    events.push({ attNum, dmg, isUlti, blocked, combo: att.combo });
  };

  let summary = '';
  if (ok1 && ok2) {
    if (a1.ms <= a2.ms) {
      computeHit(1, pvp.p1, pvp.p2, true);
      if (pvp.p2.hp > 0) computeHit(2, pvp.p2, pvp.p1, false);
      summary = `⚡ ${pvp.p1.name} nhanh hơn (${(a1.ms / 1000).toFixed(1)}s vs ${(a2.ms / 1000).toFixed(1)}s) và chiếm ưu thế ra đòn!`;
    } else {
      computeHit(2, pvp.p2, pvp.p1, true);
      if (pvp.p1.hp > 0) computeHit(1, pvp.p1, pvp.p2, false);
      summary = `⚡ ${pvp.p2.name} nhanh hơn (${(a2.ms / 1000).toFixed(1)}s vs ${(a1.ms / 1000).toFixed(1)}s) và chiếm ưu thế ra đòn!`;
    }
  } else if (ok1) {
    computeHit(1, pvp.p1, pvp.p2, true);
    summary = `⚔️ ${pvp.p1.name} trả lời chính xác và tung đòn đánh vào ${pvp.p2.name}!`;
  } else if (ok2) {
    computeHit(2, pvp.p2, pvp.p1, true);
    summary = `⚔️ ${pvp.p2.name} trả lời chính xác và tung đòn đánh vào ${pvp.p1.name}!`;
  } else {
    summary = '💨 Cả hai đều chưa chính xác ở lượt này — Không ai mất máu!';
  }

  const resPayload = {
    type: 'RACE_RESULT',
    ansKey: q.ansKey,
    explanation: q.explanation,
    summary,
    events,
    p1: { hp: pvp.p1.hp, combo: pvp.p1.combo, maxCombo: pvp.p1.maxCombo, block: pvp.p1.block, right: pvp.p1.right, total: pvp.p1.total },
    p2: { hp: pvp.p2.hp, combo: pvp.p2.combo, maxCombo: pvp.p2.maxCombo, block: pvp.p2.block, right: pvp.p2.right, total: pvp.p2.total }
  };

  if (pvp.conn && pvp.conn.open) pvp.conn.send(resPayload);
  applyRaceResult(resPayload);
}

function applyRaceResult(data) {
  clearInterval(pvp.raceTick);
  Object.assign(pvp.p1, data.p1);
  Object.assign(pvp.p2, data.p2);

  // Highlight correct answer on local panel
  const myNum = pvp.isHost ? 1 : 2;
  const st = myNum === 1 ? pvp.p1 : pvp.p2;
  st.opts.forEach(o => {
    const b = document.getElementById(`pvpOpt_${myNum}_${o.key}`);
    if (!b) return;
    b.disabled = true;
    if (o.key === data.ansKey) b.classList.add('ok');
  });

  // Play combat animations sequentially if both struck
  (data.events || []).forEach((ev, idx) => {
    setTimeout(() => animatePvpStrike(ev.attNum, ev.dmg, ev.isUlti, ev.blocked, ev.combo), idx * 480);
  });

  updatePvpHud();

  const rev = document.getElementById('pvpRoundReveal');
  document.getElementById('pvpRevealTitle').textContent = data.summary || `Đáp án đúng: ${data.ansKey}`;
  document.getElementById('pvpRevealDetail').textContent = `Đáp án: ${data.ansKey}` + (data.explanation ? ` • ${data.explanation}` : '');
  rev.classList.add('show');

  if (pvp.p1.hp <= 0 || pvp.p2.hp <= 0) {
    const winNum = pvp.p1.hp <= 0 ? 2 : 1;
    pvp.raceResolveTimer = setTimeout(() => endPvpMatch(winNum), 1100);
  } else if (pvp.isHost) {
    pvp.raceResolveTimer = setTimeout(() => hostSendNextRaceQuestion(), 2400);
  }
}

/* ---------------- CONTINUOUS RUSH / SPLIT-SCREEN / BOT MODE (VIDEO STYLE) ---------------- */
function dealPvpQuestion(playerNum) {
  if (!pvp.active) return;
  const st = playerNum === 1 ? pvp.p1 : pvp.p2;
  const q = pvp.pool[Math.floor(Math.random() * pvp.pool.length)];
  const built = buildPvpOpts(q, true);
  st.q = q;
  st.opts = built.opts;
  st.ansKey = built.ansKey;
  st.locked = false;

  const panel = document.getElementById('pvpPanel' + playerNum);
  panel.classList.remove('stunned');
  document.getElementById(`pvpP${playerNum}QText`).textContent = q.question;

  const keyHints = (pvp.mode === 'online' || playerNum === 1) ? ['1', '2', '3', '4'] : ['7', '8', '9', '0'];
  const isBotPanel = (playerNum === 2 && pvp.mode === 'bot');

  const optsBox = document.getElementById(`pvpP${playerNum}Opts`);
  optsBox.innerHTML = st.opts.map((o, idx) => `
    <button id="pvpOpt_${playerNum}_${o.key}" class="pvp-opt" ${isBotPanel ? 'disabled' : ''} onclick="submitPvpAnswer(${playerNum}, '${o.key}')">
      <span class="opt-key" style="width:24px;height:24px;font-size:11px;">${o.key}</span>
      <span style="flex:1;">${escapeHTML(o.text)}</span>
      ${!isBotPanel ? `<span class="kbd-hint">${keyHints[idx]}</span>` : ''}
    </button>`).join('');
}

function submitPvpAnswer(playerNum, chosenKey) {
  if (!pvp.active) return;
  if (pvp.mode === 'online' && pvp.onlineStyle === 'race') {
    submitRaceAnswer(chosenKey);
    return;
  }
  const attacker = playerNum === 1 ? pvp.p1 : pvp.p2;
  const defender = playerNum === 1 ? pvp.p2 : pvp.p1;
  if (attacker.locked) return;
  attacker.locked = true;
  attacker.total++;

  const isCorrect = chosenKey === attacker.ansKey;
  const btn = document.getElementById(`pvpOpt_${playerNum}_${chosenKey}`);
  if (btn) btn.classList.add(isCorrect ? 'ok' : 'bad');

  if (isCorrect) {
    attacker.right++;
    attacker.combo++;
    if (attacker.combo > attacker.maxCombo) attacker.maxCombo = attacker.combo;

    if (attacker.combo === 3) {
      attacker.block = true;
      showPvpBlockBanner(`🛡️ ${attacker.name}: KÍCH HOẠT BLOCK (CHẶN 1 ĐÒN)`);
    }

    const isUlti = attacker.combo > 0 && attacker.combo % 5 === 0;
    let dmg = isUlti ? 260 : (110 + Math.min(50, (attacker.combo - 1) * 15));
    let blocked = false;

    if (defender.block && !isUlti) {
      blocked = true;
      defender.block = false;
      dmg = 0;
    } else {
      if (isUlti) defender.block = false;
      defender.hp = Math.max(0, defender.hp - dmg);
    }

    if (pvp.mode === 'online' && pvp.conn && pvp.conn.open) {
      pvp.conn.send({
        type: 'RUSH_HIT', playerNum, dmg, isUlti, blocked,
        combo: attacker.combo, attBlock: attacker.block,
        defHp: defender.hp, defBlock: defender.block
      });
    }

    animatePvpStrike(playerNum, dmg, isUlti, blocked, attacker.combo);
    updatePvpHud();

    if (defender.hp <= 0) {
      setTimeout(() => endPvpMatch(playerNum), 750);
      return;
    }
    setTimeout(() => dealPvpQuestion(playerNum), 380);
  } else {
    attacker.combo = 0;
    playSfx('bad');
    updatePvpHud();
    const panel = document.getElementById('pvpPanel' + playerNum);
    panel.classList.add('stunned');
    setTimeout(() => { if (pvp.active) dealPvpQuestion(playerNum); }, 1100);
  }
}

function applyRemoteRushHit(data) {
  if (!pvp.active) return;
  const att = data.playerNum === 1 ? pvp.p1 : pvp.p2;
  const def = data.playerNum === 1 ? pvp.p2 : pvp.p1;
  att.combo = data.combo;
  att.block = data.attBlock;
  def.hp = data.defHp;
  def.block = data.defBlock;
  animatePvpStrike(data.playerNum, data.dmg, data.isUlti, data.blocked, data.combo);
  updatePvpHud();
  if (def.hp <= 0) setTimeout(() => endPvpMatch(data.playerNum), 750);
}

function animatePvpStrike(attackerNum, dmg, isUlti, blocked, combo) {
  const hitBanner = document.getElementById('pvpHitBanner');
  const attObj = attackerNum === 1 ? pvp.p1 : pvp.p2;
  const sk = SHOP_SKINS.find(s => s.id === attObj.skin) || SHOP_SKINS[0];

  if (pvpArenaFx) {
    pvpArenaFx.left.shield = pvp.p1.block;
    pvpArenaFx.right.shield = pvp.p2.block;
    pvpArenaFx.triggerAttack(attackerNum === 1 ? 'left' : 'right', { isUlti, blocked, dmg });
  }

  if (blocked) showPvpBlockBanner('🛡️ BLOCKED! ĐÃ CHẶN ĐÒN TẤN CÔNG!');

  hitBanner.textContent = blocked ? '🛡️ BLOCKED!' : (isUlti ? `⚡ ${sk.ultiName}!` : `${combo} HIT!`);
  hitBanner.style.color = blocked ? '#38bdf8' : (isUlti ? '#ec4899' : '#fbbf24');
  hitBanner.classList.add('show');

  if (isUlti) {
    triggerUltiCutin(sk.ultiName, `⚡ SUPER ART / LIMIT BREAK • ${attObj.name.toUpperCase()} ⚡`, sk.ultiDesc || `Chuỗi ${combo} HIT — Sát thương chí mạng!`);
    playSfx('ulti');
  } else {
    playSfx('ok');
  }

  clearTimeout(hitBanner._t);
  hitBanner._t = setTimeout(() => hitBanner.classList.remove('show'), 560);
}

function updatePvpHud() {
  [1, 2].forEach(n => {
    const s = n === 1 ? pvp.p1 : pvp.p2;
    document.getElementById(`pvpP${n}HpFill`).style.width = `${Math.max(0, (s.hp / s.maxHp) * 100)}%`;
    document.getElementById(`pvpP${n}HpText`).textContent = `${s.hp} / ${s.maxHp} HP`;
    document.getElementById(`pvpP${n}UltiText`).textContent = `${s.combo % 5}/5`;
    document.getElementById(`pvpP${n}Block`).classList.toggle('active', !!s.block);
    document.getElementById(`pvpP${n}Stats`).textContent = `Đúng: ${s.right} • Chuỗi: ${s.combo}`;
  });
  if (pvpArenaFx) {
    pvpArenaFx.left.shield = pvp.p1.block;
    pvpArenaFx.right.shield = pvp.p2.block;
  }
}

function startPvpBotLoop() {
  clearInterval(pvp.botTimer);
  const diff = document.getElementById('pvpBotDiff').value;
  const delay = diff === 'hard' ? 3500 : (diff === 'easy' ? 8000 : 5500);
  const accRate = diff === 'hard' ? 0.88 : (diff === 'easy' ? 0.65 : 0.78);

  pvp.botTimer = setInterval(() => {
    if (!pvp.active || pvp.mode !== 'bot') { clearInterval(pvp.botTimer); return; }
    if (pvp.p2.locked) return;
    const rightOpt = pvp.p2.ansKey;
    const wrongOpts = pvp.p2.opts.filter(o => o.key !== rightOpt);
    const pick = (Math.random() < accRate || !wrongOpts.length) ? rightOpt : wrongOpts[0].key;
    submitPvpAnswer(2, pick);
  }, delay);
}

function endPvpMatch(winnerNum) {
  pvp.active = false;
  clearInterval(pvp.botTimer);
  clearInterval(pvp.raceTick);
  clearTimeout(pvp.raceResolveTimer);
  clearInterval(pvp.keepAlive);
  playSfx('ulti');

  const winObj = winnerNum === 1 ? pvp.p1 : pvp.p2;
  const sk = SHOP_SKINS.find(s => s.id === winObj.skin) || SHOP_SKINS[0];
  const acc = winObj.total ? Math.round((winObj.right / winObj.total) * 100) : 100;

  document.getElementById('pvpPanelsWrap').style.display = 'none';
  document.getElementById('pvpRaceBar').classList.remove('show');
  document.getElementById('pvpRoundReveal').classList.remove('show');
  document.getElementById('pvpVictoryBox').style.display = 'block';
  document.getElementById('pvpWinnerTitle').textContent = `🏆 VICTORY — ${winObj.name.toUpperCase()} (${sk.name})`;
  document.getElementById('pvpWinnerStats').textContent = `Độ chính xác: ${acc}% • Chuỗi cao nhất: ${winObj.maxCombo} HIT • Thưởng +40 Xu & +30 XP!`;

  const rematchBtn = document.getElementById('btnPvpRematch');
  if (rematchBtn) {
    rematchBtn.style.display = (pvp.mode === 'online' && !pvp.isHost) ? 'none' : 'inline-flex';
  }

  app.profile.coins += 40;
  app.profile.xp += 30;
  saveApp();
  refreshTopAndSidebar();
}

function rematchPvp() {
  if (pvp.mode === 'online') {
    if (pvp.isHost) hostStartOnlineMatch();
    else showToast('⏳ Chờ chủ phòng bấm Tái đấu...');
  } else {
    startPvpMatch();
  }
}

function exitPvpMatch() {
  pvp.active = false;
  clearInterval(pvp.botTimer);
  clearInterval(pvp.raceTick);
  clearTimeout(pvp.raceResolveTimer);
  clearInterval(pvp.keepAlive);
  if (pvpArenaFx) pvpArenaFx.stop();
  document.getElementById('pvpMatchBox').style.display = 'none';
  document.getElementById('pvpLobbyBox').style.display = 'flex';
  if (pvp.mode === 'online' && pvp.inRoom) renderOnlineLobbySlots();
}

/* =========================================================================
   7. ÔN TẬP QUIZ (SM-2 CHUẨN)
   ========================================================================= */
let pMode = 'due', pDeck = [], pIdx = 0, pAnswered = false, pOpts = [], pCorrectKey = 'A', currentPracticeQ = null;

function setPracticeMode(m) {
  pMode = m;
  ['due', 'all', 'wrong', 'star'].forEach(k => document.getElementById('pTab-' + k).classList.toggle('active', k === m));
  initPractice();
}

function toggleShuffleOpts() {
  app.settings.shuffleOpts = !app.settings.shuffleOpts;
  saveApp();
  document.getElementById('btnShuffleOpts').textContent = `🔀 Trộn ABCD: ${app.settings.shuffleOpts ? 'BẬT' : 'TẮT'}`;
  if (!pAnswered && pDeck.length) renderPracticeQ();
}

function initPractice() {
  document.getElementById('btnShuffleOpts').textContent = `🔀 Trộn ABCD: ${app.settings.shuffleOpts ? 'BẬT' : 'TẮT'}`;
  const qs = getSub().questions.filter(q => q.kind !== 'theory' && q.options && q.answer);
  if (pMode === 'due') pDeck = qs.filter(q => isDue(q.id));
  else if (pMode === 'wrong') pDeck = qs.filter(q => (getSrs(q.id).wrong || 0) > 0);
  else if (pMode === 'star') pDeck = qs.filter(q => q.starred);
  else pDeck = qs.slice();

  pIdx = 0;
  if (!pDeck.length) {
    document.getElementById('practiceBody').style.display = 'none';
    document.getElementById('practiceEmpty').style.display = 'block';
    document.getElementById('pCounter').textContent = '0 / 0';
    return;
  }
  document.getElementById('practiceBody').style.display = 'block';
  document.getElementById('practiceEmpty').style.display = 'none';
  renderPracticeQ();
}

function renderPracticeQ() {
  const q = pDeck[pIdx];
  currentPracticeQ = q;
  pAnswered = false;
  const srs = getSrs(q.id);

  document.getElementById('pCounter').textContent = `${pIdx + 1} / ${pDeck.length}`;
  document.getElementById('pTopicBadge').textContent = q.topic || 'Kiến thức chung';
  document.getElementById('pSrsBadge').textContent = srs.interval ? `SM-2: ${srs.interval} ngày` : 'SM-2: Mới';
  document.getElementById('pQuestionText').textContent = q.question;
  document.getElementById('btnPStar').textContent = q.starred ? '⭐' : '☆';
  document.getElementById('btnP5050').disabled = false;
  document.getElementById('pFeedback').className = 'feedback-panel';

  const keys = ['A', 'B', 'C', 'D'].filter(k => q.options[k]);
  let entries = keys.map(k => ({ orig: k, text: q.options[k] }));
  if (app.settings.shuffleOpts) entries = shuffleArr(entries);
  const letters = ['A', 'B', 'C', 'D'];
  pOpts = entries.map((e, i) => ({ key: letters[i], orig: e.orig, text: e.text }));
  pCorrectKey = (pOpts.find(x => x.orig === q.answer) || pOpts[0]).key;

  const grid = document.getElementById('pOptionsGrid');
  grid.innerHTML = '';
  pOpts.forEach(o => {
    const b = document.createElement('button');
    b.id = 'pOpt_' + o.key;
    b.className = 'opt-btn';
    b.innerHTML = `<span class="opt-key">${o.key}</span><span>${escapeHTML(o.text)}</span>`;
    b.onclick = () => selectPracticeOpt(o.key);
    grid.appendChild(b);
  });
}

function selectPracticeOpt(key) {
  if (pAnswered) return;
  pAnswered = true;
  const q = pDeck[pIdx];
  const ok = key === pCorrectKey;

  pOpts.forEach(o => {
    const b = document.getElementById('pOpt_' + o.key);
    if (!b) return;
    b.disabled = true;
    if (o.key === pCorrectKey) b.classList.add('correct');
    else if (o.key === key) b.classList.add('wrong');
    else b.classList.add('dimmed');
  });

  const nextLbl = applySM2(q.id, ok, ok ? 'certain' : 'guess');
  logAnswer(ok, ok ? 8 : 0, ok ? 10 : 0);
  playSfx(ok ? 'ok' : 'bad');

  const fb = document.getElementById('pFeedback');
  fb.className = 'feedback-panel show ' + (ok ? 'ok' : 'bad');
  document.getElementById('pFeedbackTitle').textContent = ok ? '✅ Chính xác! (+8 Xu)' : `❌ Chưa đúng! Đáp án đúng là ${pCorrectKey}`;
  document.getElementById('pSrsNext').textContent = '📅 ' + nextLbl;
  document.getElementById('pFeedbackExp').textContent = q.explanation || `Đáp án đúng là phương án ${pCorrectKey}.`;
  document.getElementById('pNoteInput').value = q.note || '';
}

function overrideSM2(conf) {
  if (!currentPracticeQ) return;
  const lbl = applySM2(currentPracticeQ.id, true, conf);
  saveApp(); refreshTopAndSidebar();
  document.getElementById('pSrsNext').textContent = '📅 ' + lbl;
  showToast('📅 Đã cập nhật lịch ôn SM-2: ' + lbl);
}

function savePracticeNote() {
  if (!currentPracticeQ) return;
  currentPracticeQ.note = document.getElementById('pNoteInput').value.trim();
  saveApp(); showToast('💾 Đã lưu ghi chú riêng!');
}

function togglePracticeStar() {
  if (!currentPracticeQ) return;
  currentPracticeQ.starred = !currentPracticeQ.starred;
  document.getElementById('btnPStar').textContent = currentPracticeQ.starred ? '⭐' : '☆';
  saveApp();
}

function usePractice5050() {
  if (pAnswered) return;
  shuffleArr(pOpts.filter(o => o.key !== pCorrectKey)).slice(0, 2).forEach(o => {
    const b = document.getElementById('pOpt_' + o.key);
    if (b) { b.disabled = true; b.classList.add('dimmed'); }
  });
  document.getElementById('btnP5050').disabled = true;
}

function movePractice(delta) {
  if (!pDeck.length) return;
  pIdx = (pIdx + delta + pDeck.length) % pDeck.length;
  renderPracticeQ();
}

/* =========================================================================
   8. LÝ THUYẾT (ACTIVE RECALL & SỔ TAY)
   ========================================================================= */
let thMode = 'recall', thDeck = [], thIdx = 0;

function setTheoryMode(m) {
  thMode = m;
  document.getElementById('thMode-recall').classList.toggle('active', m === 'recall');
  document.getElementById('thMode-book').classList.toggle('active', m === 'book');
  renderTheory();
}

function initTheory() {
  thDeck = getSub().questions.filter(q => q.kind === 'theory');
  thIdx = 0;
  renderTheory();
}

function renderTheory() {
  const rBox = document.getElementById('theoryRecallBox');
  const bBox = document.getElementById('theoryBookBox');
  const eBox = document.getElementById('theoryEmpty');

  if (!thDeck.length) {
    rBox.style.display = 'none'; bBox.style.display = 'none'; eBox.style.display = 'block';
    return;
  }
  eBox.style.display = 'none';
  if (thMode === 'book') {
    rBox.style.display = 'none'; bBox.style.display = 'flex';
    bBox.innerHTML = thDeck.map((q, i) => `
      <div class="card-sm" style="background:var(--card-inner);border:1px solid var(--glass-border);">
        <div style="font-weight:800;font-size:14.5px;margin-bottom:6px;color:var(--accent);">Câu ${i + 1}: ${escapeHTML(q.question)}</div>
        <div style="font-size:13.5px;line-height:1.6;">${escapeHTML(q.theoryAnswer || q.explanation).replace(/\n/g, '<br>')}</div>
      </div>`).join('');
  } else {
    bBox.style.display = 'none'; rBox.style.display = 'block';
    const q = thDeck[thIdx];
    document.getElementById('thTopic').textContent = q.topic || 'Lý thuyết';
    document.getElementById('thCounter').textContent = `${thIdx + 1} / ${thDeck.length}`;
    document.getElementById('thQuestion').textContent = q.question;
    document.getElementById('thDraft').value = '';
    document.getElementById('thDraftWrap').style.display = 'block';
    document.getElementById('thAnswerWrap').style.display = 'none';
  }
}

function revealTheory() {
  const q = thDeck[thIdx];
  const draft = document.getElementById('thDraft').value.trim();
  document.getElementById('thDraftWrap').style.display = 'none';
  document.getElementById('thAnswerWrap').style.display = 'block';
  document.getElementById('thUserCompare').textContent = draft || '(Bạn chưa gõ nháp)';
  document.getElementById('thStandardAns').innerHTML = escapeHTML(q.theoryAnswer || q.explanation).replace(/\n/g, '<br>');
}

function gradeTheory(ok, conf) {
  const q = thDeck[thIdx];
  const msg = applySM2(q.id, ok, conf);
  logAnswer(ok, ok && conf === 'certain' ? 10 : 0, ok ? 12 : 0);
  playSfx(ok ? 'ok' : 'bad');
  showToast('📅 SM-2: ' + msg);
  moveTheory(1);
}

function moveTheory(d) {
  if (!thDeck.length) return;
  thIdx = (thIdx + d + thDeck.length) % thDeck.length;
  renderTheory();
}

/* =========================================================================
   9. FLASHCARD 3D
   ========================================================================= */
let fcFilter = 'all', fcDeck = [], fcIdx = 0;

function setFcFilter(f) {
  fcFilter = f;
  ['all', 'theory', 'star'].forEach(k => document.getElementById('fcTab-' + k).classList.toggle('active', k === f));
  initFlashcards();
}

function initFlashcards() {
  let qs = getSub().questions.slice();
  if (fcFilter === 'theory') qs = qs.filter(q => q.kind === 'theory');
  else if (fcFilter === 'star') qs = qs.filter(q => q.starred);
  fcDeck = qs; fcIdx = 0;
  renderFc();
}

function shuffleFc() { fcDeck = shuffleArr(fcDeck); fcIdx = 0; renderFc(); showToast('🔀 Đã trộn thẻ!'); }

function renderFc() {
  document.getElementById('fcInner').classList.remove('flipped');
  if (!fcDeck.length) {
    document.getElementById('fcCounter').textContent = '0 / 0';
    document.getElementById('fcFront').textContent = 'Chưa có thẻ nào trong bộ lọc này.';
    document.getElementById('fcBackAns').textContent = '';
    document.getElementById('fcBackExp').textContent = '';
    return;
  }
  const q = fcDeck[fcIdx];
  document.getElementById('fcCounter').textContent = `${fcIdx + 1} / ${fcDeck.length}`;
  document.getElementById('fcFront').textContent = q.question;
  const ans = q.kind === 'theory' ? (q.theoryAnswer || '') : `${q.answer}. ${q.options?.[q.answer] || ''}`;
  document.getElementById('fcBackAns').textContent = ans;
  document.getElementById('fcBackExp').textContent = q.explanation || '';
}

function flipFc() { document.getElementById('fcInner').classList.toggle('flipped'); }
function moveFc(d) { if (!fcDeck.length) return; fcIdx = (fcIdx + d + fcDeck.length) % fcDeck.length; renderFc(); }
function rateFc(ok) {
  if (!fcDeck.length) return;
  applySM2(fcDeck[fcIdx].id, ok, ok ? 'certain' : 'guess');
  logAnswer(ok, ok ? 5 : 0, ok ? 8 : 0);
  playSfx(ok ? 'ok' : 'bad');
  moveFc(1);
}

/* =========================================================================
   10. THI THỬ (MOCK EXAM)
   ========================================================================= */
let curExam = null, exInterval = null;

function switchExamTab(tab) {
  ['setup', 'taking', 'history'].forEach(t => document.getElementById('exTab-' + t).classList.toggle('active', t === tab));
  document.getElementById('examSetupBox').style.display = tab === 'setup' ? 'flex' : 'none';
  document.getElementById('examTakingBox').style.display = tab === 'taking' ? 'block' : 'none';
  document.getElementById('examHistoryBox').style.display = tab === 'history' ? 'flex' : 'none';
  if (tab === 'history') renderExamHistory();
}

function startExam() {
  const allSubs = document.getElementById('exAllSubs').checked;
  let pool = [];
  (allSubs ? app.subjects : [getSub()]).forEach(s => {
    s.questions.filter(q => q.kind !== 'theory' && q.options && q.answer).forEach(q => pool.push(q));
  });
  if (!pool.length) { showToast('⚠️ Không có câu hỏi trắc nghiệm nào!'); return; }
  const cnt = Math.min(pool.length, Math.max(1, parseInt(document.getElementById('exCount').value, 10) || 10));
  const mins = Math.max(0, parseInt(document.getElementById('exMins').value, 10) || 0);

  curExam = {
    name: document.getElementById('exName').value.trim() || 'Bài Thi Thử',
    questions: shuffleArr(pool).slice(0, cnt),
    answers: {},
    submitted: false,
    secLeft: mins * 60,
    unlimited: mins === 0
  };

  document.getElementById('examResultBanner').style.display = 'none';
  document.getElementById('btnSubmitExam').style.display = 'inline-flex';
  switchExamTab('taking');
  renderExamQuestions();

  clearInterval(exInterval);
  const clock = document.getElementById('examClockBadge');
  if (curExam.unlimited) {
    clock.style.display = 'inline-flex'; clock.textContent = '⏱ Không giới hạn';
  } else {
    clock.style.display = 'inline-flex';
    const tick = () => {
      const m = String(Math.floor(curExam.secLeft / 60)).padStart(2, '0');
      const s = String(curExam.secLeft % 60).padStart(2, '0');
      clock.textContent = `⏱ ${m}:${s}`;
      if (curExam.secLeft <= 0) { clearInterval(exInterval); submitExam(); }
      curExam.secLeft--;
    };
    tick();
    exInterval = setInterval(tick, 1000);
  }
}

function renderExamQuestions() {
  const box = document.getElementById('examQuestionsList');
  box.innerHTML = curExam.questions.map((q, idx) => `
    <div class="q-box">
      <div style="font-weight:800;font-size:14.5px;margin-bottom:10px;">Câu ${idx + 1}: ${escapeHTML(q.question)}</div>
      <div class="options-grid">
        ${['A', 'B', 'C', 'D'].filter(k => q.options[k]).map(k => {
          const chosen = curExam.answers[idx] === k;
          let cls = 'opt-btn';
          if (curExam.submitted) {
            if (k === q.answer) cls += ' correct';
            else if (chosen) cls += ' wrong';
          } else if (chosen) {
            cls += ' correct';
          }
          return `<button class="${cls}" ${curExam.submitted ? 'disabled' : ''} onclick="pickExamOpt(${idx}, '${k}')">
            <span class="opt-key">${k}</span><span>${escapeHTML(q.options[k])}</span>
          </button>`;
        }).join('')}
      </div>
      ${curExam.submitted ? `<div class="subtext" style="margin-top:8px;color:var(--text-main);">💡 <b>Giải thích:</b> ${escapeHTML(q.explanation || 'Đáp án đúng: ' + q.answer)}</div>` : ''}
    </div>`).join('');
}

function pickExamOpt(idx, k) {
  if (!curExam || curExam.submitted) return;
  curExam.answers[idx] = k;
  renderExamQuestions();
}

function submitExam() {
  if (!curExam || curExam.submitted) return;
  clearInterval(exInterval);
  curExam.submitted = true;
  let right = 0;
  curExam.questions.forEach((q, i) => {
    const ok = curExam.answers[i] === q.answer;
    if (ok) right++;
    applySM2(q.id, ok, ok ? 'certain' : 'guess');
  });
  const score10 = ((right / curExam.questions.length) * 10).toFixed(2);
  const reward = right * 5;
  app.profile.coins += reward;
  app.examHistory.unshift({ name: curExam.name, score10, right, total: curExam.questions.length, date: new Date().toLocaleString('vi-VN') });
  if (app.examHistory.length > 30) app.examHistory.pop();
  saveApp(); refreshTopAndSidebar();

  document.getElementById('exResScore').textContent = `${score10} / 10`;
  document.getElementById('exResMeta').textContent = `Đúng ${right}/${curExam.questions.length} câu • Thưởng +${reward} Xu`;
  document.getElementById('examResultBanner').style.display = 'block';
  document.getElementById('btnSubmitExam').style.display = 'none';
  renderExamQuestions();
  playSfx('ulti');
}

function renderExamHistory() {
  document.getElementById('exHistCnt').textContent = app.examHistory.length;
  const box = document.getElementById('examHistoryBox');
  if (!app.examHistory.length) {
    box.innerHTML = '<div class="subtext" style="text-align:center;padding:28px;">Chưa có lịch sử bài thi nào.</div>';
    return;
  }
  box.innerHTML = app.examHistory.map(h => `
    <div class="card-sm" style="background:var(--card-inner);border:1px solid var(--glass-border);display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-weight:800;font-size:14px;">${escapeHTML(h.name)}</div>
        <div class="subtext">${h.date} • Đúng ${h.right}/${h.total}</div>
      </div>
      <div style="font-size:18px;font-weight:900;color:var(--accent);">${h.score10} đ</div>
    </div>`).join('');
}

/* =========================================================================
   11. NGÂN HÀNG ĐỀ (IMPORT .DOCX/.TXT, LIST, SUBJECTS, JSON BACKUP)
   ========================================================================= */
let impKind = 'quiz';

function switchBankTab(t) {
  ['import', 'list', 'subjects', 'backup'].forEach(k => document.getElementById('bkTab-' + k).classList.toggle('active', k === t));
  document.getElementById('bankImportBox').style.display = t === 'import' ? 'flex' : 'none';
  document.getElementById('bankListBox').style.display = t === 'list' ? 'flex' : 'none';
  document.getElementById('bankSubjectsBox').style.display = t === 'subjects' ? 'flex' : 'none';
  document.getElementById('bankBackupBox').style.display = t === 'backup' ? 'flex' : 'none';
  if (t === 'list') renderBankList();
  if (t === 'subjects') renderSubjectManage();
}

function setImportKind(k) {
  impKind = k;
  document.getElementById('impKind-quiz').classList.toggle('active', k === 'quiz');
  document.getElementById('impKind-theory').classList.toggle('active', k === 'theory');
}

function fillSampleImport() {
  document.getElementById('importTextarea').value = impKind === 'quiz'
    ? `Câu 1. HTML là viết tắt của cụm từ nào?\nA. Hyper Text Markup Language\nB. High Tech Modern Language\nC. Hyperlinks Text Mode Language\nD. Home Tool Markup Language\nĐáp án: A\nGiải thích: HTML dùng để xây dựng cấu trúc trang web.`
    : `Câu hỏi 1: Giao thức HTTP hoạt động ở tầng nào?\nLời giải: HTTP hoạt động ở tầng Ứng dụng (Application Layer) trong mô hình TCP/IP và OSI, sử dụng cổng mặc định 80.`;
}

function handleImportFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  if (f.name.toLowerCase().endsWith('.txt')) {
    const r = new FileReader();
    r.onload = ev => { document.getElementById('importTextarea').value = ev.target.result; showToast('✅ Đã đọc file .txt'); };
    r.readAsText(f);
  } else if (typeof mammoth !== 'undefined') {
    const r = new FileReader();
    r.onload = ev => {
      mammoth.extractRawText({ arrayBuffer: ev.target.result })
        .then(res => { document.getElementById('importTextarea').value = res.value; showToast('✅ Đã trích xuất nội dung .docx'); })
        .catch(() => showToast('❌ Không đọc được file .docx này'));
    };
    r.readAsArrayBuffer(f);
  } else {
    showToast('⚠️ Đọc .docx cần có mạng lần đầu, bạn có thể dùng file .txt!');
  }
  e.target.value = '';
}

function processImportText() {
  const raw = document.getElementById('importTextarea').value.trim();
  if (!raw) { showToast('⚠️ Hãy dán nội dung hoặc tải file trước!'); return; }
  const sub = getSub();
  let added = 0;

  if (impKind === 'quiz') {
    const blocks = raw.split(/(?=^(?:Câu|Question)\s*\d+[\.\:\)])/im).map(b => b.trim()).filter(Boolean);
    blocks.forEach(b => {
      const lines = b.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      let qText = lines[0].replace(/^(?:Câu|Question)\s*\d+[\.\:\)]\s*/i, '');
      const opts = {}; let ans = '', exp = '';
      for (let i = 1; i < lines.length; i++) {
        const l = lines[i];
        const mOpt = l.match(/^([A-D])[\.\:\)]\s*(.+)$/i);
        const mAns = l.match(/^(?:Đáp án|Answer)\s*[:\-]?\s*([A-D])/i);
        const mExp = l.match(/^(?:Giải thích|Note|Ghi chú)\s*[:\-]?\s*(.+)$/i);
        if (mOpt) opts[mOpt[1].toUpperCase()] = mOpt[2].trim();
        else if (mAns) ans = mAns[1].toUpperCase();
        else if (mExp) exp = mExp[1].trim();
        else if (!Object.keys(opts).length) qText += ' ' + l;
      }
      if (qText && ans && opts[ans]) {
        sub.questions.push({ id: 'q_' + Date.now() + '_' + added, kind: 'quiz', topic: 'Tự nạp', question: qText, options: opts, answer: ans, explanation: exp, starred: false, note: '' });
        added++;
      }
    });
  } else {
    const blocks = raw.split(/(?=^(?:Câu hỏi|Câu)\s*\d*[\.\:\)])/im).map(b => b.trim()).filter(Boolean);
    blocks.forEach(b => {
      const m = b.match(/^(?:Câu hỏi|Câu)\s*\d*[\.\:\)]?\s*([\s\S]+?)(?:Lời giải|Đáp án)\s*[:\-]\s*([\s\S]+)$/i);
      if (m) {
        sub.questions.push({ id: 'th_' + Date.now() + '_' + added, kind: 'theory', topic: 'Lý thuyết', question: m[1].trim(), theoryAnswer: m[2].trim(), explanation: '', starred: false, note: '' });
        added++;
      }
    });
  }

  if (added > 0) {
    saveApp(); refreshTopAndSidebar();
    document.getElementById('importTextarea').value = '';
    showToast(`✅ Đã nạp thành công ${added} câu vào môn ${sub.name}!`);
  } else {
    showToast('⚠️ Không nhận diện được câu nào. Hãy bấm "+ Chèn mẫu chuẩn" để xem định dạng.');
  }
}

function renderBankList() {
  const kw = (document.getElementById('bankSearch').value || '').toLowerCase();
  const list = getSub().questions.filter(q => q.question.toLowerCase().includes(kw));
  const box = document.getElementById('bankListContainer');
  if (!list.length) { box.innerHTML = '<div class="subtext" style="text-align:center;padding:24px;">Không tìm thấy câu hỏi nào.</div>'; return; }
  box.innerHTML = list.map((q, i) => `
    <div class="card-sm" style="background:var(--card-inner);border:1px solid var(--glass-border);display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
      <div style="flex:1;">
        <div style="font-size:11px;font-weight:800;color:var(--accent);">${q.kind === 'theory' ? '📘 Lý thuyết' : '📝 Trắc nghiệm'} • ${escapeHTML(q.topic || '')}</div>
        <div style="font-weight:700;font-size:13.5px;margin-top:3px;">${i + 1}. ${escapeHTML(q.question)}</div>
        <div class="subtext" style="margin-top:4px;">✅ ${q.kind === 'theory' ? escapeHTML((q.theoryAnswer || '').slice(0, 120)) : `${q.answer}. ${escapeHTML(q.options?.[q.answer] || '')}`}</div>
      </div>
      <button class="btn btn-glass btn-sm" style="color:var(--danger);" onclick="deleteQuestion('${q.id}')">🗑️</button>
    </div>`).join('');
}

function deleteQuestion(id) {
  const sub = getSub();
  sub.questions = sub.questions.filter(q => q.id !== id);
  saveApp(); refreshTopAndSidebar(); renderBankList();
  showToast('🗑️ Đã xóa câu hỏi');
}

function openAddQuestionModal() { document.getElementById('addQModal').classList.add('show'); }
function closeAddQModal() { document.getElementById('addQModal').classList.remove('show'); }
function toggleMqKind() {
  const isTh = document.getElementById('mqKind').value === 'theory';
  document.getElementById('mqQuizFields').style.display = isTh ? 'none' : 'flex';
  document.getElementById('mqTheoryFields').style.display = isTh ? 'block' : 'none';
}
function saveNewQuestion() {
  const kind = document.getElementById('mqKind').value;
  const question = document.getElementById('mqQuestion').value.trim();
  if (!question) { showToast('⚠️ Hãy nhập nội dung câu hỏi!'); return; }
  const item = {
    id: 'q_' + Date.now(), kind,
    topic: document.getElementById('mqTopic').value.trim() || 'Chung',
    question, explanation: document.getElementById('mqExp').value.trim(),
    starred: false, note: ''
  };
  if (kind === 'quiz') {
    item.options = { A: document.getElementById('mqA').value.trim(), B: document.getElementById('mqB').value.trim(), C: document.getElementById('mqC').value.trim(), D: document.getElementById('mqD').value.trim() };
    item.answer = document.getElementById('mqAns').value;
    if (!item.options[item.answer]) { showToast('⚠️ Đáp án đúng không được để trống!'); return; }
  } else {
    item.theoryAnswer = document.getElementById('mqTheoryAns').value.trim();
    if (!item.theoryAnswer) { showToast('⚠️ Hãy nhập đáp án lý thuyết!'); return; }
  }
  getSub().questions.push(item);
  saveApp(); refreshTopAndSidebar(); renderBankList(); closeAddQModal();
  showToast('✅ Đã thêm câu hỏi mới!');
}

function renderSubjectManage() {
  document.getElementById('subjectManageList').innerHTML = app.subjects.map(s => `
    <div class="card-sm" style="background:var(--card-inner);border:1px solid var(--glass-border);display:flex;justify-content:space-between;align-items:center;">
      <div><b>${escapeHTML(s.name)}</b> <span class="subtext">(${s.questions.length} câu)</span></div>
      ${app.subjects.length > 1 ? `<button class="btn btn-glass btn-sm" style="color:var(--danger);" onclick="deleteSubject('${s.id}')">Xóa</button>` : ''}
    </div>`).join('');
}
function addSubject() {
  const name = document.getElementById('newSubName').value.trim();
  if (!name) return;
  app.subjects.push({ id: 'sub_' + Date.now(), name, bossName: 'Boss ' + name, bossType: Math.random() > 0.5 ? 'owl' : 'dragon', questions: [] });
  document.getElementById('newSubName').value = '';
  saveApp(); refreshTopAndSidebar(); renderSubjectManage();
  showToast('✅ Đã thêm môn ' + name);
}
function deleteSubject(id) {
  if (app.subjects.length <= 1) return;
  app.subjects = app.subjects.filter(s => s.id !== id);
  if (app.activeSubjectId === id) app.activeSubjectId = app.subjects[0].id;
  saveApp(); refreshTopAndSidebar(); renderSubjectManage();
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(app, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `QuizMaster_Lofi_Backup_${todayKey(0)}.json`; a.click();
  showToast('⬇️ Đã xuất file sao lưu JSON!');
}
function importBackupJSON(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (parsed && Array.isArray(parsed.subjects)) {
        app = Object.assign({}, DEFAULT_DATA, parsed);
        saveApp(); refreshTopAndSidebar(); setTheme(app.settings.theme);
        showToast('✅ Đã khôi phục dữ liệu thành công!');
      }
    } catch (err) { showToast('❌ File JSON không hợp lệ!'); }
  };
  r.readAsText(f); e.target.value = '';
}
function exportSubjectWord() {
  const sub = getSub();
  let html = `<html><head><meta charset="utf-8"></head><body><h1>${escapeHTML(sub.name)}</h1>`;
  sub.questions.forEach((q, i) => {
    html += `<p><b>Câu ${i + 1}. ${escapeHTML(q.question)}</b></p>`;
    if (q.kind === 'theory') html += `<p>Lời giải: ${escapeHTML(q.theoryAnswer)}</p>`;
    else {
      ['A','B','C','D'].filter(k => q.options?.[k]).forEach(k => html += `<p>${k}. ${escapeHTML(q.options[k])}</p>`);
      html += `<p><i>Đáp án: ${q.answer}</i> — ${escapeHTML(q.explanation || '')}</p>`;
    }
  });
  html += '</body></html>';
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `${sub.name}.doc`; a.click();
}

/* =========================================================================
   12. KHO ĐỒ & CỬA HÀNG XU (SHOP)
   ========================================================================= */
function renderShop() {
  document.getElementById('shopCoins').textContent = app.profile.coins;
  document.getElementById('shopSkinsGrid').innerHTML = SHOP_SKINS.map(s => {
    const owned = app.profile.ownedSkins.includes(s.id);
    const eq = app.profile.equippedSkin === s.id;
    return `
      <div class="shop-card ${eq ? 'equipped' : ''}">
        <canvas id="shopSkinCv_${s.id}" class="shop-pixel-preview" width="96" height="96"></canvas>
        <div style="font-weight:800;font-size:13.5px;">${s.name}</div>
        <div class="subtext" style="font-size:11.5px;">${s.desc}</div>
        ${eq ? `<button class="btn btn-success btn-sm" disabled>✅ Đang trang bị</button>`
          : owned ? `<button class="btn btn-primary btn-sm" onclick="equipSkin('${s.id}')">Trang bị</button>`
          : `<button class="btn btn-glass btn-sm" onclick="buySkin('${s.id}', ${s.price})">🪙 Mua (${s.price} Xu)</button>`}
      </div>`;
  }).join('');

  document.getElementById('shopFramesGrid').innerHTML = SHOP_FRAMES.map(f => {
    const owned = app.profile.ownedFrames.includes(f.id);
    const eq = app.profile.equippedFrame === f.id;
    return `
      <div class="shop-card ${eq ? 'equipped' : ''}">
        <canvas id="shopFrameCv_${f.id}" class="shop-pixel-preview" width="96" height="96"></canvas>
        <div style="font-weight:800;font-size:13.5px;">${f.name}</div>
        ${eq ? `<button class="btn btn-success btn-sm" disabled>✅ Đang dùng</button>`
          : owned ? `<button class="btn btn-primary btn-sm" onclick="equipFrame('${f.id}')">Sử dụng</button>`
          : `<button class="btn btn-glass btn-sm" onclick="buyFrame('${f.id}', ${f.price})">🪙 Mua (${f.price} Xu)</button>`}
      </div>`;
  }).join('');

  SHOP_SKINS.forEach(s => renderShopPixelPreview(document.getElementById('shopSkinCv_' + s.id), s.id, null));
  SHOP_FRAMES.forEach(f => renderShopPixelPreview(document.getElementById('shopFrameCv_' + f.id), app.profile.equippedSkin, f.aura));
}

function buySkin(id, price) {
  if (app.profile.coins < price) { showToast('🪙 Bạn chưa đủ Xu, hãy ôn tập hoặc Săn Boss nhé!'); return; }
  app.profile.coins -= price; app.profile.ownedSkins.push(id); app.profile.equippedSkin = id;
  saveApp(); refreshTopAndSidebar(); renderShop(); playSfx('ulti');
  showToast('🎉 Đã mở khóa và trang bị Skin mới!');
}
function equipSkin(id) { app.profile.equippedSkin = id; saveApp(); renderShop(); showToast('✨ Đã đổi Skin nhân vật!'); }

function buyFrame(id, price) {
  if (app.profile.coins < price) { showToast('🪙 Bạn chưa đủ Xu!'); return; }
  app.profile.coins -= price; app.profile.ownedFrames.push(id); app.profile.equippedFrame = id;
  saveApp(); refreshTopAndSidebar(); renderShop(); playSfx('ok');
  showToast('🖼️ Đã mở khóa Khung Hào Quang!');
}
function equipFrame(id) { app.profile.equippedFrame = id; saveApp(); renderShop(); showToast('✨ Đã đổi Khung nhân vật!'); }

/* =========================================================================
   13. DASHBOARD
   ========================================================================= */
function renderDashboard() {
  let due = 0, right = 0, wrong = 0;
  app.subjects.forEach(s => s.questions.forEach(q => {
    const p = getSrs(q.id);
    if (q.kind !== 'theory' && isDue(q.id)) due++;
    right += p.right || 0; wrong += p.wrong || 0;
  }));
  const acc = (right + wrong) ? Math.round((right / (right + wrong)) * 100) : 0;
  document.getElementById('dashStreak').textContent = calcStreak() + ' ngày';
  document.getElementById('dashDue').textContent = due + ' câu';
  document.getElementById('dashAcc').textContent = acc + '%';
  document.getElementById('dashBossKills').textContent = app.profile.bossKills;

  // 7-day chart
  let maxA = 5; const days = [];
  for (let i = 6; i >= 0; i--) {
    const k = todayKey(i); const a = app.dailyLogs[k]?.answered || 0;
    if (a > maxA) maxA = a; days.push({ lbl: k.slice(5), a });
  }
  document.getElementById('dashChart').innerHTML = days.map(d => `
    <div class="chart-col">
      <span style="font-size:11px;font-weight:800;color:var(--accent);">${d.a}</span>
      <div class="chart-bar" style="height:${Math.max(8, Math.round((d.a / maxA) * 100))}%"></div>
      <span class="subtext" style="font-size:10.5px;">${d.lbl}</span>
    </div>`).join('');

  document.getElementById('dashSubjects').innerHTML = app.subjects.map(s => {
    const tot = s.questions.length || 1;
    const mast = s.questions.filter(q => getSrs(q.id).level >= 2).length;
    const pct = Math.round((mast / tot) * 100);
    return `
      <div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
          <span>${escapeHTML(s.name)}</span><span style="color:var(--accent);">${mast}/${s.questions.length} (${pct}%)</span>
        </div>
        <div class="quest-bar"><div class="quest-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join('');
}

/* =========================================================================
   14. FLOATING MINI MUSIC PLAYER (YOUTUBE EMBED TRỰC TIẾP + MP3 + OFFLINE)
   ========================================================================= */
const MUSIC_PRESETS = [
  { id: 'off_synth', title: 'Giai Điệu Lofi Chill (Offline 100%)', tag: 'Web Audio Offline', type: 'synth' },
  { id: 'off_rain', title: 'Tiếng Mưa Rơi Dịu Êm (Offline 100%)', tag: 'Web Audio Offline', type: 'rain' },
  { id: 'yt_lofi1', title: 'Lofi Girl — Beats to Study/Relax', tag: 'YouTube Lofi Chill', type: 'yt', ytId: 'jfKfPfyJRdk' },
  { id: 'yt_piano', title: 'Ghibli Piano & Rain Study', tag: 'YouTube Piano Chill', type: 'yt', ytId: '3jWRrafhO7M' }
];

let curTrackIdx = 0, isPlaying = false;
let localAudioEl = new Audio(), offlineNode = null, offlineTimer = null;

function initMusicPlayer() {
  const sel = document.getElementById('musicPlaylistSelect');
  sel.innerHTML = MUSIC_PRESETS.map((t, i) => `<option value="${i}">${t.title}</option>`).join('');
  sel.value = curTrackIdx;
  updateMusicUI();
}

function stopAllMusicSources() {
  const ytWrap = document.getElementById('ytEmbedWrap');
  if (ytWrap) { ytWrap.innerHTML = ''; ytWrap.classList.remove('show'); }
  localAudioEl.pause();
  if (offlineNode) { try { offlineNode.stop(); } catch (e) {} offlineNode = null; }
  if (offlineTimer) { clearInterval(offlineTimer); offlineTimer = null; }
}

function playCurrentTrack() {
  stopAllMusicSources();
  const t = MUSIC_PRESETS[curTrackIdx];
  const vol = (parseInt(document.getElementById('musicVolSlider').value, 10) || 65) / 100;

  if (t.type === 'yt') {
    const ytWrap = document.getElementById('ytEmbedWrap');
    ytWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${t.ytId}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    ytWrap.classList.add('show');
    document.getElementById('musicStatusSub').textContent = 'Đang mở YouTube (bấm ▶ trên video nếu cần)';
  } else if (t.type === 'local') {
    localAudioEl.volume = vol;
    localAudioEl.play().catch(() => showToast('⚠️ Hãy bấm nút ▶ lần nữa để phát nhạc'));
    document.getElementById('musicStatusSub').textContent = 'Đang phát nhạc từ máy';
  } else if (t.type === 'rain') {
    const ctx = getAudioCtx();
    if (ctx) {
      const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) { last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04; d[i] = last * 3.8; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const g = ctx.createGain(); g.gain.value = vol * 0.55;
      src.connect(g); g.connect(ctx.destination); src.start();
      offlineNode = { stop: () => { src.stop(); g.disconnect(); }, gain: g };
      document.getElementById('musicStatusSub').textContent = 'Đang phát tiếng mưa (Offline)';
    }
  } else if (t.type === 'synth') {
    const chords = [
      [261.63, 329.63, 392.00],
      [220.00, 261.63, 329.63],
      [174.61, 220.00, 261.63],
      [196.00, 246.94, 293.66]
    ];
    let step = 0;
    const playBeat = () => {
      const ctx = getAudioCtx(); if (!ctx) return;
      const chord = chords[step++ % chords.length];
      const v = ((parseInt(document.getElementById('musicVolSlider').value, 10) || 65) / 100) * 0.09;
      chord.forEach((freq, idx) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = idx === 0 ? 'sine' : 'triangle';
        o.frequency.value = freq;
        const now = ctx.currentTime + idx * 0.06;
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(Math.max(0.002, v), now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 1.45);
      });
    };
    playBeat();
    offlineTimer = setInterval(playBeat, 1600);
    document.getElementById('musicStatusSub').textContent = 'Đang phát Lofi Chill (Offline)';
  }
  isPlaying = true;
  updateMusicUI();
}

function toggleMusicPlay() {
  if (isPlaying) {
    stopAllMusicSources();
    isPlaying = false;
    document.getElementById('musicStatusSub').textContent = 'Đã tạm dừng';
    updateMusicUI();
  } else {
    playCurrentTrack();
  }
}

function selectPresetTrack(idx) { curTrackIdx = parseInt(idx, 10) || 0; playCurrentTrack(); }
function nextMusicTrack() { curTrackIdx = (curTrackIdx + 1) % MUSIC_PRESETS.length; document.getElementById('musicPlaylistSelect').value = curTrackIdx; playCurrentTrack(); }
function prevMusicTrack() { curTrackIdx = (curTrackIdx - 1 + MUSIC_PRESETS.length) % MUSIC_PRESETS.length; document.getElementById('musicPlaylistSelect').value = curTrackIdx; playCurrentTrack(); }

function setMusicVolume(v) {
  const vol = parseInt(v, 10) || 50;
  localAudioEl.volume = vol / 100;
  if (offlineNode && offlineNode.gain) offlineNode.gain.gain.value = (vol / 100) * 0.55;
}

function openYtLinkPrompt() {
  const url = prompt('Dán link YouTube (nhạc Lofi, nhạc trẻ...) vào đây:');
  if (!url) return;
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  const ytId = m ? m[1] : (url.trim().length === 11 ? url.trim() : null);
  if (!ytId) { showToast('⚠️ Link YouTube không hợp lệ!'); return; }
  MUSIC_PRESETS.push({ id: 'yt_custom_' + Date.now(), title: 'YouTube (' + ytId + ')', tag: 'YouTube Tùy Chỉnh', type: 'yt', ytId });
  curTrackIdx = MUSIC_PRESETS.length - 1;
  initMusicPlayer();
  playCurrentTrack();
  showToast('🎵 Đã nạp video YouTube!');
}

function loadLocalAudioFile(e) {
  const f = e.target.files[0]; if (!f) return;
  localAudioEl.src = URL.createObjectURL(f);
  localAudioEl.loop = true;
  MUSIC_PRESETS.push({ id: 'loc_' + Date.now(), title: f.name, tag: 'Nhạc Offline trên máy', type: 'local' });
  curTrackIdx = MUSIC_PRESETS.length - 1;
  initMusicPlayer();
  playCurrentTrack();
  e.target.value = '';
}

function toggleMusicCollapse() { document.getElementById('musicWidget').classList.toggle('collapsed'); }

function updateMusicUI() {
  const t = MUSIC_PRESETS[curTrackIdx];
  document.getElementById('musicSourceTag').textContent = t.tag;
  document.getElementById('musicTrackTitle').textContent = t.title;
  document.getElementById('musicMiniTitle').textContent = t.title;
  document.getElementById('btnMusicPlay').textContent = isPlaying ? '⏸' : '▶';
  document.getElementById('musicCover').classList.toggle('spinning', isPlaying);
}

/* =========================================================================
   15. SETTINGS MODAL & KEYBOARD SHORTCUTS
   ========================================================================= */
function openSettingsModal() {
  document.getElementById('setPlayerName').value = app.profile.name || 'Học Viên';
  document.getElementById('setSfx').checked = app.settings.sfx !== false;
  document.getElementById('setPomoMins').value = app.settings.pomoMins || 25;
  document.getElementById('settingsModal').classList.add('show');
}
function closeSettingsModal() { document.getElementById('settingsModal').classList.remove('show'); }
function saveSettingsModal() {
  app.profile.name = document.getElementById('setPlayerName').value.trim() || 'Học Viên';
  app.settings.sfx = document.getElementById('setSfx').checked;
  app.settings.pomoMins = Math.max(5, parseInt(document.getElementById('setPomoMins').value, 10) || 25);
  if (!pomoTimer) { pomoSec = app.settings.pomoMins * 60; updatePomoUI(); }
  saveApp(); closeSettingsModal();
  document.getElementById('playerNameLbl').textContent = app.profile.name;
  showToast('💾 Đã lưu cài đặt!');
}

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  const k = e.key.toUpperCase();
  const mapNum = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
  const letter = mapNum[k] || (['A', 'B', 'C', 'D'].includes(k) ? k : null);
  if (document.getElementById('view-practice').classList.contains('active')) {
    if (letter && !pAnswered) selectPracticeOpt(letter);
    else if (e.code === 'Space' || e.key === 'ArrowRight') { e.preventDefault(); movePractice(1); }
    else if (e.key === 'ArrowLeft') movePractice(-1);
  } else if (document.getElementById('view-boss').classList.contains('active')) {
    if (letter && !bossState.answered) answerBoss(letter);
    else if ((e.code === 'Space' || e.key === 'ArrowRight') && bossState.answered) { e.preventDefault(); nextBossQuestion(); }
  } else if (document.getElementById('view-pvp').classList.contains('active') && pvp.active) {
    const p1Map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'A': 'A', 'S': 'B', 'D': 'C', 'F': 'D' };
    const p2Map = { '7': 'A', '8': 'B', '9': 'C', '0': 'D', 'J': 'A', 'K': 'B', 'L': 'C', ';': 'D' };
    if (pvp.mode === 'online') {
      const myKey = p1Map[k] || letter;
      if (myKey) submitPvpAnswer(pvp.isHost ? 1 : 2, myKey);
    } else {
      if (p1Map[k]) submitPvpAnswer(1, p1Map[k]);
      if (p2Map[k] && pvp.mode === 'split') submitPvpAnswer(2, p2Map[k]);
    }
  }
});


/* =========================================================================
   16. KHỞI CHẠY ỨNG DỤNG AN TOÀN (FAULT ISOLATION)
   ========================================================================= */
function safeBoot() {
  const steps = [
    ['loadApp', () => loadApp()],
    ['setTheme', () => setTheme(app.settings.theme || 'light')],
    ['pomodoro', () => { pomoSec = (app.settings.pomoMins || 25) * 60; updatePomoUI(); }],
    ['topbar', () => refreshTopAndSidebar()],
    ['music', () => initMusicPlayer()],
    ['boss', () => { initBossView(); if (window.PixelFxBundle && window.PixelFxBundle.ready) updateEngineBadges(true, window.PixelFxBundle.count); else if (window.RealPixelFx && window.RealPixelFx.ready) updateEngineBadges(true, window.RealPixelFx.loadedCount); }],
    ['urlPin', () => {
      const urlPin = new URLSearchParams(location.search).get('pin');
      if (urlPin && /^\d{5}$/.test(urlPin)) {
        switchView('pvp');
        selectPvpMode('online');
        const inp = document.getElementById('pvpJoinCodeInput');
        if (inp) inp.value = urlPin;
        showToast(`🔑 Đã điền sẵn mã phòng ${urlPin} — Bấm "Kết nối & Vào phòng"!`);
      }
    }]
  ];
  steps.forEach(([name, fn]) => {
    try { fn(); }
    catch (err) { console.error(`[QuizMaster Boot Error - ${name}]:`, err); }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', safeBoot);
} else {
  safeBoot();
}
