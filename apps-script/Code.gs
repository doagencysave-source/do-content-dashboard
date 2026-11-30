/**
 * Content Control Center – Do Agency
 * Apps Script gắn với Sheet "CONTENT DATA".
 * 1) setup()          : tạo khóa API + lịch tự gom mỗi giờ (chạy 1 lần)
 * 2) themTabLichDang(): thêm tab LICH_DANG chuẩn vào các file MKT trong tab NGUON (chạy khi thêm file mới)
 * 3) gomLich()        : gom tab LICH_DANG của các file MKT về Sheet này (tự chạy mỗi giờ)
 * 4) doGet()          : dashboard đọc dữ liệu, bắt buộc đúng khóa
 */
const TABS = ['LICH_DANG', 'CAM_KET', 'NHAN_SU'];
const HEAD_MKT = ['ngay_ke_hoach','gio_ke_hoach','khach_hang','kenh','loai_bai','chu_de','nhan_su_phu_trach','trang_thai','ngay_dang_thuc_te','gio_dang_thuc_te','link_bai','luot_xem','tuong_tac','ghi_chu'];
const KENH = ['Facebook','TikTok','Instagram','YouTube','Zalo OA','LinkedIn','Google Business','Website','Threads'];
const LOAI = ['ảnh','video','reels','bài viết','livestream'];
const TRANG_THAI = ['chờ duyệt','đã duyệt','đã đăng','hủy'];

function setup() {
  const p = PropertiesService.getScriptProperties();
  let key = p.getProperty('API_KEY');
  if (!key) {
    key = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    p.setProperty('API_KEY', key);
  }
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'gomLich') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('gomLich').timeBased().everyHours(1).create();
  Logger.log('API_KEY = ' + key);
}

function doGet(e) {
  const key = PropertiesService.getScriptProperties().getProperty('API_KEY');
  if (!key || !e || !e.parameter || e.parameter.key !== key) return json_({ error: 'unauthorized' });
  const ss = SpreadsheetApp.getActive();
  const res = { updated: new Date().toISOString() };
  TABS.forEach(t => {
    const sh = ss.getSheetByName(t);
    res[t] = sh ? sh.getDataRange().getDisplayValues().filter((r, i) => i === 0 || r.some(v => String(v).trim() !== '')) : [];
  });
  return json_(res);
}

function gomLich() {
  const ss = SpreadsheetApp.getActive();
  const dst = ss.getSheetByName('LICH_DANG'), src = ss.getSheetByName('NGUON');
  const H = dst.getRange(1, 1, 1, dst.getLastColumn()).getValues()[0].map(norm_);
  const iN = H.indexOf('nguon'), iKH = H.indexOf('khach_hang');
  const rows = [], log = [];
  nguon_(src).forEach(n => {
    try {
      const sh = SpreadsheetApp.openById(n.id).getSheetByName('LICH_DANG');
      if (!sh) { log.push(n.kh + ': thiếu tab LICH_DANG'); return; }
      const v = sh.getDataRange().getValues();
      const h = v[0].map(norm_);
      v.slice(1).forEach(x => {
        if (!x.some(c => String(c).trim() !== '')) return;
        const row = H.map(k => { const j = h.indexOf(k); return j >= 0 ? x[j] : ''; });
        if (iKH >= 0 && !row[iKH]) row[iKH] = n.kh;
        row[iN] = n.id;
        rows.push(row);
      });
    } catch (err) { log.push(n.kh + ': ' + err.message); }
  });
  // Giữ dòng nhập tay (cột nguon trống), thay toàn bộ dòng gom từ file MKT
  const keep = dst.getLastRow() > 1 ? dst.getRange(2, 1, dst.getLastRow() - 1, H.length).getValues().filter(r => !r[iN] && r.some(c => String(c).trim() !== '')) : [];
  const data = keep.concat(rows);
  if (dst.getLastRow() > 1) dst.getRange(2, 1, dst.getLastRow() - 1, H.length).clearContent();
  if (data.length) dst.getRange(2, 1, data.length, H.length).setValues(data);
  src.getRange('F1').setValue('Lần gom cuối: ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm') + ' · ' + rows.length + ' dòng' + (log.length ? ' · LỖI: ' + log.join('; ') : ''));
}

function themTabLichDang() {
  const src = SpreadsheetApp.getActive().getSheetByName('NGUON'), log = [];
  nguon_(src).forEach(n => {
    try {
      const f = SpreadsheetApp.openById(n.id);
      if (f.getSheetByName('LICH_DANG')) { log.push(n.kh + ': đã có'); return; }
      const sh = f.insertSheet('LICH_DANG');
      sh.getRange(1, 1, 1, HEAD_MKT.length).setValues([HEAD_MKT]).setFontWeight('bold').setBackground('#14284b').setFontColor('#ffffff');
      sh.setFrozenRows(1);
      const list = a => SpreadsheetApp.newDataValidation().requireValueInList(a, true).setAllowInvalid(true).build();
      sh.getRange('D2:D2000').setDataValidation(list(KENH));
      sh.getRange('E2:E2000').setDataValidation(list(LOAI));
      sh.getRange('H2:H2000').setDataValidation(list(TRANG_THAI));
      sh.getRange('A2:A2000').setNumberFormat('dd/MM/yyyy');
      sh.getRange('I2:I2000').setNumberFormat('dd/MM/yyyy');
      sh.getRange('B2:B2000').setNumberFormat('HH:mm');
      sh.getRange('J2:J2000').setNumberFormat('HH:mm');
      log.push(n.kh + ': đã thêm');
    } catch (err) { log.push(n.kh + ': ' + err.message); }
  });
  Logger.log(log.join('\n'));
}

function nguon_(src) {
  return src.getDataRange().getValues().slice(1)
    .filter(r => String(r[0]).trim() && norm_(r[2] || 'co') !== 'khong')
    .map(r => ({ id: (String(r[0]).match(/\/d\/([\w-]{20,})/) || [])[1] || String(r[0]).trim(), kh: String(r[1] || '').trim() }));
}
function norm_(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim().replace(/\s+/g, '_'); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
