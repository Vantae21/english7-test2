/**
 * Ms. Kim Anh – IELTS Vocabulary + English 7 · Máy chủ lưu kết quả (Google Apps Script) – phiên bản 3
 * Dán toàn bộ file này vào: Google Sheet > Tiện ích mở rộng > Apps Script.
 * Xem các bước trong HUONG-DAN-THEO-DOI.md
 */

// ⚠️ ĐỔI MẬT KHẨU NÀY trước khi triển khai. Cô dùng mật khẩu này để mở trang quản lý.
const TEACHER_KEY = 'doi-mat-khau-nay';

const ONLINE_MINUTES = 3;   // coi là "đang online" nếu hoạt động trong 3 phút gần nhất
const SHEETS = {
  sub:    ['Thời gian nộp', 'Học sinh', 'Bài học', 'Phần', 'Số câu đúng', 'Tổng số câu', 'Điểm (/10)', 'Thời gian làm (giây)', 'Lần làm thứ', 'Hết giờ tự nộp', 'Bỏ trống', 'Nhóm từ sai', 'Nhóm từ đã làm', 'Mã câu đã làm', 'Ngôn ngữ', 'Thiết bị', 'Phiên'],
  review: ['Thời gian', 'Học sinh', 'Bài học', 'Nhóm từ (thẻ ghi nhớ)', 'Phiên'],
  visit:  ['Thời gian', 'Học sinh', 'Trang', 'Thiết bị', 'Ngôn ngữ', 'Phiên'],
  online: ['Phiên', 'Học sinh', 'Trạng thái', 'Bài học', 'Lần cuối', 'Vào lúc', 'Thiết bị'],
  game:   ['Thời gian', 'Học sinh', 'Bài học', 'Trò chơi', 'Kết quả', 'Điểm / thành tích', 'Nhóm từ đã ôn', 'Thiết bị', 'Phiên']
};
const NAMES = { sub: 'Bài nộp', review: 'Ôn tập', visit: 'Truy cập', online: 'Online', game: 'Trò chơi' };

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
        arr_(d.wrong).join('; '), arr_(d.pairs).join('; '), clip_(arr_(d.qids).join(','), 4000), clip_(d.lang, 4), clip_(d.device, 60), clip_(d.sid, 20)]);
      upsertOnline_(d, name, now);
    } else if (d.type === 'game') {
      sheet_('game').appendRow([now, name, clip_(d.lesson, 80), clip_(d.game, 40), clip_(d.result, 160), d.score == null ? '' : +d.score || 0, arr_(d.pairs).join('; '), clip_(d.device, 60), clip_(d.sid, 20)]);
      upsertOnline_(d, name, now);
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
  if (p.key !== TEACHER_KEY) return out_(JSON.stringify({ error: 'wrong_key' }), true);
  // scope=e7 → chỉ dữ liệu English 7; mặc định → chỉ dữ liệu IELTS
  const E7 = p.scope === 'e7', keep = l => (String(l || '').indexOf('English 7') === 0) === E7;
  const now = new Date();
  const rows = key => { const sh = sheet_(key), n = sh.getLastRow() - 1; return n > 0 ? sh.getRange(2, 1, n, SHEETS[key].length).getValues() : []; };
  const students = {};
  const stu = nm => { const k = norm_(nm); return students[k] = students[k] || { name: nm, attempts: 0, best: null, last: null, lastSubmit: null, lastSeen: null, firstSeen: null, visits: 0, pairs: {}, qids: {}, reviewed: 0, totalTime: 0, games: 0 }; };
  const seen = (s, t) => { t = new Date(t); if (!s.lastSeen || t > s.lastSeen) s.lastSeen = t; if (!s.firstSeen || t < s.firstSeen) s.firstSeen = t; };

  const subs = rows('sub').filter(r => keep(r[2])).map(r => ({ time: r[0], name: r[1], lesson: r[2], set: r[3], ok: r[4], n: r[5], mark: r[6], used: r[7], attempt: r[8], timeUp: r[9], blank: r[10], wrong: r[11], pairs: r[12], qids: r[13], lang: r[14], device: r[15] }));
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
  return out_(JSON.stringify({ now, online, students: list, submissions: subs.slice(-1500).reverse(), games: games.slice(-1500).reverse() }), true);
}

/* English 7: dữ liệu công khai cho bảng xếp hạng & khu vườn (chỉ tên, bài, điểm – không có mật khẩu) */
function e7board_() {
  const rows = key => { const sh = sheet_(key), n = sh.getLastRow() - 1; return n > 0 ? sh.getRange(2, 1, n, SHEETS[key].length).getValues() : []; };
  const isE7 = l => String(l || '').indexOf('English 7') === 0;
  const subs = rows('sub').filter(r => isE7(r[2]) && r[1]).map(r => [r[0], r[1], r[3], r[6]]);
  const games = rows('game').filter(r => isE7(r[2]) && r[1]).map(r => [r[0], r[1], r[3], r[5], r[6]]);
  return out_(JSON.stringify({ now: new Date(), subs: subs.slice(-4000), games: games.slice(-4000) }), true);
}

function out_(s, json) {
  return ContentService.createTextOutput(s).setMimeType(json ? ContentService.MimeType.JSON : ContentService.MimeType.TEXT);
}
