(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../node_modules/papaparse'));
  else root.AirregiConverter = factory(root.Papa);
})(typeof globalThis !== 'undefined' ? globalThis : this, function(Papa) {
  'use strict';
  const HEADERS = ['年', '月', '日', '商品名', 'カテゴリ', '金額', '個数', '合計金額'];
  const REQUIRED = ['商品名', 'カテゴリー', '販売総売上', '販売商品数'];
  const LIMITS = Object.freeze({ files: 12, fileBytes: 20 * 1024 * 1024, batchBytes: 100 * 1024 * 1024, rows: 3000 });
  const CHUNK_SIZE = 64 * 1024;
  const MAX_INTEGER = 9007199254740991n;
  class ConversionError extends Error { constructor(message) { super(message); this.name = 'ConversionError'; } }
  const fail = message => { throw new ConversionError(message); };
  const normalize = value => String(value).normalize('NFKC').trim();

  function saleDate(name) {
    const match = /^商品別売上_(\d{8})-(\d{8})\.csv$/i.exec(String(name).normalize('NFKC'));
    if (!match) fail(`${name}: ファイル名は 商品別売上_YYYYMMDD-YYYYMMDD.csv にしてください。`);
    if (match[1] !== match[2]) fail(`${name}: 単日CSVのみ変換できます。日別に出力し直してください。`);
    const value = match[1], year = Number(value.slice(0, 4)), month = Number(value.slice(4, 6)), day = Number(value.slice(6));
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year < 1 || month < 1 || month > 12 || day < 1 || day > days[month - 1]) fail(`${name}: ファイル名の日付が存在しません。`);
    return { year, month, day, key: `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6)}` };
  }

  function integer(text, name, row, field, signed = false) {
    const value = normalize(text);
    if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(value)) fail(`${name}: ${row}行目の${field}が不正です。`);
    const [whole, fraction = ''] = value.replace(/,/g, '').split('.');
    if (/[1-9]/.test(fraction)) fail(`${name}: ${row}行目の${field}は整数で指定してください。`);
    const negative = whole.startsWith('-');
    const digits = whole.replace(/^[+-]?0*/, '') || '0';
    if (digits.length > 16) fail(`${name}: ${row}行目の${field}は保存可能な整数で指定してください。`);
    const number = BigInt((negative ? '-' : '') + digits);
    if (number > MAX_INTEGER || number < -MAX_INTEGER || (!signed && number < 0n)) fail(`${name}: ${row}行目の${field}は保存可能な整数で指定してください。`);
    return Number(number);
  }

  function sheetText(value) { return /^[=+\-@']/.test(value) ? "'" + value : value; }
  function textField(value, name, row, field, required) {
    const text = value.trim();
    if ((required && !text) || text.length > 100 || Array.from(text).some((ch) => ch.charCodeAt(0) <= 0x1f)) fail(`${name}: ${row}行目の${field}が空欄・長すぎる・制御文字を含む状態です。`);
    return sheetText(text);
  }

  const parseOptions = { delimiter: ',', header: false, dynamicTyping: false, skipEmptyLines: false };
  const malformed = name => `${name}: UTF-8またはShift_JISのエアレジCSVとして読めません。見出し・文字コード・引用符を確認してください。`;

  function decodeSource(bytes, name) {
    const date = saleDate(name);
    if (bytes.byteLength > LIMITS.fileBytes) fail(`${name}: ファイルサイズが20MBを超えています。`);
    for (const encoding of ['utf-8', 'shift_jis']) {
      try {
        const text = new TextDecoder(encoding, { fatal: true }).decode(bytes);
        const result = Papa.parse(text, { ...parseOptions, preview: 1 });
        if (result.errors.length || !result.data.length) continue;
        const header = result.data[0].map(normalize);
        if (REQUIRED.every(field => header.includes(field))) return { header, text, date, encoding };
      } catch (error) {
        if (!(error instanceof TypeError)) throw error;
      }
    }
    fail(malformed(name));
  }

  function collector(name, source, rowLimit = LIMITS.rows) {
    const { header, date, encoding } = source;
    const columns = Object.create(null);
    for (const field of REQUIRED) {
      if (header.filter(value => value === field).length !== 1) fail(`${name}: 必要な見出し「${field}」が重複しています。`);
      columns[field] = header.indexOf(field);
    }
    const records = [];
    let sourceRow = 0;
    function accept(row) {
      sourceRow++;
      if (sourceRow === 1 || !row.some(value => value.trim())) return;
      if (row.length !== header.length) fail(`${name}: ${sourceRow}行目の列数が見出しと一致しません。`);
      if (records.length >= rowLimit) fail(`${name}: 明細が3,000件を超えています。対象日を分けて変換してください。`);
      records.push([date.year, date.month, date.day,
        textField(row[columns['商品名']], name, sourceRow, '商品名', true),
        textField(row[columns['カテゴリー']], name, sourceRow, 'カテゴリー', false), '',
        integer(row[columns['販売商品数']], name, sourceRow, '販売商品数'),
        integer(row[columns['販売総売上']], name, sourceRow, '販売総売上', true)]);
    }
    function finish() {
      if (!records.length) fail(`${name}: 商品明細がありません。空の日の削除は変換では行いません。`);
      return { name, date: date.key, encoding, records };
    }
    return { accept, finish };
  }

  function readDaily(name, bytes) {
    const source = decodeSource(bytes, name), rows = collector(name, source);
    Papa.parse(source.text, { ...parseOptions, step(result) {
      if (result.errors.length) fail(malformed(name));
      rows.accept(result.data);
    } });
    return rows.finish();
  }

  function readDailyAsync(name, bytes, { isCancelled = () => false, rowLimit = LIMITS.rows } = {}) {
    return new Promise((resolve, reject) => {
      let settled = false;
      function cancelled() {
        if (!isCancelled()) return false;
        const error = new Error('CSV検査を中止しました。'); error.name = 'AbortError';
        settled = true; reject(error); return true;
      }
      if (cancelled()) return;
      const source = decodeSource(bytes, name), rows = collector(name, source, rowLimit);
      // Chunk boundaries yield to input events and discard cancelled selections.
      setTimeout(() => {
        if (cancelled()) return;
        Papa.parse(source.text, { ...parseOptions, chunkSize: CHUNK_SIZE,
          chunk(result, parser) {
            if (cancelled()) { parser.abort(); return; }
            try {
              if (result.errors.length) fail(malformed(name));
              result.data.forEach(rows.accept);
            } catch (error) { settled = true; reject(error); parser.abort(); return; }
            parser.pause();
            setTimeout(() => { if (cancelled()) parser.abort(); else parser.resume(); }, 0);
          },
          complete() {
            if (settled) return;
            try { settled = true; resolve(rows.finish()); } catch (error) { reject(error); }
          }
        });
      }, 0);
    });
  }

  function combine(batches) {
    if (!batches.length) fail('日別CSVを選択してください。');
    if (batches.length > LIMITS.files) fail('単日CSVは最大12ファイルまでです。');
    const days = new Set();
    for (const batch of batches) {
      if (days.has(batch.date)) fail(`${batch.date}: 同じ日のCSVが複数あります。採用する1ファイルに絞ってください。`);
      days.add(batch.date);
    }
    const sorted = batches.slice().sort((a, b) => a.date.localeCompare(b.date));
    const records = sorted.flatMap(batch => batch.records);
    if (records.length > LIMITS.rows) fail('統合後の明細が3,000件を超えています。対象日を分けて変換してください。');
    return { batches: sorted, records,
      quantity: records.reduce((sum, row) => sum + BigInt(row[6]), 0n).toString(),
      total: records.reduce((sum, row) => sum + BigInt(row[7]), 0n).toString(),
      filename: `日別統合売上_${sorted[0].date.replace(/-/g, '')}-${sorted[sorted.length - 1].date.replace(/-/g, '')}.csv` };
  }

  function outputCsv(records) {
    return '\ufeff' + Papa.unparse([HEADERS, ...records], { delimiter: ',', newline: '\r\n', quotes: false }) + '\r\n';
  }
  return Object.freeze({ HEADERS, LIMITS, ConversionError, saleDate, integer, sheetText, readDaily, readDailyAsync, combine, outputCsv });
});
