(function() {
  'use strict';
  const converter = window.AirregiConverter;
  const $ = id => document.getElementById(id);
  const number = value => BigInt(value).toLocaleString('ja-JP');
  let files = [], result = null, generation = 0, page = 0;
  const pageSize = 50;
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function resetResult() {
    result = null; page = 0; $('download').disabled = true;
    $('result').hidden = true; $('preview-body').replaceChildren();
    $('errors').replaceChildren(); $('errors').hidden = true;
  }
  function fileList() {
    $('files').replaceChildren();
    files.forEach((file, index) => {
      const row = element('li', undefined, 'file-row');
      const name = element('span', file.name, 'filename');
      row.append(name, element('span', `${(file.size / 1024).toFixed(1)} KB`, 'file-size'));
      const remove = element('button', undefined, 'icon-button');
      remove.type = 'button'; remove.title = `${file.name}を外す`;
      remove.setAttribute('aria-label', `${file.name}を外す`);
      remove.append($('remove-icon').content.cloneNode(true));
      remove.addEventListener('click', () => { files.splice(index, 1); inspect(); });
      row.append(remove); $('files').append(row);
    });
    $('clear').disabled = !files.length;
  }
  function renderPreview() {
    const start = page * pageSize;
    $('preview-body').replaceChildren();
    result.records.slice(start, start + pageSize).forEach(record => {
      const row = element('tr');
      record.forEach((value, index) => row.append(element('td', index === 5 ? '未設定' :
        index >= 6 ? number(value) : String(value), index === 5 ? 'muted' : index >= 6 ? 'numeric' : '')));
      $('preview-body').append(row);
    });
    $('page-count').textContent = `${start + 1}–${Math.min(start + pageSize, result.records.length)} / ${result.records.length}件`;
    $('previous').disabled = page === 0;
    $('next').disabled = start + pageSize >= result.records.length;
  }
  async function inspect() {
    const run = ++generation;
    resetResult(); fileList();
    if (!files.length) { $('status').textContent = '未選択'; return; }
    const selected = files.slice();
    $('status').textContent = '検査中';
    const errors = [], batches = [];
    if (selected.length > converter.LIMITS.files) errors.push('単日CSVは最大12ファイルまでです。');
    if (selected.reduce((sum, file) => sum + file.size, 0) > converter.LIMITS.batchBytes) errors.push('選択ファイルの合計が100MBを超えています。日単位で分けてください。');
    if (!errors.length) for (const file of selected) {
      try {
        if (file.size > converter.LIMITS.fileBytes) throw new Error(`${file.name}: ファイルサイズが20MBを超えています。`);
        const bytes = new Uint8Array(await file.arrayBuffer());
        if (run !== generation) return;
        batches.push(await converter.readDailyAsync(file.name, bytes, {
          isCancelled: () => run !== generation,
          rowLimit: converter.LIMITS.rows - batches.reduce((sum, batch) => sum + batch.records.length, 0)
        }));
      } catch (error) { if (run !== generation) return; errors.push(error.message); break; }
      if (run !== generation) return;
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    if (run !== generation) return;
    if (!errors.length) try { result = converter.combine(batches); } catch (error) { errors.push(error.message); }
    if (errors.length) {
      errors.forEach(message => $('errors').append(element('li', message)));
      $('errors').hidden = false; $('status').textContent = '変換できません'; return;
    }
    $('status').textContent = '検査完了';
    $('dates').textContent = result.batches.map(batch => batch.date).join(' / ');
    $('file-count').textContent = result.batches.length;
    $('row-count').textContent = number(result.records.length);
    $('quantity').textContent = number(result.quantity);
    $('total').textContent = `¥${number(result.total)}`;
    $('encodings').textContent = [...new Set(result.batches.map(batch => batch.encoding === 'utf-8' ? 'UTF-8' : 'Shift_JIS'))].join(' / ');
    $('result').hidden = false; $('download').disabled = false; renderPreview();
  }
  function addFiles(chosen) {
    if (files.length + chosen.length > converter.LIMITS.files) {
      $('input-files').value = '';
      generation++; resetResult();
      $('errors').append(element('li', '単日CSVは最大12ファイルまでです。今回の追加分は選択に含めていません。'));
      $('errors').hidden = false; $('status').textContent = '変換できません'; return;
    }
    files.push(...Array.from(chosen)); $('input-files').value = ''; inspect();
  }
  $('input-files').addEventListener('change', event => addFiles(event.target.files));
  $('clear').addEventListener('click', () => { files = []; inspect(); });
  const drop = $('drop');
  drop.addEventListener('dragover', event => { event.preventDefault(); drop.classList.add('dragging'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragging'));
  drop.addEventListener('drop', event => { event.preventDefault(); drop.classList.remove('dragging'); addFiles(event.dataTransfer.files); });
  document.addEventListener('dragover', event => event.preventDefault());
  document.addEventListener('drop', event => event.preventDefault());
  $('previous').addEventListener('click', () => { page--; renderPreview(); });
  $('next').addEventListener('click', () => { page++; renderPreview(); });
  $('download').addEventListener('click', () => {
    if (!result) return;
    const url = URL.createObjectURL(new Blob([converter.outputCsv(result.records)], { type: 'text/csv;charset=utf-8' }));
    const link = element('a'); link.href = url; link.download = result.filename;
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $('status').textContent = 'CSVの保存を開始しました';
  });
})();
