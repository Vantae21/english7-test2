/**
 * Ms. Kim Anh – IELTS Vocabulary + English 7 · Máy chủ lưu kết quả (Google Apps Script) – phiên bản 3
 * Dán toàn bộ file này vào: Google Sheet > Tiện ích mở rộng > Apps Script.
 * Xem các bước trong HUONG-DAN-THEO-DOI.md
 */

// ⚠️ ĐỔI MẬT KHẨU NÀY trước khi triển khai. Cô dùng mật khẩu này để mở trang quản lý.
const TEACHER_KEY = 'doi-mat-khau-nay';

const ONLINE_MINUTES = 3;   // coi là "đang online" nếu hoạt động trong 3 phút gần nhất
const SHEETS = {
  sub:    ['Thời gian nộp', 'Học sinh', 'Bài học', 'Phần', 'Số câu đúng', 'Tổng số câu', 'Điểm (/10)', 'Thời gian làm (giây)', 'Lần làm thứ', 'Hết giờ tự nộp', 'Bỏ trống', 'Nhóm từ sai', 'Nhóm từ đã làm', 'Mã câu đã làm', 'Ngôn ngữ', 'Thiết bị', 'Phiên', 'Mã bài làm'],
  review: ['Thời gian', 'Học sinh', 'Bài học', 'Nhóm từ (thẻ ghi nhớ)', 'Phiên'],
  visit:  ['Thời gian', 'Học sinh', 'Trang', 'Thiết bị', 'Ngôn ngữ', 'Phiên'],
  online: ['Phiên', 'Học sinh', 'Trạng thái', 'Bài học', 'Lần cuối', 'Vào lúc', 'Thiết bị'],
  game:   ['Thời gian', 'Học sinh', 'Bài học', 'Trò chơi', 'Kết quả', 'Điểm / thành tích', 'Nhóm từ đã ôn', 'Thiết bị', 'Phiên'],
  assign: ['Mã', 'Ngày giao', 'Lớp', 'Mã bài', 'Tên bài', 'Hạn nộp', 'Ghi chú', 'Giáo viên', 'Trạng thái'],
  note:   ['Thời gian', 'Học sinh', 'Lớp', 'Nhận xét'],
  garden: ['Học sinh', 'Lớp', 'Dữ liệu khu vườn', 'Cập nhật'],
  paper:  ['Mã bài làm', 'Thời gian nộp', 'Học sinh', 'Phần', 'Chi tiết bài làm (JSON)']
};
const NAMES = { sub: 'Bài nộp', review: 'Ôn tập', visit: 'Truy cập', online: 'Online', game: 'Trò chơi', assign: 'Giao bài', note: 'Nhận xét', garden: 'Vườn', paper: 'Chi tiết bài làm' };

function sheet_(key) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMES[key]);
  if (!sh) {
    sh = ss.insertSheet(NAMES[key]);
    sh.appendRow(SHEETS[key]);
    sh.getRange(1, 1, 1, SHEETS[key].length).setFontWeight('bold').setBackground('#FFDCDC');
    sh.setFrozenRows(1);
  }
  return sh;
}
const norm_ = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
const clip_ = (s, n) => String(s == null ? '' : s).slice(0, n || 300);

/* chấp nhận cả mảng lẫn chuỗi */
function arr_(v) { return Array.isArray(v) ? v : (v == null || v === '' ? [] : String(v).split(/;\s*|,\s*/)); }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_('bad'); }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return out_('busy');
  try {
    const now = new Date();
    const name = clip_(d.name, 80) || '(chưa nhập tên)';
    if (d.type === 'visit' || d.type === 'ping' || d.type === 'start' || d.type === 'leave') {
      upsertOnline_(d, name, now);
      if (d.type === 'visit') sheet_('visit').appendRow([now, name, clip_(d.page, 120), clip_(d.device, 60), clip_(d.lang, 4), clip_(d.sid, 20)]);
    } else if (d.type === 'submit') {
      const sh = sheet_('sub');
      const key = norm_(name), lesson = clip_(d.lesson, 80);
      let attempt = 1;
      const n = sh.getLastRow() - 1;
      if (n > 0) sh.getRange(2, 2, n, 2).getValues().forEach(r => { if (norm_(r[0]) === key && r[1] === lesson) attempt++; });
      const w = d.when ? new Date(d.when) : null, when = w && !isNaN(w) && now - w < 30 * 864e5 && w <= now ? w : now;
      sh.appendRow([when, name, lesson, clip_(d.set, 80), +d.ok || 0, +d.n || 0, +d.mark || 0, +d.used || 0, attempt, d.timeUp ? 'Có' : '', +d.blank || 0,
        arr_(d.wrong).join('; '), arr_(d.pairs).join('; '), clip_(arr_(d.qids).join(','), 4000), clip_(d.lang, 4), clip_(d.device, 60), clip_(d.sid, 20), clip_(d.rid, 40)]);
      if (sh.getRange(1, 18).getValue() === '') sh.getRange(1, 18).setValue('Mã bài làm').setFontWeight('bold').setBackground('#FFDCDC');
      if (d.rid && d.detail) sheet_('paper').appendRow([clip_(d.rid, 40), when, name, clip_(d.set, 80), clip_(typeof d.detail === 'string' ? d.detail : JSON.stringify(d.detail), 48000)]);
      upsertOnline_(d, name, now);
    } else if (d.type === 'game') {
      sheet_('game').appendRow([now, name, clip_(d.lesson, 80), clip_(d.game, 40), clip_(d.result, 160), d.score == null ? '' : +d.score || 0, arr_(d.pairs).join('; '), clip_(d.device, 60), clip_(d.sid, 20)]);
      upsertOnline_(d, name, now);
    } else if (d.type === 'garden') {
      const data = String(d.data || ''); if (data.length > 40000) return out_('too_big');
      const sh = sheet_('garden'), key = norm_(name), n = sh.getLastRow() - 1;
      if (n > 0) { const names = sh.getRange(2, 1, n, 1).getValues(); for (let i = 0; i < n; i++) if (norm_(names[i][0]) === key) { sh.getRange(i + 2, 3, 1, 2).setValues([[data, now]]); return out_('ok'); } }
      sh.appendRow([name, clip_((name.match(/7A1[0-3]/i) || [''])[0], 6), data, now]);
    } else if (d.type === 'review') {
      sheet_('review').appendRow([now, name, clip_(d.lesson, 80), clip_(d.pair, 80), clip_(d.sid, 20)]);
    }
    return out_('ok');
  } finally { lock.releaseLock(); }
}

function upsertOnline_(d, name, now) {
  const sh = sheet_('online');
  const n = sh.getLastRow() - 1;
  const sid = clip_(d.sid, 20);
  const status = d.type === 'leave' ? 'Đã rời trang' : clip_(d.status, 160);
  if (n > 0) {
    const ids = sh.getRange(2, 1, n, 1).getValues();
    for (let i = 0; i < n; i++) if (ids[i][0] === sid) {
      sh.getRange(i + 2, 2, 1, 4).setValues([[name, status, clip_(d.lesson, 80), now]]);
      return;
    }
  }
  sh.appendRow([sid, name, status, clip_(d.lesson, 80), now, now, clip_(d.device, 60)]);
  if (n > 400) { // dọn các phiên cũ hơn 2 ngày
    const rows = sh.getRange(2, 1, n, 7).getValues(), keep = rows.filter(r => now - new Date(r[4]) < 2 * 864e5);
    sh.getRange(2, 1, n, 7).clearContent();
    if (keep.length) sh.getRange(2, 1, keep.length, 7).setValues(keep);
  }
}

function doGet(e) {
  const p = e && e.parameter || {};
  if (p.action === 'e7board') return e7board_();
  if (String(p.action || '').indexOf('room_') === 0) return room_(p);
  if (p.action === 'e7assign') return e7assign_(p);
  if (p.action === 'garden_get') { const sh = sheet_('garden'), n = sh.getLastRow() - 1, k = norm_(p.name); let data = '';
    if (n > 0) sh.getRange(2, 1, n, 3).getValues().forEach(r => { if (norm_(r[0]) === k) data = String(r[2]); });
    return out_(JSON.stringify({ data }), true); }
  if (p.key !== TEACHER_KEY) return out_(JSON.stringify({ error: 'wrong_key' }), true);
  if (p.action === 'assign_add' || p.action === 'assign_del' || p.action === 'note_set') return e7teach_(p);
  if (p.action === 'paper') { const sh = sheet_('paper'), n = sh.getLastRow() - 1; let data = '';
    if (n > 0 && p.rid) { const f = sh.getRange(2, 1, n, 1).createTextFinder(String(p.rid)).matchEntireCell(true).findNext(); if (f) data = String(sh.getRange(f.getRow(), 5).getValue()); }
    return out_(JSON.stringify({ data }), true); }
  // scope=e7 → chỉ dữ liệu English 7; mặc định → chỉ dữ liệu IELTS
  const E7 = p.scope === 'e7', keep = l => (String(l || '').indexOf('English 7') === 0) === E7;
  const now = new Date();
  const rows = key => { const sh = sheet_(key), n = sh.getLastRow() - 1; return n > 0 ? sh.getRange(2, 1, n, SHEETS[key].length).getValues() : []; };
  const students = {};
  const stu = nm => { const k = norm_(nm); return students[k] = students[k] || { name: nm, attempts: 0, best: null, last: null, lastSubmit: null, lastSeen: null, firstSeen: null, visits: 0, pairs: {}, qids: {}, reviewed: 0, totalTime: 0, games: 0 }; };
  const seen = (s, t) => { t = new Date(t); if (!s.lastSeen || t > s.lastSeen) s.lastSeen = t; if (!s.firstSeen || t < s.firstSeen) s.firstSeen = t; };

  const subs = rows('sub').filter(r => keep(r[2])).map(r => ({ time: r[0], name: r[1], lesson: r[2], set: r[3], ok: r[4], n: r[5], mark: r[6], used: r[7], attempt: r[8], timeUp: r[9], blank: r[10], wrong: r[11], pairs: r[12], qids: r[13], lang: r[14], device: r[15], rid: r[17] || '' }));
  subs.forEach(s => {
    if (!s.name || s.name === '(chưa nhập tên)') return;
    const x = stu(s.name); x.attempts++; x.totalTime += +s.used || 0;
    if (x.best === null || s.mark > x.best) x.best = s.mark;
    if (!x.lastSubmit || new Date(s.time) >= x.lastSubmit) { x.lastSubmit = new Date(s.time); x.last = s.mark; }
    String(s.pairs || '').split('; ').filter(String).forEach(pp => x.pairs[pp] = 1);
    String(s.qids || '').split(',').filter(String).forEach(q => x.qids[q] = 1);
    seen(x, s.time);
  });
  rows('review').filter(r => keep(r[2])).forEach(r => { if (!r[1] || r[1] === '(chưa nhập tên)') return; const x = stu(r[1]); x.pairs[r[3]] = 1; x.reviewed++; seen(x, r[0]); });
  const games = rows('game').filter(r => keep(r[2])).map(r => ({ time: r[0], name: r[1], lesson: r[2], game: r[3], result: r[4], score: r[5] }));
  rows('game').filter(r => keep(r[2])).forEach(r => { if (!r[1] || r[1] === '(chưa nhập tên)') return; const x = stu(r[1]); x.games++; String(r[6] || '').split('; ').filter(String).forEach(pp => x.pairs[pp] = 1); seen(x, r[0]); });
  rows('visit').filter(r => (String(r[2]).indexOf('English-7') >= 0) === E7).forEach(r => { if (!r[1] || r[1] === '(chưa nhập tên)') return; const x = stu(r[1]); x.visits++; seen(x, r[0]); });
  const online = [];
  rows('online').filter(r => keep(r[3])).forEach(r => {
    const last = new Date(r[4]);
    if (r[1] && r[1] !== '(chưa nhập tên)') seen(stu(r[1]), last);
    if (now - last < ONLINE_MINUTES * 60000 && r[2] !== 'Đã rời trang') online.push({ name: r[1], status: r[2], lesson: r[3], last, since: r[5], device: r[6] });
  });
  const list = Object.keys(students).map(k => { const s = students[k]; return Object.assign({}, s, { pairs: Object.keys(s.pairs), qcount: Object.keys(s.qids).length, qids: undefined }); });
  subs.forEach(s => delete s.qids);
  const extra = E7 ? { assigns: assigns_(false), notes: rows('note').map(r => ({ time: r[0], name: r[1], cls: r[2], text: r[3] })) } : {};
  return out_(JSON.stringify(Object.assign({ now, online, students: list, submissions: subs.slice(-1500).reverse(), games: games.slice(-1500).reverse() }, extra)), true);
}

/* ================= GIAO BÀI & NHẬN XÉT (English 7) ================= */
function assigns_(all) {
  const sh = sheet_('assign'), n = sh.getLastRow() - 1; if (n <= 0) return [];
  return sh.getRange(2, 1, n, SHEETS.assign.length).getValues().filter(r => r[0] && (all || r[8] !== 'Đã xoá'))
    .map(r => ({ id: String(r[0]), at: r[1], cls: String(r[2]), set: String(r[3]), title: r[4], due: r[5] || '', note: r[6], teacher: r[7] || 'Ms. Kim Anh' }));
}
/* học sinh: danh sách bài được giao (+ nhận xét của cô dành cho em, nếu gửi kèm tên) */
function e7assign_(p) {
  const out = { now: new Date(), assigns: assigns_(false) };
  if (p.name) { const k = norm_(p.name), sh = sheet_('note'), n = sh.getLastRow() - 1;
    out.notes = n > 0 ? sh.getRange(2, 1, n, 4).getValues().filter(r => norm_(r[1]) === k).slice(-5).map(r => ({ time: r[0], text: r[3] })) : []; }
  return out_(JSON.stringify(out), true);
}
function e7teach_(p) {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(15000)) return out_(JSON.stringify({ error: 'busy' }), true);
  try {
    if (p.action === 'assign_add') {
      const id = Utilities.getUuid().slice(0, 8), due = p.due ? new Date(p.due) : '';
      String(p.cls || '').split(',').filter(String).forEach(c =>
        sheet_('assign').appendRow([id, new Date(), clip_(c, 10), clip_(p.set, 20), clip_(p.title, 120), due && !isNaN(due) ? due : '', clip_(p.note, 300), 'Ms. Kim Anh', '']));
    }
    if (p.action === 'assign_del') {
      const sh = sheet_('assign'), n = sh.getLastRow() - 1;
      if (n > 0) sh.getRange(2, 1, n, 1).getValues().forEach((r, i) => { if (String(r[0]) === String(p.id)) sh.getRange(i + 2, 9).setValue('Đã xoá'); });
    }
    if (p.action === 'note_set') sheet_('note').appendRow([new Date(), clip_(p.name, 80), clip_(p.cls, 10), clip_(p.text, 1000)]);
    return out_(JSON.stringify({ ok: 1, assigns: assigns_(false) }), true);
  } finally { lock.releaseLock(); }
}

/* English 7: dữ liệu công khai cho bảng xếp hạng & khu vườn (chỉ tên, bài, điểm – không có mật khẩu) */
function e7board_() {
  const rows = key => { const sh = sheet_(key), n = sh.getLastRow() - 1; return n > 0 ? sh.getRange(2, 1, n, SHEETS[key].length).getValues() : []; };
  const isE7 = l => String(l || '').indexOf('English 7') === 0;
  const subs = rows('sub').filter(r => isE7(r[2]) && r[1]).map(r => [r[0], r[1], r[3], r[6]]);
  const games = rows('game').filter(r => isE7(r[2]) && r[1]).map(r => [r[0], r[1], r[3], r[5], r[6]]);
  return out_(JSON.stringify({ now: new Date(), subs: subs.slice(-4000), games: games.slice(-4000) }), true);
}

/* ================= PHÒNG CHƠI CẢ LỚP (English 7) – lưu tạm trong bộ nhớ đệm 6 giờ ================= */
function room_(p) {
  const C = CacheService.getScriptCache(), TTL = 21600;
  const get = k => { const v = C.get(k); return v ? JSON.parse(v) : null; }, put = (k, o) => C.put(k, JSON.stringify(o), TTL);
  const J = o => out_(JSON.stringify(o), true), num = (v, d) => { const n = +v; return isFinite(n) ? n : (d || 0); };
  const code = String(p.code || '').replace(/\D/g, '').slice(0, 6), a = p.action;
  const feedAdd = (c, txt) => { const L = LockService.getScriptLock(); if (!L.tryLock(3000)) return; try { const f = get('f_' + c) || []; f.push([Date.now(), clip_(txt, 90)]); put('f_' + c, f.slice(-30)); } finally { L.releaseLock(); } };
  const state = (R, teacher) => {
    const keys = R.pids.map(id => 'p_' + R.code + '_' + id), all = keys.length ? C.getAll(keys) : {};
    const players = keys.map(k => all[k] ? JSON.parse(all[k]) : null).filter(Boolean);
    return { code: R.code, title: R.title, set: R.set, dur: R.dur, goal: R.goal, state: R.state, t0: R.t0, now: Date.now(), players, feed: (get('f_' + R.code) || []).slice(-12) };
  };
  if (a === 'room_create') {
    if (p.key !== TEACHER_KEY) return J({ error: 'wrong_key' });
    let c, i = 0; do { c = String(Math.floor(1000 + Math.random() * 9000)); i++; } while (get('r_' + c) && i < 50);
    const R = { code: c, title: clip_(p.title, 60) || 'Phòng của cô', set: clip_(p.set, 20) || 'mix', dur: Math.min(3600, num(p.dur, 600)), goal: Math.min(3000, num(p.goal, 600)), state: 'wait', t0: 0, pids: [], kicked: [] };
    put('r_' + c, R); put('f_' + c, []); return J(state(R, true));
  }
  let R = get('r_' + code); if (!R) return J({ error: 'no_room' });
  if (a === 'room_join') {
    const L = LockService.getScriptLock(); if (!L.tryLock(8000)) return J({ error: 'busy' });
    let pid;
    try { R = get('r_' + code);
      if (R.pids.length >= 80) return J({ error: 'full' });
      pid = Math.random().toString(36).slice(2, 8); R.pids.push(pid); put('r_' + code, R);
    } finally { L.releaseLock(); }
    const P = { pid, name: clip_(p.name, 40) || 'Học sinh', color: clip_(p.color, 9) || '#E5484D', m: 0, ok: 0, n: 0, st: 0, lv: 5, sc: 0, coin: 0, done: 0, t: Date.now() };
    put('p_' + code + '_' + pid, P); feedAdd(code, '👋 ' + P.name + ' đã vào phòng');
    return J(Object.assign({ pid }, state(R)));
  }
  if (a === 'room_upd') {
    const k = 'p_' + code + '_' + String(p.pid || '').slice(0, 8), P = get(k);
    if (!P || R.kicked.indexOf(P.pid) >= 0) return J({ error: 'no_player' });
    ['m', 'ok', 'n', 'st', 'lv', 'sc', 'coin'].forEach(f => { if (p[f] != null) P[f] = num(p[f]); });
    if (p.done && !P.done) { P.done = Date.now(); feedAdd(code, '👸 ' + P.name + ' đã giải cứu công chúa!'); }
    P.t = Date.now(); put(k, P);
    if (p.ev) feedAdd(code, P.name + ' ' + clip_(p.ev, 60));
    return J(state(R));
  }
  if (a === 'room_state') return J(state(R, p.key === TEACHER_KEY));
  if (a === 'room_ctl') {
    if (p.key !== TEACHER_KEY) return J({ error: 'wrong_key' });
    const L = LockService.getScriptLock(); if (!L.tryLock(8000)) return J({ error: 'busy' });
    try { R = get('r_' + code);
      if (p.cmd === 'start') { R.state = 'play'; R.t0 = Date.now(); }
      if (p.cmd === 'end') R.state = 'end';
      if (p.cmd === 'reset') { R.state = 'wait'; R.t0 = 0; }
      if (p.cmd === 'kick' && p.pid) { R.kicked.push(String(p.pid)); R.pids = R.pids.filter(x => x !== String(p.pid)); }
      put('r_' + code, R);
    } finally { L.releaseLock(); }
    if (p.cmd === 'start') feedAdd(code, '🚀 Cô đã bấm bắt đầu!');
    return J(state(R, true));
  }
  return J({ error: 'bad_action' });
}

function out_(s, json) {
  return ContentService.createTextOutput(s).setMimeType(json ? ContentService.MimeType.JSON : ContentService.MimeType.TEXT);
}
