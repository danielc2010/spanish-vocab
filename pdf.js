/* 작은 PDF 만들기 (외부 라이브러리 없음). 기본 글꼴 Helvetica를 써서 영어와 스페인어만 됨 (한글은 안 됨).
   makePdf(제목, 묶음들) → Blob. 묶음 = 줄 배열이고, 한 묶음은 되도록 쪽이 나뉘지 않음.
   줄 = { t: 글, size, bold, color: [r, g, b] (0~1), indent, gap: 줄 위 여백 } */
window.makePdf = function (title, blocks) {
  const W = 612, H = 792, M = 54; // Letter 용지, 여백
  const MAP = { '€': 0x80, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97 };
  const enc = s => Array.from(String(s).normalize('NFC').replace(/→/g, '->').replace(/✗/g, 'x').replace(/\s+/g, ' ')).map(ch => {
    const c = ch.codePointAt(0);
    return MAP[ch] ? String.fromCharCode(MAP[ch]) : c < 127 || (c >= 160 && c < 256) ? ch : '?';
  }).join('');
  // Helvetica 글자 폭 (32~126)
  const WID = ('278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 '
    + '667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 '
    + '556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584').split(' ').map(Number);
  const width = (s, size, bold) => {
    let n = 0;
    for (const ch of s) {
      const c = ch.normalize('NFD').charCodeAt(0); // 악센트 글자는 원래 글자와 폭이 같음
      n += c >= 32 && c < 127 ? WID[c - 32] : c === 0x85 || c === 0x97 ? 1000 : 611;
    }
    return n * size / 1000 * (bold ? 1.08 : 1);
  };
  const wrap = (s, max, size, bold) => {
    const out = []; let line = '';
    for (let w of s.split(' ')) {
      while (width(w, size, bold) > max) { // 한 단어가 한 줄보다 길 때
        let k = w.length;
        while (k > 1 && width(w.slice(0, k), size, bold) > max) k--;
        if (line) { out.push(line); line = ''; }
        out.push(w.slice(0, k)); w = w.slice(k);
      }
      const next = line ? line + ' ' + w : w;
      if (width(next, size, bold) > max) { out.push(line); line = w; } else line = next;
    }
    return out.concat(line);
  };
  const str = s => '(' + s.replace(/[\\()]/g, '\\$&') + ')';
  const text = (s, x, y, size, bold, color) => `BT /F${bold ? 2 : 1} ${size} Tf ${(color || [0.1, 0.1, 0.12]).join(' ')} rg ${x} ${y.toFixed(1)} Td ${str(s)} Tj ET\n`;

  const pages = ['']; let y = H - M;
  const newPage = () => { pages.push(''); y = H - M; };
  for (const block of blocks) {
    const rows = block.flatMap(l => {
      const size = l.size || 11, x = M + (l.indent || 0);
      return wrap(enc(l.t), W - M - x, size, l.bold).map((s, i) => ({ s, x, size, l, h: size * 1.35 + (i ? 0 : l.gap || 0) }));
    });
    const need = rows.reduce((n, r) => n + r.h, 0);
    if (y - need < M && need < H - 2 * M && y < H - M) newPage();
    for (const r of rows) {
      if (y - r.h < M) newPage();
      y -= r.h;
      pages[pages.length - 1] += text(r.s, r.x, y, r.size, r.l.bold, r.l.color);
    }
  }
  const grey = [0.45, 0.45, 0.48];
  pages.forEach((p, i) => { pages[i] = p + text(`${enc(title)}  -  ${i + 1} / ${pages.length}`, M, 30, 9, false, grey); });

  const objs = ['<< /Type /Catalog /Pages 2 0 R /Lang (en) >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => 6 + i * 2 + ' 0 R').join(' ')}] >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Title ${str(enc(title))} >>`];
  pages.forEach((p, i) => objs.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`,
    `<< /Length ${p.length} >>\nstream\n${p}endstream`));
  let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const at = objs.map((o, i) => { const n = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return n; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}`
    + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([Uint8Array.from(out, ch => ch.charCodeAt(0))], { type: 'application/pdf' });
};
