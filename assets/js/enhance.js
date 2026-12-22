
(function () {
  'use strict';

  // ================= 注入样式 =================
  const CSS = [
    // 日历标记点
    '.gm-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-left:5px;vertical-align:middle;box-shadow:0 0 0 2px rgba(255,255,255,.55);}',
    '.gm-dot-o{background:#ff9800;}',
    '.gm-dot-g{background:#2dd4a7;}',
    '.cal-legend .dot.gm-dot-o{background:#ff9800;}',
    '.cal-legend .dot.gm-dot-g{background:#2dd4a7;}',
    // 图片画廊
    '.gm-gal{width:100%;}',
    '.gm-gal-view{position:relative;border-radius:12px;overflow:hidden;background:#f1f5f9;min-height:160px;display:flex;align-items:center;justify-content:center;}',
    '.gm-gal-view img{max-width:100%;max-height:240px;display:block;cursor:zoom-in;}',
    '.gm-gal-tip{position:absolute;color:#8b97b3;font-size:12px;}',
    '.gm-gal-bar{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap;}',
    '.gm-gal-btn{border:1px solid rgba(120,140,180,.18);background:#fff;border-radius:10px;padding:5px 12px;font-size:12px;font-weight:700;color:#0d9488;}',
    '.gm-gal-btn:disabled{opacity:.4;cursor:default;}',
    '.gm-gal-cnt{font-size:12px;color:#64748b;margin:0 4px;}',
    // 密码小眼睛
    '.gm-pw{position:relative;display:flex;width:100%;}',
    '.gm-pw .input{flex:1;padding-right:38px;min-width:0;}',
    '.gm-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;padding:4px;line-height:0;cursor:pointer;}',
    // 忘记密码链接
    '#gm-forgot{display:block;text-align:center;font-size:13px;color:#6b7a91;margin-top:2px;}',
    '#gm-forgot:hover{color:#0d9488;}',
    '#gm-rec-back{display:block;text-align:center;font-size:13px;color:#6b7a91;}',
    '#gm-rec-back:hover{color:#0d9488;}',
    // 最小化按钮与还原小条
    '.gm-min{border:none;background:none;font-size:20px;font-weight:700;color:#8b97b3;line-height:1;padding:0 2px;cursor:pointer;}',
    '.gm-min:hover{color:#64748b;}',
    '.gm-pill-host{position:fixed;right:18px;bottom:18px;z-index:150;display:flex;flex-direction:column;gap:8px;align-items:flex-end;}',
    '.gm-pill{display:flex;align-items:center;gap:10px;background:#334155;color:#fff;padding:10px 14px;border-radius:14px;box-shadow:0 14px 34px rgba(40,60,100,.35);font-size:13px;font-weight:600;max-width:360px;}',
    '.gm-pill .gm-pill-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.gm-pill button{border:none;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;}',
    '.gm-pill-restore{background:#2dd4bf;color:#fff;}',
    '.gm-pill-discard{background:rgba(255,255,255,.16);color:#fff;}',
    // 菜单管理
    '.gm-nav-manage-btn{width:100%;margin-top:8px;font-size:12px;}',
    '.gm-nav-row{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px dashed rgba(120,140,180,.18);flex-wrap:wrap;}',
    '.gm-page .gm-nav-row{background:#fff;border:1px solid #e5eaf2;border-radius:10px;padding:9px 12px;margin-bottom:6px;}',
    '.gm-page .gm-nav-row.indent{margin-left:28px;background:#fafcff;}',
    '.gm-page .gm-nav-sec{margin:16px 0 8px;font-size:14px;}',
    '.gm-nav-row.indent{padding-left:22px;}',
    '.gm-nav-row .input{padding:6px 10px;font-size:12px;min-width:0;}',
    '.gm-nav-row .gm-ico-in{width:52px;flex:0 0 52px;text-align:center;}',
    '.gm-nav-row .gm-lab-in{flex:1 1 130px;}',
    '.gm-nav-row select.input{max-width:130px;}',
    '.gm-nav-del{border:none;background:none;color:#ff6b6b;font-weight:700;cursor:pointer;font-size:12px;white-space:nowrap;}',
    '.gm-nav-restore{border:none;background:none;color:#0d9488;font-weight:700;cursor:pointer;font-size:12px;white-space:nowrap;}',
    '.gm-nav-sec{font-weight:800;color:#243b53;margin:12px 0 4px;font-size:13px;}',
    '.gm-nav-add{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap;background:rgba(45,212,191,.07);border-radius:12px;padding:10px;}',
    '.gm-nav-add .gm-field{display:flex;flex-direction:column;gap:4px;}',
    '.gm-nav-add label{font-size:11px;color:#64748b;font-weight:700;}',
    // 自定义板块设计器与页面
    '.gm-dz-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed rgba(120,140,180,.18);flex-wrap:wrap;}',
    '.gm-dz-row .input{padding:6px 10px;font-size:12px;min-width:0;}',
    '.gm-dz-row .gm-dz-lab{flex:1 1 120px;}',
    '.gm-dz-row .gm-dz-opt{flex:1 1 150px;}',
    '.gm-dz-row select.input{max-width:112px;}',
    '.gm-dz-op{border:none;background:none;cursor:pointer;font-size:13px;color:#64748b;padding:2px 4px;}',
    '.gm-dz-op:hover{color:#0d9488;}',
    '.gm-dz-op.danger{color:#ff6b6b;}',
    '.gm-dz-req{display:flex;align-items:center;gap:3px;font-size:12px;color:#64748b;white-space:nowrap;}',
    '.gm-dz-sec{font-weight:800;color:#243b53;margin:14px 0 6px;font-size:13px;}',
    '.gm-dz-upt{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;color:#243b53;background:rgba(45,212,191,.07);border-radius:12px;padding:10px;}',
    '.gm-dz-upt label{display:flex;align-items:center;gap:5px;cursor:pointer;}',
    '.gm-dz-tip{font-size:12px;color:#64748b;line-height:1.7;}',
    '.gm-cm-thumb-ico{font-size:36px;}',
    // 移动按钮 + 密码删除确认
    '.gm-move{color:#0d9488;}',
    '.gm-move:hover{text-decoration:underline;}',
    '.gm-mv-warn{font-size:12px;color:#b45309;background:rgba(245,158,11,.08);border-radius:10px;padding:8px 10px;line-height:1.7;margin-bottom:10px;}',
    '#gm-pw-err{color:#ff6b6b;font-size:12px;margin-top:6px;min-height:16px;}',
    '#gm-pw-in{letter-spacing:1px;}',
    '.gm-chk-grid{display:flex;flex-direction:column;gap:10px;background:rgba(45,212,191,.07);border-radius:12px;padding:12px 14px;}',
    '.gm-chk-grid label{display:flex;align-items:center;gap:8px;font-size:13px;color:#243b53;cursor:pointer;font-weight:600;}',
    '.gm-chk-grid .gm-chk-sub{font-weight:400;font-size:12px;color:#64748b;}'
  ].join('\n');
  const styleTag = document.createElement('style');
  styleTag.textContent = CSS;
  document.head.appendChild(styleTag);

  // ================= 小工具 =================
  function esc(s) { return window.UI && UI.esc ? UI.esc(s) : String(s == null ? '' : s); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function padKey(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); } // m: 1-12
  function normDayKey(key) { // 原日历键为 "2025-11-3"（不补零），统一转补零格式
    const p = String(key).split('-').map(Number);
    if (p.length !== 3 || p.some(isNaN)) return '';
    return padKey(p[0], p[1], p[2]);
  }
  function modalBody() { return document.querySelector('#modal-root .modal-overlay .modal-body'); }

  const SEC_KEY = 'lili_gm_sec_v1';
  function readSec() { try { return JSON.parse(localStorage.getItem(SEC_KEY)) || {}; } catch (e) { return {}; } }
  function writeSec(o) { localStorage.setItem(SEC_KEY, JSON.stringify(o)); }
  function normAns(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ''); }

  // 小眼睛（默认灰色闭上=隐藏，点击睁开=显示）
  const SVG_CLOSED = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9aa5b5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  const SVG_OPEN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  function addEye(input) {
    if (!input || !input.parentNode) return;
    if (input.parentNode.querySelector && input.parentNode.querySelector('.gm-eye')) return;
    const wrap = document.createElement('div'); wrap.className = 'gm-pw';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'gm-eye'; btn.innerHTML = SVG_CLOSED; btn.title = '显示密码';
    btn.addEventListener('click', function () {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = show ? SVG_OPEN : SVG_CLOSED;
      btn.title = show ? '隐藏密码' : '显示密码';
    });
    wrap.appendChild(btn);
  }

  // ================= 功能 2：图片缩略图画廊 =================
  const galleryCapture = new WeakMap(); // container -> {files, opts}
  const origRenderFileList = window.UI.renderFileList;
  window.UI.renderFileList = function (container, files, opts) {
    try {
      if (container) galleryCapture.set(container, { files: files || [], opts: opts || {} });
      if (container && container.getAttribute && container.getAttribute('data-gm-gallery') === '1') {
        renderGallery(container, files || [], opts || {});
        return;
      }
    } catch (e) { /* 降级为原渲染 */ }
    return origRenderFileList(container, files, opts);
  };

  function renderGallery(container, files, opts) {
    container.innerHTML = '';
    if (!files.length) { container.innerHTML = '<span class="muted">暂无图片</span>'; return; }
    let cur = Math.min(Math.max(container._gmIdx || 0, 0), files.length - 1);
    const gal = document.createElement('div'); gal.className = 'gm-gal';
    gal.innerHTML =
      '<div class="gm-gal-view"><img alt="图片预览"><div class="gm-gal-tip">加载中…</div></div>' +
      '<div class="gm-gal-bar">' +
      '<button type="button" class="gm-gal-btn" data-nav="-1">‹ 上一张</button>' +
      '<span class="gm-gal-cnt"></span>' +
      '<button type="button" class="gm-gal-btn" data-nav="1">下一张 ›</button>' +
      '<button type="button" class="gm-gal-btn gm-gal-cover" title="选中的图片将作为列表/卡片的封面缩略图"></button>' +
      '<span style="flex:1"></span>' +
      (opts.allowRemove ? '<button type="button" class="gm-gal-btn gm-gal-del">✕ 删除本图</button>' : '') +
      '</div>';
    container.appendChild(gal);
    const img = gal.querySelector('img');
    const tip = gal.querySelector('.gm-gal-tip');
    const cnt = gal.querySelector('.gm-gal-cnt');
    const prev = gal.querySelector('[data-nav="-1"]');
    const next = gal.querySelector('[data-nav="1"]');
    const coverBtn = gal.querySelector('.gm-gal-cover');
    if (!opts.allowRemove) coverBtn.style.display = 'none'; // 只读模式（查看详情）不显示封面按钮
    let url = null;
    function refreshCover() {
      const isCover = !!container._gmCoverId && container._gmCoverId === files[cur].id;
      coverBtn.textContent = isCover ? '★ 封面图（点击取消）' : '⭐ 设为封面图';
      coverBtn.style.color = isCover ? '#f59e0b' : '';
    }
    coverBtn.addEventListener('click', function () {
      if (container._gmCoverId === files[cur].id) delete container._gmCoverId;
      else container._gmCoverId = files[cur].id;
      refreshCover();
    });
    function show(i) {
      cur = Math.min(Math.max(i, 0), files.length - 1);
      container._gmIdx = cur;
      cnt.textContent = (cur + 1) + ' / ' + files.length;
      prev.disabled = cur === 0;
      next.disabled = cur === files.length - 1;
      refreshCover();
      const f = files[cur];
      tip.style.display = ''; tip.textContent = '加载中…';
      img.removeAttribute('src');
      if (url) { try { URL.revokeObjectURL(url); } catch (e) {} url = null; }
      DB.getFile(f.id).then(function (rec) {
        if (!rec) { tip.textContent = '图片不存在'; return; }
        url = URL.createObjectURL(rec.blob);
        img.src = url; tip.style.display = 'none';
      });
    }
    img.addEventListener('click', function () { UI.previewFile(files[cur].id); });
    prev.addEventListener('click', function () { show(cur - 1); });
    next.addEventListener('click', function () { show(cur + 1); });
    const del = gal.querySelector('.gm-gal-del');
    if (del) del.addEventListener('click', function () {
      files.splice(cur, 1);
      if (opts.onChange) opts.onChange(files);
      renderGallery(container, files, opts);
    });
    show(cur);
  }

  function enableGallery(sel, coverId) {
    const c = document.querySelector(sel);
    if (!c) return;
    c.setAttribute('data-gm-gallery', '1');
    if (coverId) c._gmCoverId = coverId; else if (coverId === '') delete c._gmCoverId;
    const cap = galleryCapture.get(c);
    if (cap) renderGallery(c, cap.files, cap.opts);
  }

  // 卡片视图：把封面图替换为用户指定的那张（克隆替换，避免原 img 的异步赋值干扰）
  function applyCoverToCards(mod, body, items) {
    try {
      const cards = body.querySelectorAll('.px-card');
      if (!items.length || cards.length !== items.length) return;
      cards.forEach(function (card, i) {
        const d = (items[i] && items[i].data) || {};
        if (!d.coverId) return;
        const img = card.querySelector('.px-thumb img');
        if (!img) return;
        const fresh = img.cloneNode(false);
        fresh.removeAttribute('src');
        img.replaceWith(fresh);
        DB.getFile(d.coverId).then(function (f) {
          if (!f) return;
          const url = URL.createObjectURL(f.blob);
          if (mod._urls) mod._urls.push(url); // 交给原模块统一回收
          fresh.src = url;
        });
      });
    } catch (e) { /* 忽略 */ }
  }

  // ================= 功能 2：结束时间（非必填）+ 封面图 =================
  // 保存时把结束时间写进记录的 data.endDate、封面写进 data.coverId（均为新增字段，不改动任何原有字段）
  const origPutItem = window.DB.putItem.bind(window.DB);
  window.DB.putItem = function (rec) {
    try {
      if (rec && (rec.store === 'waichu' || rec.store === 'pinxuan')) {
        const inp = document.querySelector('#modal-root .modal-overlay [data-gm-end]');
        if (inp) {
          const v = (inp.value || '').trim();
          if (v) { rec.data = rec.data || {}; rec.data.endDate = v; }
          else if (rec.data) { delete rec.data.endDate; }
        }
        // 封面图：取当前编辑弹窗画廊中标记的封面文件 id
        const gal = document.querySelector('#modal-root .modal-overlay [data-gm-gallery]');
        if (gal) {
          const cid = gal._gmCoverId;
          if (cid && (rec.files || []).some(function (f) { return f.id === cid; })) rec.data.coverId = cid;
          else if (rec.data) delete rec.data.coverId;
        }
      }
    } catch (e) { /* 不影响原保存 */ }
    return origPutItem(rec);
  };

  function injectEndDate(prefill) {
    const body = modalBody();
    if (!body) return;
    const dateInput = body.querySelector('input[name=date]');
    if (!dateInput || body.querySelector('[data-gm-end]')) return;
    const row = dateInput.closest('.form-row');
    if (!row) return;
    const div = document.createElement('div');
    div.className = 'form-row';
    div.innerHTML = '<label>结束时间（选填，跨天时填写）</label>';
    const inp = document.createElement('input');
    inp.className = 'input'; inp.type = 'date'; inp.setAttribute('data-gm-end', '1');
    inp.value = prefill || '';
    div.appendChild(inp);
    row.insertAdjacentElement('afterend', div);
  }

  function showEndInDetail(detailKey) {
    const body = modalBody();
    if (!body) return;
    body.querySelectorAll('.detail-row').forEach(function (r) {
      const k = r.querySelector('.detail-k');
      if (!k || k.textContent !== detailKey) return;
      const end = r._gmEnd;
      if (!end) return;
      const v = r.querySelector('.detail-v');
      if (v) v.textContent = v.textContent.split(' 至 ')[0] + ' 至 ' + end;
    });
  }

  function appendEndToListBody(body, items, listSel, colIdx) {
    try {
      const tb = body.querySelector(listSel);
      if (!tb || !items.length || tb.children.length !== items.length) return;
      Array.prototype.forEach.call(tb.children, function (tr, i) {
        const end = items[i] && items[i].data && items[i].data.endDate;
        if (end && tr.children[colIdx]) tr.children[colIdx].textContent += ' 至 ' + end;
      });
    } catch (e) { /* 忽略 */ }
  }
  function appendEndToCards(body, items) {
    try {
      const cards = body.querySelectorAll('.px-card');
      if (!items.length || cards.length !== items.length) return;
      cards.forEach(function (card, i) {
        const end = items[i] && items[i].data && items[i].data.endDate;
        if (end) {
          const el = card.querySelector('.px-date');
          if (el) el.textContent += ' 至 ' + end;
        }
      });
    } catch (e) { /* 忽略 */ }
  }

  // ================= 功能 5：弹窗最小化（未保存内容不丢失） =================
  function pillHost() {
    let h = document.getElementById('gm-pill-host');
    if (!h) { h = document.createElement('div'); h.id = 'gm-pill-host'; h.className = 'gm-pill-host'; document.body.appendChild(h); }
    return h;
  }
  const origOpenModal = window.UI.openModal;
  window.UI.openModal = function (opts) {
    // 已有最小化的未保存窗口时，打开新弹窗前提醒，避免内容被静默覆盖
    const hiddenForm = document.querySelector('#modal-root .modal-overlay[style*="display: none"] form');
    if (hiddenForm && !window.confirm('存在已最小化的未保存窗口，打开新窗口将丢弃它的内容，是否继续？')) return null;
    const m = origOpenModal.apply(this, arguments);
    try {
      if (!m || !m.box) return m;
      const overlay = m.box.parentElement;
      const head = m.box.querySelector('.modal-head');
      const closeBtn = head.querySelector('.modal-close');
      const hasForm = !!m.body.querySelector('form');
      const discardMsg = '当前窗口有未保存的内容，关闭后将丢失，确定关闭吗？';
      // —— 最小化按钮 ——
      const minBtn = document.createElement('button');
      minBtn.type = 'button'; minBtn.className = 'gm-min';
      minBtn.title = '最小化（保留已填内容，可随时还原）'; minBtn.textContent = '−';
      head.insertBefore(minBtn, closeBtn);
      let pill = null;
      minBtn.addEventListener('click', function () {
        if (pill) return;
        overlay.style.display = 'none';
        pill = document.createElement('div');
        pill.className = 'gm-pill';
        pill.innerHTML = '<span class="gm-pill-t">' + esc(opts.title || '窗口') + '（未保存）</span>';
        const rb = document.createElement('button'); rb.className = 'gm-pill-restore'; rb.textContent = '还原';
        const db = document.createElement('button'); db.className = 'gm-pill-discard'; db.textContent = '丢弃';
        rb.addEventListener('click', function () { overlay.style.display = ''; pill.remove(); pill = null; });
        db.addEventListener('click', function () {
          if (hasForm && !window.confirm(discardMsg)) return;
          pill.remove(); pill = null; m.close();
        });
        pill.appendChild(rb); pill.appendChild(db);
        pillHost().appendChild(pill);
      });
      // —— 有表单的弹窗：× 与点击遮罩先确认，防误触丢失 ——
      if (hasForm) {
        const newClose = closeBtn.cloneNode(true); // 覆盖原关闭监听
        closeBtn.replaceWith(newClose);
        newClose.addEventListener('click', function () {
          if (!window.confirm(discardMsg)) return;
          if (pill) { pill.remove(); pill = null; }
          m.close();
        });
        overlay.addEventListener('click', function (e) {
          if (e.target === overlay && !window.confirm(discardMsg)) e.stopImmediatePropagation();
        }, true);
      }
    } catch (e) { /* 不影响原弹窗 */ }
    return m;
  };

  // ================= 功能 1：侧边目录自定义（增删 / 改名 / 新增项目与子项目） =================
  const NAV_KEY = 'lili_gm_nav_v1';
  let navCfg = null;
  function loadNav() {
    if (navCfg) return navCfg;
    try { const s = localStorage.getItem(NAV_KEY); if (s) { navCfg = JSON.parse(s); return navCfg; } } catch (e) {}
    return null;
  }
  function saveNav() { try { if (navCfg) localStorage.setItem(NAV_KEY, JSON.stringify(navCfg)); } catch (e) {} }
  function parseNavDOM() {
    const nav = document.getElementById('nav');
    if (!nav || !nav.children.length) return null;
    const readItem = function (el) {
      return { type: 'item', key: el.getAttribute('data-key'),
        label: (el.querySelector('.nav-label').textContent || '').trim(),
        icon: (el.querySelector('.nav-ico').textContent || '').trim(), hidden: false };
    };
    const cfg = [];
    Array.prototype.forEach.call(nav.children, function (el) {
      if (el.classList.contains('nav-group')) {
        const head = el.querySelector('.nav-group-head');
        cfg.push({ type: 'group', key: 'g_' + (head.querySelector('.nav-label').textContent || '').trim(),
          label: (head.querySelector('.nav-label').textContent || '').trim(),
          icon: (head.querySelector('.nav-ico').textContent || '').trim(), hidden: false,
          children: Array.prototype.map.call(el.querySelectorAll('.nav-item'), readItem) });
      } else if (el.classList.contains('nav-item')) cfg.push(readItem(el));
    });
    return cfg.length ? cfg : null;
  }
  function itemEl(node, depth) {
    const a = document.createElement('a');
    a.className = 'nav-item depth-' + depth;
    a.href = 'javascript:void(0)';
    a.setAttribute('data-key', node.route || node.key);
    a.innerHTML = '<span class="nav-ico">' + esc(node.icon || '•') + '</span><span class="nav-label">' + esc(node.label) + '</span>';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      const r = node.route || node.key;
      if (r && r.indexOf('gmmod_') === 0) goCustom(r.slice(6)); // 自定义板块
      else window.APP.go(r);
    });
    return a;
  }
  function renderCustomNav() {
    const nav = document.getElementById('nav');
    if (!nav || !navCfg) return;
    nav.innerHTML = '';
    nav.dataset.gmCustom = '1'; // 标记已接管，避免 Observer 重复处理
    navCfg.filter(function (n) { return !n.hidden; }).forEach(function (node) {
      if (node.type === 'group') {
        const wrap = document.createElement('div'); wrap.className = 'nav-group';
        const head = document.createElement('div'); head.className = 'nav-group-head';
        head.innerHTML = '<span class="nav-ico">' + esc(node.icon || '📂') + '</span>' +
          '<span class="nav-label">' + esc(node.label) + '</span><span class="nav-caret">▾</span>';
        head.addEventListener('click', function () { wrap.classList.toggle('collapsed'); });
        const body = document.createElement('div'); body.className = 'nav-group-body';
        (node.children || []).filter(function (c) { return !c.hidden; }).forEach(function (c) { body.appendChild(itemEl(c, 2)); });
        wrap.appendChild(head); wrap.appendChild(body);
        nav.appendChild(wrap);
      } else nav.appendChild(itemEl(node, 0));
    });
  }
  function titleFor(key) {
    let lbl = null;
    (navCfg || []).forEach(function (n) {
      if (n.type === 'item') { if ((n.route || n.key) === key) lbl = n.label; }
      else (n.children || []).forEach(function (c) { if ((c.route || c.key) === key) lbl = c.label; });
    });
    return lbl;
  }

  const ROUTE_OPTS = [
    ['home', '首页（日历仪表盘）'], ['laifang', '来访辅导'], ['waichu', '外出学习记录'], ['pinxuan', '品宣工作'],
    ['tuanyuan-zhuanjie', '团员转接'], ['tuanyuan-huodong', '团员活动记录'],
    ['xsh-mingdan', '学生会成员名单'], ['xinli', '校园心理文件'],
    ['__custom__', '＋ 新建自定义板块（设计录入界面）']
  ];
  // 菜单管理：以右侧整页形式呈现（非弹窗）
  function goNavManage() {
    if (!navCfg) { UI.toast('菜单尚未就绪，请稍后再试', 'error'); return; }
    const root = document.getElementById('content');
    if (!root) { UI.toast('页面尚未就绪，请稍后再试', 'error'); return; }
    document.querySelectorAll('.nav-item').forEach(function (el) { el.classList.remove('active'); });
    const pt = document.getElementById('page-title');
    if (pt) pt.textContent = '菜单管理';
    root.scrollTop = 0;
    root.innerHTML =
      '<div class="page-head"><div><h2>⚙ 菜单管理</h2>' +
      '<p class="page-desc">左侧目录的新建 / 改名 / 删除都在这里进行，改动即时生效；删除需输入登录密码确认。（增强脚本 v1.5）</p></div></div>' +
      '<div class="gm-page">' +
      '<div class="gm-nav-add" id="gm-nav-add-box">' +
      '<div class="gm-field"><label>名称</label><input class="input" id="gm-nav-add-lab" placeholder="新菜单名称" style="width:140px"></div>' +
      '<div class="gm-field"><label>图标</label><input class="input" id="gm-nav-add-ico" placeholder="📌" style="width:60px"></div>' +
      '<div class="gm-field"><label>指向模块</label><select class="input" id="gm-nav-add-route" style="width:170px">' +
      ROUTE_OPTS.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="gm-field"><label>位置</label><select class="input" id="gm-nav-add-pos" style="width:170px">' +
      '<option value="">一级菜单</option>' +
      navCfg.filter(function (n) { return n.type === 'group'; }).map(function (g) { return '<option value="' + esc(g.key) + '">' + esc(g.label) + '（子项目）</option>'; }).join('') +
      '</select></div>' +
      '<button class="btn btn-primary btn-sm" id="gm-nav-add" type="button">＋ 添加</button>' +
      '<button class="btn btn-sm" id="gm-nav-new" type="button" title="新建一个可自定义录入内容的板块（弹出设计录入界面）">🎨 新建板块</button>' +
      '</div><div class="gm-nav-sec">目录结构（分组下的缩进行为子项目）</div><div id="gm-nav-list"></div>' +
      '<div style="margin-top:14px;text-align:right"><button class="btn btn-sm" id="gm-nav-reset" type="button">恢复默认菜单</button></div>' +
      '</div>';
    const list = root.querySelector('#gm-nav-list');
        function drawList() {
          list.innerHTML = '';
          const sec1 = document.createElement('div'); sec1.className = 'gm-nav-sec'; sec1.textContent = '当前菜单'; list.appendChild(sec1);
          navCfg.forEach(function (node) {
            list.appendChild(rowEl(node, false, false));
            // 分组下的子项目也要列出（带"删除子项"按钮）；已删除的只在"已删除"区显示
            if (node.type === 'group' && !node.hidden) {
              (node.children || []).forEach(function (c) { if (!c.hidden) list.appendChild(rowEl(c, true, false)); });
            }
          });
          const hiddenAll = [];
          navCfg.forEach(function (node) {
            if (node.hidden) { hiddenAll.push(node); return; }
            (node.children || []).forEach(function (c) { if (c.hidden) hiddenAll.push(c); });
          });
          if (hiddenAll.length) {
            const sec2 = document.createElement('div'); sec2.className = 'gm-nav-sec'; sec2.textContent = '已删除（可恢复）'; list.appendChild(sec2);
            hiddenAll.forEach(function (node) { list.appendChild(rowEl(node, true, true)); });
          }
        }
        function rowEl(node, isChild, hiddenMode) {
          const row = document.createElement('div');
          row.className = 'gm-nav-row' + (isChild ? ' indent' : '');
          const ico = document.createElement('input');
          ico.className = 'input gm-ico-in'; ico.value = node.icon || ''; ico.title = '图标（emoji）';
          const lab = document.createElement('input');
          lab.className = 'input gm-lab-in'; lab.value = node.label; lab.title = '名称';
          row.appendChild(ico); row.appendChild(lab);
          ico.addEventListener('change', function () {
            node.icon = ico.value.trim() || (node.type === 'group' ? '📂' : '•');
            saveNav(); renderCustomNav();
          });
          lab.addEventListener('change', function () {
            const v = lab.value.trim();
            if (!v) { lab.value = node.label; UI.toast('名称不能为空', 'error'); return; }
            node.label = v; saveNav(); renderCustomNav(); UI.toast('已改名', 'success');
          });
          const del = document.createElement('button');
          del.className = 'gm-nav-del'; del.type = 'button'; del.textContent = hiddenMode ? '' : (isChild ? '删除子项' : '删除');
          del.addEventListener('click', function () {
            askPasswordDelete('删除确认 · ' + node.label,
              '确定要从左侧目录中删除「' + node.label + '」吗？删除后可在菜单管理的「已删除」区恢复。此操作需要验证登录密码。',
              function () { node.hidden = true; saveNav(); renderCustomNav(); drawList(); UI.toast('已删除「' + node.label + '」（可在已删除区恢复）', 'success'); });
          });
          if (!hiddenMode) row.appendChild(del);
          // 自定义板块：重新设计 / 删除板块
          if (!hiddenMode && node.route && node.route.indexOf('gmmod_') === 0) {
            const dz = document.createElement('button');
            dz.className = 'gm-nav-restore'; dz.type = 'button'; dz.textContent = '设计';
            dz.title = '重新设计该板块的录入界面（已录数据保留）';
            dz.addEventListener('click', function () {
              openDesigner({
                modKey: node.route.slice(6),
                navNode: node,
                onDone: function (mod) {
                  node.label = mod.label; node.icon = mod.icon;
                  saveNav(); renderCustomNav(); drawList();
                }
              });
            });
            row.appendChild(dz);
            const rm = document.createElement('button');
            rm.className = 'gm-nav-del'; rm.type = 'button'; rm.textContent = '删除板块';
            rm.addEventListener('click', function () {
              askPasswordDelete('删除自定义板块 · ' + node.label,
                '确定删除自定义板块「' + node.label + '」？其菜单入口和所有已录入的记录（含图片/文档附件）都将删除，不可恢复。此操作需要验证登录密码。',
                function () {
                  const idx = navCfg.indexOf(node);
                  if (idx > -1) navCfg.splice(idx, 1);
                  (function () { // 从分组中移除
                    navCfg.forEach(function (n) {
                      if (n.type === 'group' && n.children) {
                        const ci = n.children.indexOf(node);
                        if (ci > -1) n.children.splice(ci, 1);
                      }
                    });
                  })();
                  saveNav(); renderCustomNav(); drawList();
                  deleteCustomMod(node.route.slice(6));
                });
            });
            row.appendChild(rm);
          }
          const rst = document.createElement('button');
          rst.className = 'gm-nav-restore'; rst.type = 'button'; rst.textContent = '恢复';
          rst.addEventListener('click', function () { node.hidden = false; saveNav(); renderCustomNav(); drawList(); });
          row.appendChild(rst);
          return row;
        }
        drawList();
        // 把设计好的自定义板块挂到指定位置（顶层或分组子项目）
        function addModNode(mod, pos) {
          const node = { type: 'item', key: 'gmnav_' + Date.now(), label: mod.label, icon: mod.icon, route: 'gmmod_' + mod.key, hidden: false };
          if (pos) {
            const g = navCfg.filter(function (n) { return n.key === pos; })[0];
            if (g) (g.children = g.children || []).push(node);
          } else navCfg.push(node);
          saveNav(); renderCustomNav(); drawList();
        }
        // 同名菜单检测（防重复添加）
        function dupLabel(lab) {
          let found = false;
          const chk = function (n) { if (n.label === lab) found = true; (n.children || []).forEach(chk); };
          navCfg.forEach(chk);
          return found;
        }
        function navPos() { return root.querySelector('#gm-nav-add-pos').value; }
        // 🎨 新建板块：直接弹出设计录入界面
        root.querySelector('#gm-nav-new').addEventListener('click', function () {
          openDesigner({
            name: root.querySelector('#gm-nav-add-lab').value.trim(),
            icon: root.querySelector('#gm-nav-add-ico').value.trim() || '📌',
            onDone: function (mod) {
              addModNode(mod, navPos());
              root.querySelector('#gm-nav-add-lab').value = '';
              UI.toast('自定义板块「' + mod.label + '」已创建', 'success');
            }
          });
        });
        root.querySelector('#gm-nav-add').addEventListener('click', function () {
          const lab = root.querySelector('#gm-nav-add-lab').value.trim();
          if (!lab) { UI.toast('请填写新菜单名称', 'error'); return; }
          if (dupLabel(lab) && !window.confirm('菜单中已存在同名项目「' + lab + '」，仍要继续添加吗？')) return;
          const ico = root.querySelector('#gm-nav-add-ico').value.trim() || '📌';
          const route = root.querySelector('#gm-nav-add-route').value;
          const pos = root.querySelector('#gm-nav-add-pos').value;
          if (route === '__custom__') { // 新建自定义板块 → 打开设计器
            openDesigner({
              name: lab, icon: ico,
              onDone: function (mod) {
                addModNode(mod, pos);
                root.querySelector('#gm-nav-add-lab').value = '';
                UI.toast('自定义板块「' + mod.label + '」已创建', 'success');
              }
            });
            return;
          }
          const node = { type: 'item', key: 'gmnav_' + Date.now(), label: lab, icon: ico, route: route, hidden: false };
          if (pos) {
            const g = navCfg.filter(function (n) { return n.key === pos; })[0];
            if (g) (g.children = g.children || []).push(node);
          } else navCfg.push(node);
          saveNav(); renderCustomNav();
          root.querySelector('#gm-nav-add-lab').value = '';
          drawList(); UI.toast('已添加菜单「' + lab + '」', 'success');
        });
        root.querySelector('#gm-nav-reset').addEventListener('click', function () {
          if (!window.confirm('确定恢复默认菜单？所有改名、删除、新增（含自定义板块的菜单入口与设计配置）都会还原。')) return;
          localStorage.removeItem(NAV_KEY);
          localStorage.removeItem(MODS_KEY);
          location.reload();
        });
  }
  function injectNavManageBtn() {
    const side = document.querySelector('.sidebar');
    if (!side || side.querySelector('#gm-nav-manage')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn btn-sm gm-nav-manage-btn'; b.id = 'gm-nav-manage'; b.textContent = '⚙ 菜单管理';
    b.addEventListener('click', goNavManage);
    const foot = side.querySelector('.side-foot');
    if (foot) side.insertBefore(b, foot); else side.appendChild(b);
  }

  // 导航渲染同步：原菜单渲染完成后解析为可编辑配置；已有自定义配置则直接接管渲染
  let navSyncing = false;
  function syncNav() {
    if (navSyncing) return;
    const nav = document.getElementById('nav');
    if (!nav || nav.dataset.gmCustom === '1') return;
    if (!nav.children.length) return;
    navSyncing = true;
    try {
      const saved = loadNav();
      if (saved) {
        renderCustomNav(); // 用户已自定义过 → 接管渲染
      } else {
        navCfg = parseNavDOM(); // 首次：解析默认菜单结构并保存
        if (navCfg) saveNav();
      }
    } catch (e) { /* 保留原菜单 */ }
    navSyncing = false;
  }


  // ================= 功能 1：日历橙/绿标记点 =================
  function ensureCalendarLegend() {
    const lg = document.querySelector('.cal-legend');
    if (lg && !lg.querySelector('.gm-lg')) {
      lg.insertAdjacentHTML('beforeend',
        '<span class="lg gm-lg"><i class="dot gm-dot-o"></i>来访辅导</span>' +
        '<span class="lg gm-lg"><i class="dot gm-dot-g"></i>其他工作</span>');
    }
  }

  let annotateToken = 0;
  function annotateCalendar() {
    ensureCalendarLegend();
    const grid = document.getElementById('cal-grid');
    if (!grid) return;
    const y = window.Calendar.year, m = window.Calendar.month; // m: 0-11
    const token = ++annotateToken;
    // 自定义板块（按设计器里的日期/日期区间字段标注绿点）
    const cmMods = Object.keys(loadMods()).map(function (k) { return loadMods()[k]; });
    Promise.all([
      DB.getItems('laifang'),
      DB.getItems('waichu'),
      DB.getItems('pinxuan'),
      DB.getItems('huodong'),
      DB.getAllDays()
    ].concat(cmMods.map(function (mod) { return DB.getItems('gmmod_' + mod.key); }))).then(function (res) {
      // 月份已切换或网格已重建则放弃本次标注
      if (token !== annotateToken) return;
      const gridNow = document.getElementById('cal-grid');
      if (!gridNow || gridNow !== grid || window.Calendar.year !== y || window.Calendar.month !== m) return;

      const orange = new Set(), green = new Set();
      (res[0] || []).forEach(function (it) { // 来访辅导 → 橙
        const d = ((it.data && it.data.visitTime) || '').slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) orange.add(d);
      });
      function addRange(d1, d2, set) { // 含结束时间的跨天区间 → 绿
        if (!d1 || !/^\d{4}-\d{2}-\d{2}$/.test(d1)) return;
        const start = new Date(d1 + 'T00:00:00');
        let end = start;
        if (d2 && /^\d{4}-\d{2}-\d{2}$/.test(d2) && d2 >= d1) end = new Date(d2 + 'T00:00:00');
        for (let cur = new Date(start); cur <= end && cur - start < 400 * 86400000; cur.setDate(cur.getDate() + 1)) {
          set.add(padKey(cur.getFullYear(), cur.getMonth() + 1, cur.getDate()));
        }
      }
      (res[1] || []).forEach(function (it) { const d = it.data || {}; addRange(d.date, d.endDate, green); }); // 外出学习
      (res[2] || []).forEach(function (it) { const d = it.data || {}; addRange(d.date, d.endDate, green); }); // 品宣
      (res[3] || []).forEach(function (it) { const d = it.data || {}; addRange(d.date, '', green); });        // 团员活动
      (res[4] || []).forEach(function (day) {                                                                 // 日历个人事项
        if ((day.items || []).length) { const k = normDayKey(day.date); if (k) green.add(k); }
      });
      cmMods.forEach(function (mod, mi) {                                                                     // 自定义板块
        const cf = calFieldOf(mod);
        if (!cf) return;
        ((res[5 + mi]) || []).forEach(function (it) {
          const d = it.data || {};
          addRange(d[cf.id], cf.type === 'daterange' ? (d[cf.id + '_end'] || '') : '', green);
        });
      });

      const cells = Array.prototype.filter.call(grid.children, function (c) { return !c.classList.contains('blank'); });
      cells.forEach(function (cell, i) {
        const num = cell.querySelector('.cal-num');
        if (!num) return;
        cell.querySelectorAll('.gm-dot').forEach(function (x) { x.remove(); });
        const key = padKey(y, m + 1, i + 1);
        if (orange.has(key)) num.insertAdjacentHTML('beforeend', '<i class="gm-dot gm-dot-o" title="来访辅导"></i>');
        if (green.has(key)) num.insertAdjacentHTML('beforeend', '<i class="gm-dot gm-dot-g" title="其他工作"></i>');
      });
    }).catch(function () { /* 静默 */ });
  }

  // ================= 功能 3：学期归档下载（ZIP） =================
  function sanitizeName(s) {
    return String(s == null ? '' : s).replace(/[\\/:*?"<>|\r\n]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || '未命名';
  }
  function makeNamer() {
    const used = {};
    return function (folder, name) {
      const dot = name.lastIndexOf('.');
      const base = dot > 0 ? name.slice(0, dot) : name;
      const ext = dot > 0 ? name.slice(dot) : '';
      let n = name, i = 2;
      while (used[folder + '/' + n]) { n = base + '(' + i + ')' + ext; i++; }
      used[folder + '/' + n] = 1;
      return n;
    };
  }
  function cnDate(s) { // 2025-09-01 → 2025年09月01日
    const p = String(s || '').split('-');
    return p.length === 3 ? p[0] + '年' + p[1] + '月' + p[2] + '日' : String(s || '');
  }
  function defaultSemester() {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth(); // 0-11
    if (m >= 8) return { from: y + '-09-01', to: (y + 1) + '-01-31' };   // 秋季学期
    if (m <= 1) return { from: (y - 1) + '-09-01', to: y + '-01-31' };
    return { from: y + '-02-01', to: y + '-07-31' };                     // 春季学期
  }

  async function buildZip(from, to, onProgress) {
    if (!window.JSZip) throw new Error('打包组件未加载（需联网加载 JSZip）');
    const zip = new window.JSZip();
    zip.folder('来访记录'); zip.folder('品宣'); zip.folder('外出学习'); zip.folder('团员工作');
    const name = makeNamer();
    const say = function (msg) { if (onProgress) onProgress(msg); };
    const inRange = function (d1, d2) { // 记录起止区间与所选范围有交集即导出
      if (!d1) return false;
      const e = (d2 && d2 >= d1) ? d2 : d1;
      return d1 <= to && e >= from;
    };
    const addFiles = async function (folder, folderPath, files) {
      for (const f of (files || [])) {
        const rec = await DB.getFile(f.id);
        if (rec && rec.blob) folder.file(name(folderPath, sanitizeName(f.name)), rec.blob);
      }
    };

    // —— 来访记录 ——
    const laifang = (await DB.getItems('laifang')) || [];
    for (let i = 0; i < laifang.length; i++) {
      const d = laifang[i].data || {};
      const day = (d.visitTime || '').slice(0, 10);
      if (!inRange(day)) continue;
      say('正在收集 来访记录（' + (i + 1) + '/' + laifang.length + '）…');
      let t = '来访辅导记录\n================\n';
      t += '姓名：' + (d.name || '') + '\n性别：' + (d.gender || '') + '\n年龄：' + (d.age != null ? d.age : '') + '\n班级：' + (d.className || '') +
        '\n来访时间：' + (d.visitTime || '') + '\n问题类型：' + (d.problem || '') + '\n来访次数：' + (d.count != null ? d.count : '') +
        '\n\n来访记录：\n' + (d.record || '');
      zip.folder('来访记录').file(name('来访记录', sanitizeName((d.name || '来访') + '_' + day) + '.txt'), t);
    }

    // —— 品宣 ——
    const px = (await DB.getItems('pinxuan')) || [];
    for (let i = 0; i < px.length; i++) {
      const d = px[i].data || {};
      if (!inRange(d.date, d.endDate)) continue;
      say('正在收集 品宣（' + (i + 1) + '/' + px.length + '）…');
      const sub = '品宣/' + sanitizeName((d.date || '') + '_' + (d.theme || '记录'));
      let t = '品宣工作记录\n================\n工作主题：' + (d.theme || '') + '\n日期：' + (d.date || '') +
        (d.endDate ? '\n结束时间：' + d.endDate : '') + '\n简要内容：' + (d.content || '');
      const fs = px[i].files || [];
      if (fs.length) t += '\n附件：' + fs.map(function (f) { return f.name; }).join('、');
      zip.folder(sub).file(name(sub, '记录信息.txt'), t);
      await addFiles(zip.folder(sub), sub, fs);
    }

    // —— 外出学习 ——
    const wc = (await DB.getItems('waichu')) || [];
    for (let i = 0; i < wc.length; i++) {
      const d = wc[i].data || {};
      if (!inRange(d.date, d.endDate)) continue;
      say('正在收集 外出学习（' + (i + 1) + '/' + wc.length + '）…');
      const sub = '外出学习/' + sanitizeName((d.date || '') + '_' + (d.theme || '记录'));
      let t = '外出学习记录\n================\n学习主题：' + (d.theme || '') + '\n地点：' + (d.place || '') +
        '\n时间：' + (d.date || '') + (d.endDate ? ' 至 ' + d.endDate : '') + '\n学习内容介绍：' + (d.content || '');
      const fs = wc[i].files || [];
      if (fs.length) t += '\n照片：' + fs.map(function (f) { return f.name; }).join('、');
      zip.folder(sub).file(name(sub, '记录信息.txt'), t);
      await addFiles(zip.folder(sub), sub, fs);
    }

    // —— 团员工作（活动记录 + 转接） ——
    const hd = (await DB.getItems('huodong')) || [];
    for (let i = 0; i < hd.length; i++) {
      const d = hd[i].data || {};
      if (!inRange(d.date)) continue;
      say('正在收集 团员活动记录（' + (i + 1) + '/' + hd.length + '）…');
      const sub = '团员工作/团员活动记录/' + sanitizeName((d.date || '') + '_' + (d.name || '活动'));
      let t = '团员活动记录\n================\n活动名称：' + (d.name || '') + '\n日期：' + (d.date || '') +
        '\n地点：' + (d.place || '') + '\n参与人数：' + (d.count || '') + '\n活动内容：' + (d.content || '');
      const fs = hd[i].files || [];
      if (fs.length) t += '\n附件：' + fs.map(function (f) { return f.name; }).join('、');
      zip.folder(sub).file(name(sub, '记录信息.txt'), t);
      await addFiles(zip.folder(sub), sub, fs);
    }
    const zj = (await DB.getItems('zhuanjie')) || [];
    for (let i = 0; i < zj.length; i++) {
      say('正在收集 团员转接（' + (i + 1) + '/' + zj.length + '）…');
      await addFiles(zip.folder('团员工作/团员转接'), '团员工作/团员转接', zj[i].files);
    }

    // —— 自定义板块（每个板块一个文件夹） ——
    const cmMods = Object.keys(loadMods()).map(function (k) { return loadMods()[k]; });
    for (const mod of cmMods) {
      const its = (await DB.getItems('gmmod_' + mod.key)) || [];
      const folderName = sanitizeName(mod.label);
      zip.folder(folderName);
      const cf = calFieldOf(mod);
      for (let i = 0; i < its.length; i++) {
        const d = its[i].data || {};
        const day = cf ? (d[cf.id] || '') : '';
        if (cf && !inRange(day, cf.type === 'daterange' ? (d[cf.id + '_end'] || '') : '')) continue;
        say('正在收集 ' + mod.label + '（' + (i + 1) + '/' + its.length + '）…');
        const title0 = mod.fields.length ? (fmtVal(mod.fields[0], d) || '记录') : '记录';
        const sub = folderName + '/' + sanitizeName((day || '') + '_' + title0);
        let t = mod.label + '\n================\n';
        mod.fields.forEach(function (f) { t += f.label + '：' + fmtVal(f, d) + '\n'; });
        const allFs = [].concat(d.__imgs || [], d.__docs || [], d.__sheets || []);
        if (allFs.length) t += '附件：' + allFs.map(function (f) { return f.name; }).join('、') + '\n';
        zip.folder(sub).file(name(sub, '记录信息.txt'), t);
        await addFiles(zip.folder(sub), sub, allFs);
      }
    }

    say('正在压缩打包…');
    return await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  function openExportModal() {
    const def = defaultSemester();
    const html = '<div class="form">' +
      '<div class="form-row"><label>开始日期</label><input class="input" type="date" id="gm-exp-from" value="' + def.from + '"></div>' +
      '<div class="form-row"><label>结束日期</label><input class="input" type="date" id="gm-exp-to" value="' + def.to + '"></div>' +
      '<div class="form-row full muted" style="font-size:12px;line-height:1.7">将按所选日期范围导出一个压缩包，内含「来访记录」「品宣」「外出学习」「团员工作」四个固定文件夹、你自己创建的自定义板块各一个文件夹，以及各自的照片 / 文档附件（按记录日期与记录起止区间判断归属）。默认已按当前学期预填。</div>' +
      '</div>';
    UI.openModal({
      title: '学期归档下载', body: html,
      footer: '<button class="btn" id="gm-exp-cancel">取消</button><button class="btn btn-primary" id="gm-exp-go">开始打包下载</button>',
      onMount: function (ctx) {
        ctx.foot.querySelector('#gm-exp-cancel').addEventListener('click', ctx.close);
        ctx.foot.querySelector('#gm-exp-go').addEventListener('click', async function () {
          const from = ctx.body.querySelector('#gm-exp-from').value;
          const to = ctx.body.querySelector('#gm-exp-to').value;
          if (!from || !to || from > to) { UI.toast('请选择有效的日期范围', 'error'); return; }
          const btn = ctx.foot.querySelector('#gm-exp-go');
          btn.disabled = true; btn.textContent = '准备中…';
          try {
            const blob = await buildZip(from, to, function (msg) { btn.textContent = msg; });
            const filename = cnDate(from) + '-' + cnDate(to) + '-工作台归档.zip';
            saveBlob(blob, filename);
            UI.toast('归档已生成：' + filename, 'success');
            ctx.close();
          } catch (err) {
            UI.toast('打包失败：' + (err && err.message || err), 'error');
            btn.disabled = false; btn.textContent = '开始打包下载';
          }
        });
      }
    });
  }

  // ================= 功能 4：保密问题找回密码 =================
  function readCreds() {
    try { return JSON.parse(localStorage.getItem('lili_auth')) || null; } catch (e) { return null; }
  }
  function writePassword(newP) {
    const c = readCreds() || { username: 'lili-home', password: 'xinli@980' };
    c.password = newP;
    localStorage.setItem('lili_auth', JSON.stringify(c));
  }
  let lastLoginCb = null;

  function showRecovery() {
    const card = document.querySelector('.login-screen .login-card');
    if (!card) return;
    const sec = readSec();
    let html;
    if (!sec.q) {
      html = '<div class="login-logo">🔑</div><h1 class="login-title">找回密码</h1>' +
        '<p class="login-sub">尚未设置保密问题，暂时无法通过此方式找回。<br>请先用原密码登录后，在右上角「账户设置」中设置保密问题。</p>' +
        '<button class="btn login-btn" id="gm-rec-back-btn">返回登录</button>';
    } else {
      html = '<div class="login-logo">🔑</div><h1 class="login-title">找回密码</h1>' +
        '<p class="login-sub">保密问题：' + esc(sec.q) + '</p>' +
        '<form class="login-form" id="gm-rec-form">' +
        '<div class="login-field gm-rec-step1"><label>保密答案</label>' +
        '<input class="input login-input" id="gm-rec-ans" placeholder="请输入保密答案"></div>' +
        '<div class="gm-rec-step2" style="display:none">' +
        '<div class="login-field"><label>新密码</label><input class="input login-input" id="gm-rec-p1" type="password" placeholder="请输入新密码"></div>' +
        '<div class="login-field"><label>确认新密码</label><input class="input login-input" id="gm-rec-p2" type="password" placeholder="请再次输入新密码"></div>' +
        '</div>' +
        '<button class="btn btn-primary login-btn" id="gm-rec-next" type="submit">下一步</button>' +
        '<div class="login-err" id="gm-rec-err"></div>' +
        '<a href="javascript:void(0)" id="gm-rec-back">‹ 返回登录</a>' +
        '</form>';
    }
    card.innerHTML = html;
    const backBtn = card.querySelector('#gm-rec-back-btn');
    if (backBtn) backBtn.addEventListener('click', function () { window.Auth.showLogin(lastLoginCb); });
    const backLink = card.querySelector('#gm-rec-back');
    if (backLink) backLink.addEventListener('click', function () { window.Auth.showLogin(lastLoginCb); });
    const p1 = card.querySelector('#gm-rec-p1'), p2 = card.querySelector('#gm-rec-p2');
    if (p1) addEye(p1); if (p2) addEye(p2);
    const form = card.querySelector('#gm-rec-form');
    if (!form) return;
    let step = 1;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const err = card.querySelector('#gm-rec-err');
      err.textContent = ''; err.classList.remove('show');
      if (step === 1) {
        if (normAns(card.querySelector('#gm-rec-ans').value) !== normAns(sec.a)) {
          err.textContent = '保密答案不正确'; err.classList.add('show'); return;
        }
        card.querySelector('.gm-rec-step1').style.display = 'none';
        card.querySelector('.gm-rec-step2').style.display = '';
        card.querySelector('#gm-rec-next').textContent = '重 置 密 码';
        step = 2;
        p1.focus();
      } else {
        const a = p1.value, b = p2.value;
        if (!a) { err.textContent = '请输入新密码'; err.classList.add('show'); return; }
        if (a !== b) { err.textContent = '两次输入的新密码不一致'; err.classList.add('show'); return; }
        writePassword(a);
        UI.toast('密码已重置，请使用新密码登录', 'success');
        window.Auth.showLogin(lastLoginCb);
      }
    });
  }

  function enhanceLoginScreen() {
    const screen = document.querySelector('.login-screen');
    if (!screen || screen.querySelector('#gm-forgot')) return;
    const err = screen.querySelector('#login-err');
    if (err && !screen.querySelector('#gm-forgot')) {
      err.insertAdjacentHTML('afterend', '<a href="javascript:void(0)" id="gm-forgot">忘记密码？</a>');
      screen.querySelector('#gm-forgot').addEventListener('click', showRecovery);
    }
    const pw = screen.querySelector('#login-pass');
    if (pw) addEye(pw);
  }

  // ================= 账户设置注入（归档下载 + 保密问题） =================
  function enhanceAccountModal() {
    const body = modalBody();
    if (!body || body.querySelector('#gm-sec-save')) return;
    const foot = document.querySelector('#modal-root .modal-overlay .modal-foot');
    const sec = readSec();
    const secDiv = document.createElement('div');
    secDiv.className = 'form-row full';
    secDiv.innerHTML =
      '<label style="margin-top:4px">保密问题（用于忘记密码时找回）</label>' +
      '<input class="input" id="gm-sec-q" placeholder="例如：我的第一所小学的名字" value="' + esc(sec.q || '') + '">' +
      '<input class="input" id="gm-sec-a" placeholder="' + (sec.q ? '已设置，重填答案可修改' : '设置保密答案') + '" style="margin-top:8px">' +
      '<div style="margin-top:10px"><button class="btn btn-sm" id="gm-sec-save">保存保密问题</button></div>';
    body.appendChild(secDiv);
    body.querySelector('#gm-sec-save').addEventListener('click', function () {
      const q = body.querySelector('#gm-sec-q').value.trim();
      const a = body.querySelector('#gm-sec-a').value.trim();
      if (!q || !a) { UI.toast('问题和答案都需要填写', 'error'); return; }
      writeSec({ q: q, a: a });
      UI.toast('保密问题已保存', 'success');
    });
    if (foot) {
      const b = document.createElement('button');
      b.className = 'btn'; b.id = 'gm-export-btn'; b.textContent = '📦 学期归档下载';
      b.addEventListener('click', openExportModal);
      foot.insertBefore(b, foot.firstChild);
    }
    ['#ac-old', '#ac-new', '#ac-conf'].forEach(function (id) { addEye(body.querySelector(id)); });
  }

  // ================= 功能 6：自定义板块（设计器 + 运行时） =================
  const MODS_KEY = 'lili_gm_mods_v1';
  function loadMods() { try { return JSON.parse(localStorage.getItem(MODS_KEY)) || {}; } catch (e) { return {}; } }
  function saveMods(m) { try { localStorage.setItem(MODS_KEY, JSON.stringify(m)); } catch (e) {} }
  const FIELD_TYPES = [
    ['text', '单行文本'], ['longtext', '多行文本'], ['date', '日期'], ['daterange', '日期区间'],
    ['number', '数字'], ['select', '下拉选择'], ['check', '勾选（是/否）']
  ];
  const DOC_ACCEPT = '.doc,.docx,.pdf,.txt,.md,.ppt,.pptx,.xls,.xlsx,.csv'; // 「上传文件」：文档+表格通吃
  const SHEET_ACCEPT = '.xls,.xlsx,.csv';

  function calFieldOf(mod) { // 日历标记使用的字段：第一个日期/日期区间字段
    const fs = (mod.fields || []).filter(function (f) { return f.type === 'date' || f.type === 'daterange'; });
    return fs[0] || null;
  }
  function fmtVal(f, d) { // 按字段类型格式化展示值
    let v = d[f.id];
    if (f.type === 'daterange') {
      const e = d[f.id + '_end'];
      return v ? (v + (e ? ' 至 ' + e : '')) : '';
    }
    if (f.type === 'check') return v ? '是' : '';
    return v == null ? '' : String(v);
  }

  // ---------- 删除自定义板块（含数据） ----------
  async function deleteCustomMod(modKey) {
    const mods = loadMods(); delete mods[modKey]; saveMods(mods);
    try {
      const items = (await DB.getItems('gmmod_' + modKey)) || [];
      for (const it of items) for (const sec of ['__imgs', '__docs', '__sheets']) {
        for (const f of ((it.data && it.data[sec]) || [])) DB.deleteFile(f.id);
      }
      for (const it of items) await DB.deleteItem(it.id);
    } catch (e) { /* 数据清理失败不影响菜单 */ }
    UI.toast('板块已删除', 'success');
  }

  // ---------- 设计器 ----------
  function openDesigner(opts) {
    opts = opts || {};
    const mods = loadMods();
    const editing = opts.modKey && mods[opts.modKey] ? mods[opts.modKey] : null;
    const eFields = editing ? (editing.fields || []) : [];
    const has = function (pred) { return eFields.some(pred); };
    const upt = editing ? Object.assign({ img: true, doc: false, sheet: false }, editing.uploads || {}) : { img: false, doc: false, sheet: false };
    const chk = editing ? {
      topic: has(function (f) { return f.id === 'f_topic' || f.label === '主题'; }),
      date: has(function (f) { return f.type === 'date' || f.type === 'daterange'; }),
      place: has(function (f) { return f.id === 'f_place' || f.label === '地点'; })
    } : { topic: true, date: true, place: false };
    // 旧版设计器创建的板块可能含其他自定义字段，编辑时给出提示
    const legacyExtra = editing && eFields.some(function (f) {
      return ['f_topic', 'f_date', 'f_place'].indexOf(f.id) === -1 && ['主题', '时间', '地点'].indexOf(f.label) === -1;
    });

    const html =
      '<div class="gm-dz-tip">勾选这个板块需要录入的内容，保存后录入界面按勾选自动生成。主题为必填；勾选「时间」的记录会自动出现在首页日历（绿点）；以后可在「菜单管理 → 设计」随时调整勾选，已录数据不会丢失。</div>' +
      '<div class="gm-nav-add" style="margin-top:8px">' +
      '<div class="gm-field"><label>板块名称</label><input class="input" id="gm-dz-lab" style="width:150px" value="' + esc(editing ? editing.label : (opts.name || '')) + '" placeholder="例如：个案研讨会"></div>' +
      '<div class="gm-field"><label>图标</label><input class="input" id="gm-dz-ico" style="width:60px" value="' + esc(editing ? editing.icon : (opts.icon || '📌')) + '"></div>' +
      '</div>' +
      '<div class="gm-dz-sec">设计录入界面（勾选后出现在录入页）</div>' +
      '<div class="gm-chk-grid">' +
      '<label><input type="checkbox" id="gm-dz-topic" ' + (chk.topic ? 'checked' : '') + '>1️⃣ 主题 <span class="gm-chk-sub">（必填，列表首列 / 卡片标题）</span></label>' +
      '<label><input type="checkbox" id="gm-dz-date" ' + (chk.date ? 'checked' : '') + '>2️⃣ 时间 <span class="gm-chk-sub">（日期选择，自动上首页日历绿点）</span></label>' +
      '<label><input type="checkbox" id="gm-dz-place" ' + (chk.place ? 'checked' : '') + '>3️⃣ 地点</label>' +
      '<label><input type="checkbox" id="gm-dz-uimg" ' + (upt.img ? 'checked' : '') + '>4️⃣ 上传图片 <span class="gm-chk-sub">（多图缩略画廊，可设封面图）</span></label>' +
      '<label><input type="checkbox" id="gm-dz-udoc" ' + (upt.doc ? 'checked' : '') + '>5️⃣ 上传文件 <span class="gm-chk-sub">（Word / PDF / PPT / Excel / CSV / 文本，可在线预览下载）</span></label>' +
      '</div>' +
      (legacyExtra ? '<div class="gm-dz-tip" style="margin-top:8px;color:#b45309">✏️ 该板块由旧版设计器创建，含其他自定义录入项；保存后将按本次勾选重置录入项（原数据仍保留在记录里，不会被删除）。</div>' : '') +
      (editing && upt.sheet ? '<div class="gm-dz-tip" style="margin-top:8px;color:#b45309">该板块已开启「表格上传」，将自动保留在「上传文件」中。</div>' : '');

    openStackedModal({
      title: editing ? '设计板块：' + editing.label : '设计录入界面 · 新建自定义板块', body: html, wide: true,
      footer: '<button class="btn" id="gm-dz-cancel">取消</button><button class="btn btn-primary" id="gm-dz-save">保存设计</button>',
      onMount: function (ctx) {
        ctx.foot.querySelector('#gm-dz-cancel').addEventListener('click', ctx.close);
        ctx.foot.querySelector('#gm-dz-save').addEventListener('click', function () {
          const label = ctx.body.querySelector('#gm-dz-lab').value.trim();
          if (!label) { UI.toast('请填写板块名称', 'error'); return; }
          const topic = ctx.body.querySelector('#gm-dz-topic').checked;
          const date = ctx.body.querySelector('#gm-dz-date').checked;
          const place = ctx.body.querySelector('#gm-dz-place').checked;
          const img = ctx.body.querySelector('#gm-dz-uimg').checked;
          const doc = ctx.body.querySelector('#gm-dz-udoc').checked;
          if (!topic && !date && !place && !img && !doc) { UI.toast('请至少勾选一项内容', 'error'); return; }
          const fields = [];
          if (topic) fields.push({ id: 'f_topic', label: '主题', type: 'text', required: true });
          if (date) fields.push({ id: 'f_date', label: '时间', type: 'date' });
          if (place) fields.push({ id: 'f_place', label: '地点', type: 'text' });
          const mod = editing || { key: 'm' + Date.now().toString(36) };
          mod.label = label;
          mod.icon = ctx.body.querySelector('#gm-dz-ico').value.trim() || '📌';
          mod.fields = fields;
          mod.uploads = {
            img: img,
            doc: doc,
            sheet: editing && editing.uploads ? !!editing.uploads.sheet : false // 兼容旧板块的表格上传
          };
          mod.view = editing ? (editing.view || 'list') : 'list';
          const all = loadMods(); all[mod.key] = mod; saveMods(all);
          UI.toast('板块「' + label + '」设计已保存', 'success');
          ctx.close();
          if (opts.onDone) opts.onDone(mod);
        });
      }
    });
  }

  // ---------- 自定义板块页面（路由入口） ----------
  function goCustom(modKey) {
    const mod = loadMods()[modKey];
    if (!mod) { UI.toast('板块配置不存在（可能已被删除）', 'error'); return; }
    document.querySelectorAll('.nav-item').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-key') === 'gmmod_' + modKey);
    });
    const content = document.getElementById('content');
    content.scrollTop = 0;
    content.innerHTML = '<div class="loading">加载中…</div>';
    requestAnimationFrame(function () {
      renderCustomModule(content, mod);
      const t = document.getElementById('page-title');
      if (t) t.textContent = mod.label;
    });
  }

  function renderCustomModule(container, mod) {
    const cf = calFieldOf(mod);
    let view = mod.view || 'list';
    const ups = mod.uploads || {};
    container.innerHTML =
      '<div class="page-head"><div>' +
      '<p class="page-desc">自定义板块：' + esc((mod.fields || []).map(function (f) { return f.label; }).join(' / ')) +
      (ups.img ? ' · 图片' : '') + (ups.doc ? ' · 文档' : '') + (ups.sheet ? ' · 表格' : '') + '</p></div></div>' +
      '<div class="toolbar">' +
      '<button class="btn btn-primary" id="gmcm-add">＋ 新增</button>' +
      '<input class="input" id="gmcm-search" placeholder="搜索…">' +
      (cf ? '<input class="input" id="gmcm-from" type="date" title="起始日期"><span class="muted">至</span><input class="input" id="gmcm-to" type="date" title="结束日期">' : '') +
      '<span class="spacer"></span>' +
      '<div class="seg"><button class="seg-btn' + (view === 'list' ? ' active' : '') + '" data-view="list">列表</button>' +
      '<button class="seg-btn' + (view === 'card' ? ' active' : '') + '" data-view="card">卡片</button></div>' +
      '</div>' +
      '<div id="gmcm-body"></div>';

    const body = container.querySelector('#gmcm-body');
    function reload() {
      const kw = (container.querySelector('#gmcm-search').value || '').trim().toLowerCase();
      const from = cf ? (container.querySelector('#gmcm-from').value || '') : '';
      const to = cf ? (container.querySelector('#gmcm-to').value || '') : '';
      DB.getItems('gmmod_' + mod.key).then(function (items) {
        items = (items || []).sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
        items = items.filter(function (it) {
          const d = it.data || {};
          const okKw = !kw || mod.fields.some(function (f) { return fmtVal(f, d).toLowerCase().indexOf(kw) > -1; });
          let okDate = true;
          if (cf && (from || to)) {
            const s = d[cf.id] || '';
            let e = s;
            if (cf.type === 'daterange' && d[cf.id + '_end']) e = d[cf.id + '_end'];
            okDate = s && (!from || e >= from) && (!to || s <= to);
          }
          return okKw && okDate;
        });
        if (view === 'list') renderList(items); else renderCard(items);
      });
    }
    container.querySelector('#gmcm-add').addEventListener('click', function () { openForm(null); });
    container.querySelector('#gmcm-search').addEventListener('input', reload);
    if (cf) {
      container.querySelector('#gmcm-from').addEventListener('change', reload);
      container.querySelector('#gmcm-to').addEventListener('change', reload);
    }
    container.querySelectorAll('.seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        container.querySelectorAll('.seg-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        view = b.getAttribute('data-view');
        reload();
      });
    });

    function bindOps(bodyEl, items) {
      bodyEl.querySelectorAll('[data-act]').forEach(function (a) {
        const id = a.getAttribute('data-id');
        const act = a.getAttribute('data-act');
        a.addEventListener('click', function () {
          const item = items.filter(function (x) { return x.id === id; })[0];
          if (!item) return;
          if (act === 'view') openView(item);
          else if (act === 'edit') openForm(item);
          else if (act === 'move') openMoveDialog('gmmod_' + mod.key, mod.label, item, reload);
          else if (act === 'del') {
            if (window.confirm('确定删除该记录？其图片/附件将一并删除。')) {
              ['__imgs', '__docs', '__sheets'].forEach(function (sec) {
                ((item.data && item.data[sec]) || []).forEach(function (f) { DB.deleteFile(f.id); });
              });
              DB.deleteItem(id).then(function () { UI.toast('已删除', 'success'); reload(); });
            }
          }
        });
      });
    }

    function renderList(items) {
      if (!items.length) { body.innerHTML = '<div class="empty">暂无记录，点击「新增」开始</div>'; return; }
      const cols = (mod.fields || []).slice(0, 4);
      let html = '<div class="table-wrap"><table class="tbl"><thead><tr>' +
        cols.map(function (f) { return '<th>' + esc(f.label) + '</th>'; }).join('') +
        '<th>附件</th><th>操作</th></tr></thead><tbody>';
      items.forEach(function (it) {
        const d = it.data || {};
        const nFiles = ['__imgs', '__docs', '__sheets'].reduce(function (n, s) { return n + ((d[s] || []).length); }, 0);
        html += '<tr>' +
          cols.map(function (f) {
            let v = fmtVal(f, d);
            if (f.type === 'longtext' && v.length > 40) v = v.slice(0, 40) + '…';
            return '<td>' + esc(v || '—') + '</td>';
          }).join('') +
          '<td>' + (nFiles ? nFiles + ' 个' : '—') + '</td>' +
          '<td class="cell-op"><a class="link" data-act="view" data-id="' + it.id + '">查看</a>' +
          '<a class="link" data-act="edit" data-id="' + it.id + '">编辑</a>' +
          '<a class="link gm-move" data-act="move" data-id="' + it.id + '">移动</a>' +
          '<a class="link link-danger" data-act="del" data-id="' + it.id + '">删除</a></td></tr>';
      });
      html += '</tbody></table></div>';
      body.innerHTML = html;
      bindOps(body, items);
    }

    function renderCard(items) {
      if (!items.length) { body.innerHTML = '<div class="empty">暂无记录，点击「新增」开始</div>'; return; }
      const grid = document.createElement('div'); grid.className = 'card-grid';
      body.innerHTML = ''; body.appendChild(grid);
      const urls = [];
      items.forEach(function (it) {
        const d = it.data || {};
        const card = document.createElement('div'); card.className = 'px-card';
        const imgs = d.__imgs || [];
        const thumb = document.createElement('div'); thumb.className = 'px-thumb';
        if (ups.img && imgs.length) {
          const im = document.createElement('img');
          const cid = d.__coverId && imgs.some(function (f) { return f.id === d.__coverId; }) ? d.__coverId : imgs[0].id;
          DB.getFile(cid).then(function (rec) {
            if (!rec) return;
            const u = URL.createObjectURL(rec.blob); urls.push(u); im.src = u;
          });
          thumb.appendChild(im);
        } else {
          thumb.innerHTML = '<span class="gm-cm-thumb-ico">' + esc(mod.icon || '📌') + '</span>';
        }
        const info = document.createElement('div'); info.style.padding = '10px 12px';
        const f0 = mod.fields[0];
        const fDate = cf ? fmtVal(cf, d) : '';
        let desc = mod.fields.slice(1, 4).filter(function (f) { return f !== cf; })
          .map(function (f) { return fmtVal(f, d); }).filter(Boolean).join(' ｜ ');
        if (desc.length > 60) desc = desc.slice(0, 60) + '…';
        info.innerHTML = '<div class="px-title">' + esc(f0 ? fmtVal(f0, d) || '（未命名）' : '') + '</div>' +
          (fDate ? '<div class="px-date">' + esc(fDate) + '</div>' : '') +
          (desc ? '<div class="px-desc">' + esc(desc) + '</div>' : '');
        card.appendChild(thumb); card.appendChild(info);
        card.addEventListener('click', function () { openView(it); });
        grid.appendChild(card);
      });
      container._gmUrls = urls; // 供翻页时统一回收
    }

    // ---------- 新增 / 编辑表单（按设计生成） ----------
    function openForm(item) {
      const d0 = (item && item.data) || {};
      const imgs = (d0.__imgs || []).slice();
      const docs = (d0.__docs || []).slice();
      const sheets = (d0.__sheets || []).slice();
      let html = '<div class="form">';
      (mod.fields || []).forEach(function (f) {
        const req = f.required ? ' <span style="color:#ff6b6b">*</span>' : '';
        if (f.type === 'longtext') {
          html += '<div class="form-row full"><label>' + esc(f.label) + req + '</label>' +
            '<textarea class="input" rows="4" data-fid="' + f.id + '">' + esc(d0[f.id] || '') + '</textarea></div>';
        } else if (f.type === 'daterange') {
          html += '<div class="form-row full"><label>' + esc(f.label) + req + '</label>' +
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<input class="input" type="date" data-fid="' + f.id + '" value="' + esc(d0[f.id] || '') + '">' +
            '<span class="muted">至</span>' +
            '<input class="input" type="date" data-fid="' + f.id + '_end" value="' + esc(d0[f.id + '_end'] || '') + '">' +
            '</div></div>';
        } else if (f.type === 'select') {
          html += '<div class="form-row"><label>' + esc(f.label) + req + '</label>' +
            '<select class="input" data-fid="' + f.id + '">' +
            '<option value=""></option>' +
            (f.options || []).map(function (o) { return '<option ' + (d0[f.id] === o ? 'selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
            '</select></div>';
        } else if (f.type === 'check') {
          html += '<div class="form-row"><label>' + esc(f.label) + '</label>' +
            '<label class="gm-dz-req" style="font-size:13px"><input type="checkbox" data-fid="' + f.id + '" ' + (d0[f.id] ? 'checked' : '') + '>是</label></div>';
        } else {
          const it = f.type === 'date' ? 'date' : (f.type === 'number' ? 'number' : 'text');
          html += '<div class="form-row"><label>' + esc(f.label) + req + '</label>' +
            '<input class="input" type="' + it + '" data-fid="' + f.id + '" value="' + esc(d0[f.id] == null ? '' : d0[f.id]) + '"></div>';
        }
      });
      if (ups.img) html += '<div class="form-row full"><label>图片' + (ups.img && imgs.length ? '' : '（可多选上传）') + '</label>' +
        '<input type="file" id="gmcm-fimg" accept="image/*" multiple style="display:none">' +
        '<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><button class="btn btn-sm" id="gmcm-bimg" type="button">🖼️ 上传图片</button>' +
        '<span class="gm-dz-tip">上传后可翻页浏览，并可将其中一张「设为封面图」</span></div>' +
        '<div id="gmcm-imgs"></div></div>';
      if (ups.doc) html += '<div class="form-row full"><label>文档</label>' +
        '<input type="file" id="gmcm-fdoc" accept="' + DOC_ACCEPT + '" multiple style="display:none">' +
        '<div style="margin-bottom:6px"><button class="btn btn-sm" id="gmcm-bdoc" type="button">📄 上传文档</button></div>' +
        '<div id="gmcm-docs"></div></div>';
      if (ups.sheet) html += '<div class="form-row full"><label>表格</label>' +
        '<input type="file" id="gmcm-fsheet" accept="' + SHEET_ACCEPT + '" multiple style="display:none">' +
        '<div style="margin-bottom:6px"><button class="btn btn-sm" id="gmcm-bsheet" type="button">📊 上传表格</button></div>' +
        '<div id="gmcm-sheets"></div></div>';
      html += '</div>';

      UI.openModal({
        title: (item ? '编辑' : '新增') + ' · ' + mod.label, body: html, wide: true,
        footer: '<button class="btn" id="gmcm-cancel">取消</button><button class="btn btn-primary" id="gmcm-save">保存</button>',
        onMount: function (ctx) {
          ctx.foot.querySelector('#gmcm-cancel').addEventListener('click', ctx.close);
          // —— 上传区 ——
          function wireUpload(btnId, inputId, arr, contId, isImg) {
            const btn = ctx.body.querySelector(btnId);
            const input = ctx.body.querySelector(inputId);
            const cont = ctx.body.querySelector(contId);
            if (isImg) { cont.setAttribute('data-gm-gallery', '1'); if (d0.__coverId) cont._gmCoverId = d0.__coverId; }
            function redraw() {
              UI.renderFileList(cont, arr, { allowRemove: true, allowDownload: !isImg, onChange: function (fs) { arr.length = 0; fs.forEach(function (x) { arr.push(x); }); } });
            }
            btn.addEventListener('click', function () { input.click(); });
            input.addEventListener('change', async function () {
              if (!input.files || !input.files.length) return;
              const metas = await UI.uploadFiles(input.files);
              metas.forEach(function (m) { arr.push(m); });
              input.value = '';
              redraw();
            });
            redraw();
          }
          if (ups.img) wireUpload('#gmcm-bimg', '#gmcm-fimg', imgs, '#gmcm-imgs', true);
          if (ups.doc) wireUpload('#gmcm-bdoc', '#gmcm-fdoc', docs, '#gmcm-docs', false);
          if (ups.sheet) wireUpload('#gmcm-bsheet', '#gmcm-fsheet', sheets, '#gmcm-sheets', false);
          // —— 保存 ——
          ctx.foot.querySelector('#gmcm-save').addEventListener('click', function () {
            const data = {};
            let missing = null;
            (mod.fields || []).forEach(function (f) {
              if (f.type === 'check') {
                data[f.id] = !!ctx.body.querySelector('[data-fid="' + f.id + '"]').checked;
                return;
              }
              let v = (ctx.body.querySelector('[data-fid="' + f.id + '"]').value || '').trim();
              if (f.type === 'daterange') {
                const e = (ctx.body.querySelector('[data-fid="' + f.id + '_end"]').value || '').trim();
                if (f.required && !v) missing = missing || f.label;
                if (v) { data[f.id] = v; if (e && e >= v) data[f.id + '_end'] = e; }
                return;
              }
              if (f.type === 'number' && v !== '') v = Number(v);
              if (f.required && (v === '' || v == null)) missing = missing || f.label;
              if (v !== '' && v != null) data[f.id] = v;
            });
            if (missing) { UI.toast('「' + missing + '」为必填项', 'error'); return; }
            if (ups.img) {
              const gal = ctx.body.querySelector('#gmcm-imgs');
              const cid = gal._gmCoverId;
              if (cid && imgs.some(function (f) { return f.id === cid; })) data.__coverId = cid;
              if (imgs.length) data.__imgs = imgs;
            }
            if (ups.doc && docs.length) data.__docs = docs;
            if (ups.sheet && sheets.length) data.__sheets = sheets;
            DB.putItem({
              id: item ? item.id : DB.genId(),
              store: 'gmmod_' + mod.key,
              data: data,
              createdAt: item ? item.createdAt : Date.now(),
              updatedAt: Date.now()
            }).then(function () {
              UI.toast('已保存', 'success');
              ctx.close();
              reload();
            });
          });
        }
      });
    }

    // ---------- 查看详情 ----------
    function openView(item) {
      const d = item.data || {};
      let html = '<div class="detail">';
      (mod.fields || []).forEach(function (f) {
        const v = fmtVal(f, d);
        html += '<div class="detail-row"><span class="detail-k">' + esc(f.label) + '</span><span class="detail-v">' + esc(v || '—') + '</span></div>';
      });
      if (d.__moved) {
        html += '<div class="detail-row"><span class="detail-k">原板块信息</span><span class="detail-v">' +
          esc('来自「' + (d.__moved.from || '') + '」' + (d.__moved.summary ? '\n' + d.__moved.summary : '')) + '</span></div>';
      }
      if (ups.img && (d.__imgs || []).length) html += '<div class="detail-row"><span class="detail-k">图片</span><span class="detail-v" id="gmcm-v-imgs" style="display:block;width:100%"></span></div>';
      if (ups.doc && (d.__docs || []).length) html += '<div class="detail-row"><span class="detail-k">文档</span><span class="detail-v" id="gmcm-v-docs" style="display:block;width:100%"></span></div>';
      if (ups.sheet && (d.__sheets || []).length) html += '<div class="detail-row"><span class="detail-k">表格</span><span class="detail-v" id="gmcm-v-sheets" style="display:block;width:100%"></span></div>';
      html += '</div>';
      UI.openModal({
        title: mod.label + ' · 详情', body: html, wide: true,
        footer: '<button class="btn" id="gmcm-v-edit">编辑</button><button class="btn btn-primary" id="gmcm-v-close">关闭</button>',
        onMount: function (ctx) {
          ctx.foot.querySelector('#gmcm-v-close').addEventListener('click', ctx.close);
          ctx.foot.querySelector('#gmcm-v-edit').addEventListener('click', function () { ctx.close(); openForm(item); });
          const im = ctx.body.querySelector('#gmcm-v-imgs');
          if (im) { im.setAttribute('data-gm-gallery', '1'); UI.renderFileList(im, (d.__imgs || []).slice(), { allowDownload: true }); }
          const dc = ctx.body.querySelector('#gmcm-v-docs');
          if (dc) UI.renderFileList(dc, (d.__docs || []).slice(), { allowDownload: true });
          const sh = ctx.body.querySelector('#gmcm-v-sheets');
          if (sh) UI.renderFileList(sh, (d.__sheets || []).slice(), { allowDownload: true });
        }
      });
    }

    reload();
  }

  // ================= 功能 7：菜单删除需密码二次确认 =================
  // 叠加式弹窗：不清空 modal-root，可叠在菜单管理等已有窗口之上，互不影响
  function openStackedModal(opts) {
    const hiddenForm = document.querySelector('#modal-root .modal-overlay[style*="display: none"] form');
    if (hiddenForm && !window.confirm('存在已最小化的未保存窗口，打开新窗口将丢弃它的内容，是否继续？')) return null;
    let root = document.getElementById('modal-root');
    if (!root) { root = document.createElement('div'); root.id = 'modal-root'; document.body.appendChild(root); }
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    const box = document.createElement('div');
    box.className = 'modal-box' + (opts.wide ? ' modal-wide' : '');
    box.innerHTML =
      '<div class="modal-head"><span class="modal-title">' + esc(opts.title || '') + '</span>' +
      '<button type="button" class="gm-min" title="最小化（保留已填内容，可随时还原）">−</button>' +
      '<button class="modal-close" title="关闭">×</button></div>' +
      '<div class="modal-body"></div>' +
      '<div class="modal-foot"></div>';
    overlay.appendChild(box);
    root.appendChild(overlay);
    overlay.classList.add('show');
    const body = box.querySelector('.modal-body');
    const foot = box.querySelector('.modal-foot');
    if (typeof opts.body === 'string') body.innerHTML = opts.body;
    else if (opts.body) body.appendChild(opts.body);
    if (opts.footer) foot.innerHTML = opts.footer;
    const close = function () { overlay.remove(); };
    box.querySelector('.modal-close').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    // 最小化支持（与 UI.openModal 增强一致）
    try {
      const minBtn = box.querySelector('.gm-min');
      let pill = null;
      minBtn.addEventListener('click', function () {
        if (pill) return;
        overlay.style.display = 'none';
        pill = document.createElement('div');
        pill.className = 'gm-pill';
        pill.innerHTML = '<span class="gm-pill-t">' + esc(opts.title || '窗口') + '</span>';
        const rb = document.createElement('button'); rb.className = 'gm-pill-restore'; rb.textContent = '还原';
        const db = document.createElement('button'); db.className = 'gm-pill-discard'; db.textContent = '丢弃';
        rb.addEventListener('click', function () { overlay.style.display = ''; pill.remove(); pill = null; });
        db.addEventListener('click', function () { pill.remove(); pill = null; close(); });
        pill.appendChild(rb); pill.appendChild(db);
        pillHost().appendChild(pill);
      });
    } catch (e) {}
    const ctx = { body: body, foot: foot, close: close, box: box };
    if (opts.onMount) opts.onMount(ctx);
    return ctx;
  }

  function askPasswordDelete(title, desc, onOk) {
    const html =
      '<div class="gm-dz-tip">' + esc(desc) + '</div>' +
      '<div class="form-row" style="margin-top:10px"><label>登录密码</label>' +
      '<input class="input" type="password" id="gm-pw-in" placeholder="请输入登录密码以确认删除" autocomplete="current-password"></div>' +
      '<div id="gm-pw-err"></div>';
    openStackedModal({
      title: title, body: html,
      footer: '<button class="btn" id="gm-pw-cancel">取消</button><button class="btn btn-primary" id="gm-pw-ok" style="background:#ff6b6b;border-color:#ff6b6b">确认删除</button>',
      onMount: function (ctx) {
        ctx.foot.querySelector('#gm-pw-cancel').addEventListener('click', ctx.close);
        const input = ctx.body.querySelector('#gm-pw-in');
        setTimeout(function () { input.focus(); }, 60);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ctx.foot.querySelector('#gm-pw-ok').click(); });
        ctx.foot.querySelector('#gm-pw-ok').addEventListener('click', function () {
          const pw = input.value || '';
          let real = '';
          try { real = (window.Auth.getCreds() || {}).password || ''; } catch (e) {}
          if (!pw || pw !== real) {
            ctx.body.querySelector('#gm-pw-err').textContent = pw ? '密码不正确，请重试' : '请输入登录密码';
            return;
          }
          ctx.close();
          onOk();
        });
      }
    });
  }

  // ================= 功能 8：记录跨板块移动 =================
  // 各来源板块的字段清单（用于生成"无法对应字段"的摘要）
  function srcFieldsOf(srcStore) {
    if (srcStore === 'waichu') return [['theme', '学习主题'], ['place', '地点'], ['date', '时间'], ['endDate', '结束时间'], ['content', '学习内容介绍']];
    if (srcStore === 'pinxuan') return [['theme', '主题'], ['date', '日期'], ['content', '简要内容']];
    if (srcStore === 'laifang') return [['name', '姓名'], ['gender', '性别'], ['age', '年龄'], ['className', '班级'], ['visitTime', '来访时间'], ['problem', '问题类型'], ['count', '来访次数'], ['record', '辅导记录']];
    if (srcStore === 'huodong' && window.MODULE_CONFIGS) return (window.MODULE_CONFIGS.huodong.fields || []).map(function (f) { return [f.key, f.label]; });
    if (srcStore === 'mingdan' && window.MODULE_CONFIGS) return (window.MODULE_CONFIGS.mingdan.fields || []).map(function (f) { return [f.key, f.label]; });
    if (srcStore.indexOf('gmmod_') === 0) {
      const mod = loadMods()[srcStore.slice(6)];
      return mod ? mod.fields.map(function (f) { return [f.id, f.label]; }) : [];
    }
    return [];
  }
  const MOVE_MAPPED = ['theme', 'name', 'f_topic', 'place', 'f_place', 'date', 'f_date', 'content', 'record', 'endDate', 'visitTime'];

  // 目的地列表：一级菜单 + 分组子项（排除不适合接收记录的板块）
  function collectMoveDests(srcStore) {
    const out = [];
    const skip = { home: 1, laifang: 1, 'tuanyuan-zhuanjie': 1, xinli: 1 };
    function walk(nodes, prefix) {
      (nodes || []).forEach(function (n) {
        if (n.type === 'group' || n.children) { walk(n.children, prefix + n.label + ' · '); return; }
        const key = n.route || n.key;
        if (!key || skip[key]) return;
        if (key.indexOf('gmmod_') === 0 && key === srcStore) return;
        if (key === srcStore) return;
        out.push({ store: key, label: prefix + n.label });
      });
    }
    walk(navCfg || [], '');
    if (!out.length) { // 导航尚未接管时用默认结构兜底
      [['waichu', '外出学习记录'], ['pinxuan', '品宣工作'], ['tuanyuan-huodong', '团员工作 · 团员活动记录'], ['xsh-mingdan', '学生会 · 成员名单']].forEach(function (d) {
        if (d[0] !== srcStore) out.push({ store: d[0], label: d[1] });
      });
    }
    return out;
  }

  function openMoveDialog(srcStore, srcLabel, item, onMoved) {
    const dests = collectMoveDests(srcStore);
    if (!dests.length) { UI.toast('没有可移动的目标板块', 'error'); return; }
    const d = item.data || {};
    const title = d.theme || d.name || d.f_topic || (d.f_date || '') || '该记录';
    const html =
      '<div class="gm-mv-warn">📝 把「' + esc(String(title).slice(0, 30)) + '」移动到其他板块：主题 / 时间 / 地点 / 内容等字段会自动对应到目标板块的录入项，无法对应的字段将并入「原板块信息」随记录保留，图片和附件一并移动。移动后可在目标板块的列表中找到它。</div>' +
      '<div class="form-row"><label>移动到</label><select class="input" id="gm-mv-sel">' +
      dests.map(function (x, i) { return '<option value="' + i + '">' + esc(x.label) + '</option>'; }).join('') +
      '</select></div>';
    UI.openModal({
      title: '移动记录 · 来自「' + srcLabel + '」', body: html,
      footer: '<button class="btn" id="gm-mv-cancel">取消</button><button class="btn btn-primary" id="gm-mv-ok">确认移动</button>',
      onMount: function (ctx) {
        ctx.foot.querySelector('#gm-mv-cancel').addEventListener('click', ctx.close);
        ctx.foot.querySelector('#gm-mv-ok').addEventListener('click', function () {
          const dest = dests[Number(ctx.body.querySelector('#gm-mv-sel').value) || 0];
          doMove(srcStore, srcLabel, item, dest).then(function () {
            UI.toast('已移动到「' + dest.label + '」', 'success');
            ctx.close();
            if (onMoved) onMoved();
          }).catch(function (e) { UI.toast('移动失败：' + e, 'error'); });
        });
      }
    });
  }

  // 菜单路由键 → 数据库存储名
  const ROUTE_STORE = { 'tuanyuan-huodong': 'huodong', 'xsh-mingdan': 'mingdan' };

  async function doMove(srcStore, srcLabel, item, dest) {
    const destStore = dest.store.indexOf('gmmod_') === 0 ? dest.store : (ROUTE_STORE[dest.store] || dest.store);
    const src = item.data || {};
    const theme = src.theme || src.name || src.f_topic || '';
    const place = src.place || src.f_place || '';
    let date = src.date || src.f_date || (src.visitTime ? String(src.visitTime).slice(0, 10) : '');
    const content = src.content || src.record || '';
    // 无法对应字段 → 摘要
    const lines = [];
    srcFieldsOf(srcStore).forEach(function (fl) {
      if (MOVE_MAPPED.indexOf(fl[0]) > -1) return;
      const v = src[fl[0]];
      if (v !== '' && v != null) lines.push(fl[1] + '：' + v);
    });
    let summary = (content ? '内容：' + content : '');
    if (lines.length) summary += (summary ? '\n' : '') + lines.join('\n');
    // 附件归集（普通板块在 rec.files，自定义板块按图片/文件分存）
    const stdFiles = (item.files || []).slice();
    const stdImgs = stdFiles.filter(function (f) { return (f.type || '').indexOf('image/') === 0; });
    const stdDocs = stdFiles.filter(function (f) { return (f.type || '').indexOf('image/') !== 0; });
    const imgs = stdImgs.concat((src.__imgs || []).slice());
    const docs = stdDocs.concat((src.__docs || []).slice(), (src.__sheets || []).slice());
    let nd, nf;

    if (destStore.indexOf('gmmod_') === 0) {
      // —— 目标：自定义板块 ——
      const mod = loadMods()[destStore.slice(6)];
      nd = {};
      const hasF = function (id) { return mod && (mod.fields || []).some(function (f) { return f.id === id; }); };
      if (hasF('f_topic')) nd.f_topic = theme;
      if (hasF('f_date')) nd.f_date = date;
      if (hasF('f_place')) nd.f_place = place;
      nd.__moved = { from: srcLabel, time: Date.now(), summary: summary || '（原记录无更多信息）' };
      nd.__imgs = imgs;
      nd.__docs = docs;
      const coverId = src.__coverId || src.coverId;
      if (coverId && imgs.some(function (f) { return f.id === coverId; })) nd.__coverId = coverId;
      nf = [];
    } else {
      // —— 目标：内置板块 ——
      nd = Object.assign({}, src);
      ['__imgs', '__docs', '__sheets', '__coverId', '__moved'].forEach(function (k) { delete nd[k]; });
      if (destStore === 'huodong') {
        nd.name = theme; nd.date = date; nd.place = place;
        nd.count = src.count || '';
        nd.content = content || (summary || '（自「' + srcLabel + '」移入）');
      } else if (destStore === 'mingdan') {
        nd.theme = theme;
        nd.content = summary || '（自「' + srcLabel + '」移入）';
      } else { // waichu / pinxuan
        nd.theme = theme; nd.place = place; nd.date = date;
        nd.content = content || summary;
        if (src.endDate && (srcStore === 'waichu' || srcStore === 'pinxuan')) nd.endDate = src.endDate;
        else delete nd.endDate;
      }
      nd.__moved = { from: srcLabel, time: Date.now(), summary: summary };
      nf = stdFiles.concat((src.__imgs || []), (src.__docs || []), (src.__sheets || []));
    }
    await DB.putItem({
      id: item.id, store: destStore, data: nd,
      files: nf, createdAt: item.createdAt, updatedAt: Date.now()
    });
  }

  // 在操作单元格里插"移动"链接
  function injectMoveLink(opEl, srcStore, srcLabel, item, onMoved) {
    if (!opEl || opEl.querySelector('.gm-move')) return;
    const a = document.createElement('a');
    a.className = 'link gm-move'; a.href = 'javascript:void(0)'; a.textContent = '移动';
    a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openMoveDialog(srcStore, srcLabel, item, onMoved); });
    opEl.appendChild(a);
  }

  // 列表注入：操作单元格里的编辑链接带 data-id，可反查记录
  function injectMoveByEditLinks(body, srcStore, srcLabel, items, onMoved) {
    if (!body) return;
    body.querySelectorAll('a[data-act=edit][data-id]').forEach(function (ed) {
      const id = ed.getAttribute('data-id');
      const it = (items || []).filter(function (x) { return x.id === id; })[0];
      if (it) injectMoveLink(ed.parentElement, srcStore, srcLabel, it, onMoved);
    });
  }

  // 卡片注入：卡片与 items 顺序一一对应
  function injectMoveToCards(body, srcStore, srcLabel, items, onMoved) {
    const grid = body.querySelector('.card-grid');
    if (!grid) return;
    Array.prototype.forEach.call(grid.children, function (card, i) {
      const it = (items || [])[i];
      if (!it) return;
      const ops = card.querySelector('.px-ops');
      if (!ops || ops.querySelector('.gm-move')) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-sm gm-move'; b.textContent = '移动';
      b.addEventListener('click', function (e) { e.stopPropagation(); openMoveDialog(srcStore, srcLabel, it, onMoved); });
      ops.appendChild(b);
    });
  }

  // ================= 总装：包装原函数（不改一行原代码） =================
  function applyPatches() {
    // —— 日历标记点 ——
    const origRenderMonth = window.Calendar.renderMonth;
    window.Calendar.renderMonth = function () {
      const r = origRenderMonth.apply(this, arguments);
      annotateCalendar();
      return r;
    };

    // —— 外出学习：结束时间 + 画廊 + 展示 ——
    const origWcForm = window.WaiChu.openForm;
    window.WaiChu.openForm = function (item) {
      origWcForm.apply(this, arguments);
      try {
        injectEndDate(item && item.data && item.data.endDate || '');
        enableGallery('#wc-imgs', (item && item.data && item.data.coverId) || '');
      } catch (e) {}
    };
    const origWcView = window.WaiChu.openView;
    window.WaiChu.openView = function (item) {
      const r = origWcView.apply(this, arguments);
      try {
        const end = item && item.data && item.data.endDate;
        if (end) {
          const body = modalBody();
          body.querySelectorAll('.detail-row').forEach(function (row) {
            const k = row.querySelector('.detail-k');
            if (k && k.textContent === '时间') {
              const v = row.querySelector('.detail-v');
              if (v) v.textContent = (item.data.date || '') + ' 至 ' + end;
            }
          });
        }
      } catch (e) {}
      return r;
    };
    const origWcList = window.WaiChu.renderList;
    window.WaiChu.renderList = function (body, items) {
      const r = origWcList.apply(this, arguments);
      appendEndToListBody(body, items, '.tbl tbody', 2);
      return r;
    };
    const origWcCard = window.WaiChu.renderCard;
    window.WaiChu.renderCard = function (body, items) {
      const r = origWcCard.apply(this, arguments);
      appendEndToCards(body, items);
      applyCoverToCards(this, body, items);
      return r;
    };

    // —— 品宣：结束时间 + 画廊 + 展示 ——
    const origPxForm = window.Pinxuan.openForm;
    window.Pinxuan.openForm = function (item) {
      origPxForm.apply(this, arguments);
      try {
        injectEndDate(item && item.data && item.data.endDate || '');
        enableGallery('#px-imgs', (item && item.data && item.data.coverId) || '');
      } catch (e) {}
    };
    const origPxView = window.Pinxuan.openView;
    window.Pinxuan.openView = function (item) {
      const r = origPxView.apply(this, arguments);
      try {
        const end = item && item.data && item.data.endDate;
        if (end) {
          const body = modalBody();
          body.querySelectorAll('.detail-row').forEach(function (row) {
            const k = row.querySelector('.detail-k');
            if (k && k.textContent === '日期') {
              const v = row.querySelector('.detail-v');
              if (v) v.textContent = (item.data.date || '') + ' 至 ' + end;
            }
          });
        }
      } catch (e) {}
      return r;
    };
    const origPxList = window.Pinxuan.renderList;
    window.Pinxuan.renderList = function (body, items) {
      const r = origPxList.apply(this, arguments);
      appendEndToListBody(body, items, '.tbl tbody', 1);
      return r;
    };
    const origPxCard = window.Pinxuan.renderCard;
    window.Pinxuan.renderCard = function (body, items) {
      const r = origPxCard.apply(this, arguments);
      appendEndToCards(body, items);
      applyCoverToCards(this, body, items);
      injectMoveToCards(body, 'pinxuan', '品宣工作', items, function () { window.Pinxuan.reload(); });
      return r;
    };

    // —— 移动按钮：列表 / 记录型 / 来访辅导 ——
    const origWcList2 = window.WaiChu.renderList;
    window.WaiChu.renderList = function (body, items) {
      const r = origWcList2.apply(this, arguments);
      injectMoveByEditLinks(body, 'waichu', '外出学习记录', items, function () { window.WaiChu.reload(); });
      return r;
    };
    const origWcCard2 = window.WaiChu.renderCard;
    window.WaiChu.renderCard = function (body, items) {
      const r = origWcCard2.apply(this, arguments);
      injectMoveToCards(body, 'waichu', '外出学习记录', items, function () { window.WaiChu.reload(); });
      return r;
    };
    const origPxList2 = window.Pinxuan.renderList;
    window.Pinxuan.renderList = function (body, items) {
      const r = origPxList2.apply(this, arguments);
      injectMoveByEditLinks(body, 'pinxuan', '品宣工作', items, function () { window.Pinxuan.reload(); });
      return r;
    };
    if (window.RecordList && window.RecordList.reload) {
      const origRlReload = window.RecordList.reload;
      window.RecordList.reload = function (container, config) {
        const r = origRlReload.apply(this, arguments);
        setTimeout(function () {
          try {
            const body = container.querySelector('#rl-body');
            if (!body) return;
            DB.getItems(config.store).then(function (all) {
              all = (all || []).sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
              const kw = (container.querySelector('#rl-search').value || '').trim().toLowerCase();
              const fromEl = container.querySelector('#rl-from');
              const toEl = container.querySelector('#rl-to');
              const from = fromEl ? fromEl.value : '';
              const to = toEl ? toEl.value : '';
              const dateKey = (config.fields.filter(function (f) { return f.type === 'date'; })[0] || {}).key;
              const items = all.filter(function (it) {
                const d = it.data || {};
                const okKw = !kw || config.fields.some(function (f) { return String(d[f.key] || '').toLowerCase().indexOf(kw) > -1; });
                const dv = dateKey ? (d[dateKey] || '') : '';
                const okDate = (!from || dv >= from) && (!to || dv <= to);
                return okKw && okDate;
              });
              Array.prototype.forEach.call(body.children, function (tr, i) {
                const it = items[i];
                if (!it) return;
                const op = tr.querySelector('.cell-op');
                if (op) injectMoveLink(op, config.store, config.title, it, function () { window.RecordList.reload(container, config); });
              });
            });
          } catch (e) {}
        }, 350);
        return r;
      };
    }
    if (window.LaiFang && window.LaiFang.reload) {
      const origLfReload = window.LaiFang.reload;
      window.LaiFang.reload = function (container) {
        const r = origLfReload.apply(this, arguments);
        setTimeout(function () {
          try {
            const body = container.querySelector('#lf-body');
            if (!body) return;
            DB.getItems('laifang').then(function (all) {
              all = (all || []).sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
              const kw = (container.querySelector('#lf-search').value || '').trim().toLowerCase();
              const items = all.filter(function (it) {
                const d = it.data || {};
                const hay = ((d.name || '') + ' ' + (d.className || '') + ' ' + (d.problem || '')).toLowerCase();
                return !kw || hay.indexOf(kw) > -1;
              });
              Array.prototype.forEach.call(body.children, function (tr, i) {
                const it = items[i];
                if (!it) return;
                const op = tr.querySelector('.cell-op');
                if (op) injectMoveLink(op, 'laifang', '来访辅导', it, function () { window.LaiFang.reload(container); });
              });
            });
          } catch (e) {}
        }, 350);
        return r;
      };
    }

    // —— 登录页：忘记密码 + 小眼睛 ——
    const origLogin = window.Auth.showLogin;
    window.Auth.showLogin = function (onSuccess) {
      lastLoginCb = onSuccess;
      const r = origLogin.apply(this, arguments);
      enhanceLoginScreen();
      return r;
    };

    // —— 账户设置：归档下载 + 保密问题 + 小眼睛 ——
    const origAcct = window.Auth.showAccountMenu;
    window.Auth.showAccountMenu = function (onSaved) {
      const r = origAcct.apply(this, arguments);
      enhanceAccountModal();
      return r;
    };

    // —— 侧边目录自定义 ——
    // 注意：boot 内部调用的是闭包版 renderNav/go，不经过 window.APP，
    // 故用 MutationObserver 监听导航首次渲染完成后再解析/接管。
    const navObs = new MutationObserver(function () { syncNav(); autoRestoreOnce(); });
    const navNode = document.getElementById('nav');
    if (navNode) navObs.observe(navNode, { childList: true });
    syncNav(); // 若补丁前已渲染
    if (navNode && navNode.children.length) autoRestoreOnce();
    // 侧边栏点击（捕获）：同步自定义名称到页面标题
    const side = document.querySelector('.sidebar');
    if (side) side.addEventListener('click', function () {
      setTimeout(function () {
        const active = document.querySelector('.nav-item.active');
        if (!active) return;
        const lbl = titleFor(active.getAttribute('data-key'));
        const t = document.getElementById('page-title');
        if (lbl && t) t.textContent = lbl;
      }, 120);
    }, true);
  }


  // ========================================================================
  // 追加 A：日历「点击日期查看当日工作记录」+ 各列表按业务日期排序
  // 来源：篡改猴脚本「日历工作记号 + 按日期排序」v1.0
  // ========================================================================
  const EXT_MODULES = [
    { store: 'pinxuan', field: 'date',      route: 'pinxuan',          name: '品宣工作' },
    { store: 'laifang', field: 'visitTime', route: 'laifang',          name: '来访辅导' },
    { store: 'waichu',  field: 'date',      route: 'waichu',           name: '外出学习记录' },
    { store: 'huodong', field: 'date',      route: 'tuanyuan-huodong', name: '团员活动记录' }
  ];
  let extDayMap = {};
  let extDateOf = {};

  function extDay(v) {
    const m = String(v == null ? '' : v).match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!m) return '';
    return m[1] + '-' + pad2(m[2]) + '-' + pad2(m[3]);
  }

  function extLoad() {
    return Promise.all(EXT_MODULES.map(function (mod) {
      return DB.getItems(mod.store).catch(function () { return []; });
    })).then(function (res) {
      const dayMap = {}, dateOf = {};
      EXT_MODULES.forEach(function (mod, i) {
        const list = res[i] || [];
        dateOf[mod.store] = {};
        list.forEach(function (it) {
          const d = it.data || {};
          const raw = d[mod.field] || '';
          dateOf[mod.store][it.id] = raw;
          const key = extDay(raw);
          if (!key) return;
          let title = '';
          if (mod.store === 'pinxuan') title = d.theme || '';
          else if (mod.store === 'laifang') title = (d.name || '') + (d.problem ? '（' + d.problem + '）' : '');
          else if (mod.store === 'waichu') title = d.theme || '';
          else title = d.name || '';
          (dayMap[key] = dayMap[key] || []).push({
            module: mod.name,
            title: title || '（未填写标题）',
            time: mod.store === 'laifang' ? String(d.visitTime || '').slice(0, 16) : String(raw).slice(0, 10),
            route: mod.route
          });
        });
      });
      extDayMap = dayMap;
      extDateOf = dateOf;
    }).catch(function () {});
  }

  function extDecorate() {
    const grid = document.getElementById('cal-grid');
    if (!grid || !window.Calendar) return;
    const y = Calendar.year, m = Calendar.month; // m: 0-11
    Array.prototype.forEach.call(grid.children, function (cell) {
      if (cell.classList.contains('blank')) return;
      const num = cell.querySelector('.cal-num');
      if (!num) return;
      const d = parseInt(num.textContent, 10);
      if (!d) return;
      const key = padKey(y, m + 1, d);
      const recs = extDayMap[key] || [];
      const box = cell.querySelector('.cal-items');
      // 原「个人工作事项」列表由本增强接管，改为记录数量提示
      if (box) {
        box.innerHTML = recs.length > 1
          ? '<span class="gm-daycnt">' + recs.length + ' 项</span>'
          : '';
      }
      if (recs.length) cell.classList.add('has-task');
      else cell.classList.remove('has-task');
      if (!cell.dataset.gmDayClick) {
        cell.dataset.gmDayClick = '1';
        cell.addEventListener('click', function (e) {
          const dd = parseInt((cell.querySelector('.cal-num') || {}).textContent || '0', 10);
          const k = dd ? padKey(Calendar.year, Calendar.month + 1, dd) : '';
          if (!k || !(extDayMap[k] || []).length) return; // 无记录时交还原逻辑
          e.stopImmediatePropagation();
          e.preventDefault();
          extShowDay(k);
        }, true);
      }
    });
  }

  function extShowDay(key) {
    const side = document.getElementById('home-side');
    if (!side) return;
    const recs = extDayMap[key] || [];
    const p = String(key).split('-');
    let html = '<div class="side-card"><h3>' + p[0] + ' 年 ' + parseInt(p[1], 10) + ' 月 ' + parseInt(p[2], 10) + ' 日 工作记录</h3>';
    if (!recs.length) {
      html += '<p class="muted">当日暂无工作记录</p>';
    } else {
      html += '<div class="task-recs">';
      recs.forEach(function (r) {
        html += '<div class="task-rec" data-go="' + esc(r.route) + '" title="点击进入该模块">' +
          '<span class="tr-mod">' + esc(r.module) + '</span>' +
          '<span class="tr-title">' + esc(r.title) + '</span>' +
          '<span class="tr-time">' + esc(r.time) + '</span></div>';
      });
      html += '</div>';
    }
    html += '<button class="btn btn-sm" id="gm-side-back" style="margin-top:12px;width:100%">← 返回本月概览</button></div>';
    side.innerHTML = html;
    Array.prototype.forEach.call(side.querySelectorAll('.task-rec'), function (el) {
      el.addEventListener('click', function () {
        if (window.APP) window.APP.go(el.getAttribute('data-go'));
      });
    });
    const back = side.querySelector('#gm-side-back');
    if (back) back.addEventListener('click', function () {
      if (window.Calendar) window.Calendar.renderSide();
    });
  }

  // 列表按业务日期排序（而非录入时间）
  const EXT_LISTS = [
    { body: '#px-body', grid: '.card-grid', table: 'tbody', store: 'pinxuan' },
    { body: '#lf-body', table: 'tbody', store: 'laifang' },
    { body: '#wc-body', grid: '.card-grid', table: 'tbody', store: 'waichu' },
    { body: '#rl-body', table: 'tbody', store: 'huodong' }
  ];

  function extRowDate(el, store) {
    const idEl = el.querySelector('[data-id]');
    if (idEl) {
      const raw = extDateOf[store] && extDateOf[store][idEl.getAttribute('data-id')];
      if (raw) { const k = extDay(raw); if (k) return k; }
    }
    if (store === 'huodong') {
      const tds = el.querySelectorAll('td');
      if (tds[1]) { const k = extDay(tds[1].textContent); if (k) return k; }
    }
    const pd = el.querySelector('.px-date');
    if (pd) { const k = extDay(pd.textContent); if (k) return k; }
    const m = String(el.textContent || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    return m ? extDay(m[0]) : '9999-99-99';
  }

  function extSortLists() {
    EXT_LISTS.forEach(function (cfg) {
      const host = document.querySelector(cfg.body);
      if (!host) return;
      const box = (cfg.grid && host.querySelector(cfg.grid)) || (cfg.table && host.querySelector(cfg.table));
      if (!box) return;
      const rows = Array.prototype.filter.call(box.children, function (n) {
        if (n.tagName === 'TR') return n.querySelectorAll('td').length > 1;
        return n.classList && n.classList.contains('px-card');
      });
      if (rows.length < 2) return;
      const sorted = rows.slice().sort(function (a, b) {
        return extRowDate(a, cfg.store).localeCompare(extRowDate(b, cfg.store));
      });
      let changed = false;
      for (let i = 0; i < rows.length; i++) { if (rows[i] !== sorted[i]) { changed = true; break; } }
      if (!changed) return; // 顺序没变就不动 DOM，避免闪烁
      sorted.forEach(function (r) { box.appendChild(r); });
    });
  }

  let extTimer = null;
  function extRefreshAll() {
    return extLoad().then(function () { extDecorate(); extSortLists(); });
  }
  function extSchedule() {
    clearTimeout(extTimer);
    extTimer = setTimeout(extRefreshAll, 260);
  }

  function extStyle() {
    const st = document.createElement('style');
    st.textContent = [
      '.gm-daycnt{display:inline-block;font-size:11px;line-height:1;color:#15803d;background:#dcfce7;border-radius:8px;padding:3px 6px;margin-top:3px;}',
      '.cal-cell.has-task .cal-num{font-weight:800;}',
      '.task-recs{display:flex;flex-direction:column;gap:7px;margin-top:6px;}',
      '.task-rec{display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:11px;background:rgba(34,197,94,.10);border:1px solid rgba(34,197,94,.26);cursor:pointer;transition:background .15s;}',
      '.task-rec:hover{background:rgba(34,197,94,.20);}',
      '.tr-mod{font-size:11px;color:#15803d;background:#dcfce7;padding:2px 8px;border-radius:9px;white-space:nowrap;}',
      '.tr-title{flex:1;min-width:0;font-weight:600;color:#1f2937;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.tr-time{font-size:11px;color:#6b7280;white-space:nowrap;}',
      '.gm-bak-note{font-size:12px;line-height:1.8;color:#5b6b82;background:rgba(45,212,191,.07);border-radius:12px;padding:10px 12px;margin-bottom:12px;}',
      '.gm-bak-stat{font-size:13px;color:#243b53;background:#fff;border:1px solid #e5eaf2;border-radius:12px;padding:10px 12px;line-height:1.9;}',
      '.gm-bak-stat b{color:#0d9488;}',
      '.gm-bak-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;}',
      '.gm-fmt{display:flex;flex-direction:column;gap:8px;width:100%;}',
      '.gm-fmt-i{display:flex;gap:9px;align-items:flex-start;border:1px solid #e5eaf2;border-radius:10px;padding:9px 11px;cursor:pointer;font-weight:400;background:#fff;}',
      '.gm-fmt-i input{margin-top:3px;flex:none;}',
      '.gm-fmt-i span{font-size:12.5px;color:#64748b;line-height:1.6;}',
      '.gm-fmt-i b{display:block;font-size:13px;color:#243b53;margin-bottom:1px;}',
      '.gm-fmt-i:has(input:checked){border-color:#2dd4bf;background:rgba(45,212,191,.06);}',
      '.gm-bak-log{font-size:12px;color:#0d9488;min-height:18px;margin-top:10px;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ========================================================================
  // 追加 B：完整数据备份 / 恢复 / 学期清空
  // 与 1.5.0 的「学期归档（人可读的 txt+照片）」互补：
  //   - 学期归档：给人看、交材料，不能还原
  //   - 完整备份：给工作台自己用，可在任意设备原样还原
  // ========================================================================
  const BAK_MAGIC = 'lili-workbench-backup';
  const BAK_VERSION = 1;

  function idbAll(name) {
    return DB.open().then(function (db) {
      return new Promise(function (res, rej) {
        const req = db.transaction(name, 'readonly').objectStore(name).getAll();
        req.onsuccess = function () { res(req.result || []); };
        req.onerror = function () { rej(req.error); };
      });
    });
  }
  function idbClear(names) {
    return DB.open().then(function (db) {
      return new Promise(function (res, rej) {
        const tx = db.transaction(names, 'readwrite');
        names.forEach(function (n) { tx.objectStore(n).clear(); });
        tx.oncomplete = function () { res(); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function humanSize(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    if (n < 1073741824) return (n / 1048576).toFixed(1) + ' MB';
    return (n / 1073741824).toFixed(2) + ' GB';
  }
  function todayTag() {
    const d = new Date();
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
  }
  function semesterTag() {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    if (m >= 8) return y + '-秋季学期';
    if (m <= 1) return (y - 1) + '-秋季学期';
    return y + '-春季学期';
  }
  function safeFile(blob, name) {
    try { saveBlob(blob, name); } catch (e) { UI.toast('保存文件失败：' + (e && e.message || e), 'error'); }
  }

  async function buildFullBackup(onProgress) {
    if (!window.JSZip) throw new Error('打包组件未加载，请刷新页面后重试');
    const zip = new window.JSZip();
    const items = await idbAll('items');
    const days = await idbAll('calendar');
    const files = await idbAll('files');
    const cfg = {};
    [NAV_KEY, MODS_KEY, SEC_KEY].forEach(function (k) {
      try { const v = localStorage.getItem(k); if (v != null) cfg[k] = v; } catch (e) {}
    });
    let authRaw = null;
    try { authRaw = localStorage.getItem('lili_auth'); } catch (e) {}
    const counts = {};
    items.forEach(function (it) { counts[it.store] = (counts[it.store] || 0) + 1; });
    const fileMeta = files.map(function (f) {
      return { id: f.id, name: f.name, type: f.type, size: f.size || (f.blob && f.blob.size) || 0 };
    });
    zip.file('data.json', JSON.stringify({
      meta: {
        magic: BAK_MAGIC, version: BAK_VERSION, exportedAt: new Date().toISOString(),
        counts: counts, itemCount: items.length, fileCount: files.length, dayCount: days.length
      },
      items: items, calendar: days, files: fileMeta, config: cfg, auth: authRaw
    }));
    const fdir = zip.folder('files');
    for (let i = 0; i < files.length; i++) {
      if (files[i] && files[i].blob) fdir.file(files[i].id, files[i].blob);
      if (onProgress && i && i % 5 === 0) onProgress('正在打包附件 ' + i + '/' + files.length + '…');
    }
    if (onProgress) onProgress('正在压缩…');
    return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }, function (m) {
      if (onProgress) onProgress('正在压缩 ' + Math.round(m.percent) + '%…');
    });
  }

  async function restoreFullBackup(file, opts, onProgress) {
    opts = opts || {};
    if (!window.JSZip) throw new Error('解压组件未加载，请刷新页面后重试');
    const zip = await window.JSZip.loadAsync(file);
    const entry = zip.file('data.json');
    if (!entry) throw new Error('不是有效的备份包：缺少 data.json');
    const data = JSON.parse(await entry.async('string'));
    if (!data || !data.meta || data.meta.magic !== BAK_MAGIC) throw new Error('备份包格式不匹配');
    if (opts.wipeFirst) await idbClear(['items', 'calendar', 'files']);
    const items = data.items || [], days = data.calendar || [], fms = data.files || [];
    for (let i = 0; i < items.length; i++) {
      await DB.putItem(items[i]);
      if (onProgress && i && i % 20 === 0) onProgress('正在恢复记录 ' + i + '/' + items.length + '…');
    }
    for (let i = 0; i < days.length; i++) await DB.putDay(days[i]);
    for (let i = 0; i < fms.length; i++) {
      const fe = zip.file('files/' + fms[i].id);
      if (!fe) continue;
      const blob = await fe.async('blob');
      await DB.putFile({ id: fms[i].id, name: fms[i].name, type: fms[i].type, size: fms[i].size, blob: blob });
      if (onProgress && i && i % 5 === 0) onProgress('正在恢复附件 ' + i + '/' + fms.length + '…');
    }
    if (data.config) {
      Object.keys(data.config).forEach(function (k) {
        try { if (data.config[k] != null) localStorage.setItem(k, data.config[k]); } catch (e) {}
      });
    }
    if (opts.restoreAuth && data.auth) {
      try { localStorage.setItem('lili_auth', data.auth); } catch (e) {}
    }
    return { items: items.length, days: days.length, files: fms.length };
  }

  function openDataCenter() {
    const body =
      '<div class="gm-bak-note">' +
        '数据只存在你当前这台设备的浏览器里，不会上传到任何服务器。<br>' +
        '<b>完整备份</b>：给工作台自己用的快照，含全部记录、附件、板块设计。换电脑或手机时，在新设备点「从备份恢复」即可原样继续编辑。<br>' +
        '<b>学期归档</b>（在「账户设置」里）：整理成人能读的文本＋照片，适合交材料存档，但不能用来还原。' +
      '</div>' +
      '<div class="gm-bak-stat" id="gm-bak-stat">正在统计…</div>' +
      '<div class="gm-bak-acts">' +
        '<button class="btn btn-primary" id="gm-bak-export" type="button">💾 下载完整备份</button>' +
        '<button class="btn" id="gm-bak-import" type="button">📥 从备份恢复</button>' +
        '<button class="btn" id="gm-bak-cloud" type="button">☁ 云同步</button>' +
        '<button class="btn" id="gm-bak-report" type="button">📱 导出汇报版</button>' +
        '<button class="btn" id="gm-bak-wipe" type="button" style="color:#c0392b;border-color:#f3c9c4">🧹 清空数据（新学期）</button>' +
      '</div>' +
      '<div class="gm-bak-log" id="gm-bak-log"></div>' +
      '<input type="file" id="gm-bak-file" accept=".zip,application/zip" style="display:none">';

    openStackedModal({
      title: '数据备份与学期管理',
      body: body,
      footer: '<button class="btn" id="gm-bak-close" type="button">关闭</button>',
      onMount: function (ctx) {
        const log = function (msg) { const el = ctx.body.querySelector('#gm-bak-log'); if (el) el.textContent = msg || ''; };
        const setBusy = function (busy, label) {
          ['gm-bak-export', 'gm-bak-import', 'gm-bak-wipe', 'gm-bak-cloud', 'gm-bak-report'].forEach(function (id) {
            const b = ctx.body.querySelector('#' + id);
            if (b) b.disabled = busy;
          });
          if (busy && label) log(label);
        };
        ctx.foot.querySelector('#gm-bak-close').addEventListener('click', ctx.close);

        // 统计
        Promise.all([idbAll('items'), idbAll('files'), idbAll('calendar')]).then(function (r) {
          const items = r[0], files = r[1], days = r[2];
          const byStore = {};
          items.forEach(function (it) { byStore[it.store] = (byStore[it.store] || 0) + 1; });
          let totalSize = 0;
          files.forEach(function (f) { totalSize += (f.size || (f.blob && f.blob.size) || 0); });
          const names = {
            laifang: '来访辅导', pinxuan: '品宣工作', waichu: '外出学习',
            huodong: '团员活动', zhuanjie: '团员转接', xinli: '心理文件', mingdan: '成员名单'
          };
          const modsNow = loadMods();
          const parts = Object.keys(byStore).map(function (k) {
            let label = names[k];
            if (!label && k.indexOf('gmmod_') === 0) {
              const mk = k.slice(6);
              label = (modsNow[mk] && modsNow[mk].label) || ('自定义·' + mk);
            }
            return (label || k) + ' <b>' + byStore[k] + '</b> 条';
          });
          ctx.body.querySelector('#gm-bak-stat').innerHTML =
            '当前设备：共 <b>' + items.length + '</b> 条记录 · <b>' + files.length + '</b> 个附件（' + humanSize(totalSize) + '）· 日历事项 <b>' + days.length + '</b> 天' +
            (parts.length ? '<br><span style="font-size:12px;color:#64748b">' + parts.join('　') + '</span>' : '');
        }).catch(function () {
          ctx.body.querySelector('#gm-bak-stat').textContent = '统计数据失败，但备份与恢复仍可使用。';
        });

        // 导出
        ctx.body.querySelector('#gm-bak-export').addEventListener('click', async function () {
          setBusy(true, '正在准备备份…');
          try {
            const blob = await buildFullBackup(log);
            const name = '工作台完整备份_' + semesterTag() + '_' + todayTag() + '.zip';
            safeFile(blob, name);
            log('已生成：' + name + '（' + humanSize(blob.size) + '）。请把它存到网盘或微信文件传输助手，别只留在下载文件夹。');
            UI.toast('备份已下载', 'success');
          } catch (e) {
            log('');
            UI.toast('备份失败：' + (e && e.message || e), 'error');
          } finally { setBusy(false); }
        });

        // 导入
        const fileInput = ctx.body.querySelector('#gm-bak-file');
        ctx.body.querySelector('#gm-bak-import').addEventListener('click', function () { fileInput.click(); });
        ctx.body.querySelector('#gm-bak-cloud').addEventListener('click', function () { openCloudPanel(); });
        ctx.body.querySelector('#gm-bak-report').addEventListener('click', function () { openReportPanel(); });
        fileInput.addEventListener('change', function () {
          const f = fileInput.files && fileInput.files[0];
          fileInput.value = '';
          if (!f) return;
          openRestoreConfirm(f, log, setBusy);
        });

        // 清空
        ctx.body.querySelector('#gm-bak-wipe').addEventListener('click', function () {
          askPasswordDelete(
            '清空所有数据',
            '将删除当前设备上的全部记录、附件与日历事项，工作台回到空白状态。菜单结构与自定义板块设计会保留。' +
            '此操作不可撤销，请务必先点「下载完整备份」。',
            async function () {
              setBusy(true, '正在清空…');
              try {
                await idbClear(['items', 'calendar', 'files']);
                log('已清空，正在刷新…');
                setTimeout(function () { location.reload(); }, 600);
              } catch (e) {
                setBusy(false);
                UI.toast('清空失败：' + (e && e.message || e), 'error');
              }
            }
          );
        });
      }
    });
  }

  function openRestoreConfirm(file, outerLog, outerBusy) {
    const html =
      '<div class="gm-bak-note">即将从文件恢复：<br><b>' + esc(file.name) + '</b>（' + humanSize(file.size) + '）</div>' +
      '<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin-bottom:10px;cursor:pointer">' +
        '<input type="checkbox" id="gm-rs-wipe" style="margin-top:3px">' +
        '<span>恢复前先清空当前设备的数据<br><span style="font-size:12px;color:#64748b">换新设备时勾选更干净；本机合并旧数据时不必勾选。</span></span>' +
      '</label>' +
      '<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;cursor:pointer">' +
        '<input type="checkbox" id="gm-rs-auth" style="margin-top:3px">' +
        '<span>同时恢复备份里的账户密码<br><span style="font-size:12px;color:#64748b">不勾选则沿用当前密码。</span></span>' +
      '</label>';
    openStackedModal({
      title: '恢复备份',
      body: html,
      footer: '<button class="btn" id="gm-rs-cancel" type="button">取消</button>' +
              '<button class="btn btn-primary" id="gm-rs-go" type="button">开始恢复</button>',
      onMount: function (ctx) {
        ctx.foot.querySelector('#gm-rs-cancel').addEventListener('click', ctx.close);
        ctx.foot.querySelector('#gm-rs-go').addEventListener('click', async function () {
          const wipeFirst = ctx.body.querySelector('#gm-rs-wipe').checked;
          const restoreAuth = ctx.body.querySelector('#gm-rs-auth').checked;
          ctx.foot.querySelector('#gm-rs-go').disabled = true;
          ctx.close();
          if (outerBusy) outerBusy(true, '正在恢复…');
          try {
            const r = await restoreFullBackup(file, { wipeFirst: wipeFirst, restoreAuth: restoreAuth }, outerLog);
            if (outerLog) outerLog('恢复完成：' + r.items + ' 条记录、' + r.files + ' 个附件，正在刷新…');
            UI.toast('恢复完成，即将刷新', 'success');
            setTimeout(function () { location.reload(); }, 900);
          } catch (e) {
            if (outerBusy) outerBusy(false);
            if (outerLog) outerLog('');
            UI.toast('恢复失败：' + (e && e.message || e), 'error');
          }
        });
      }
    });
  }

  function injectDataBtn() {
    const right = document.querySelector('.topbar-right');
    if (!right || document.getElementById('gm-data-btn')) return;
    const b = document.createElement('button');
    b.className = 'who';
    b.id = 'gm-data-btn';
    b.type = 'button';
    b.title = '数据备份、恢复与学期清空';
    b.innerHTML = '💾 <span>数据</span>';
    b.addEventListener('click', openDataCenter);
    right.insertBefore(b, right.firstChild);
  }

  function initExtras() {
    extStyle();
    // 窄屏（手机）默认收起侧边目录，避免遮住内容
    try {
      if (window.innerWidth <= 880) {
        const app = document.querySelector('.app');
        if (app) app.classList.add('nav-collapsed');
      }
    } catch (e) {}
    injectDataBtn();
    extRefreshAll();
    const content = document.getElementById('content');
    if (content) {
      new MutationObserver(extSchedule).observe(content, { childList: true, subtree: true });
    }
    setInterval(extSchedule, 8000);
    // 日历重绘后同步标注（与 1.5.0 的橙/绿点叠加，不冲突）
    try {
      const origRM = window.Calendar.renderMonth;
      window.Calendar.renderMonth = function () {
        const r = origRM.apply(this, arguments);
        setTimeout(extDecorate, 0);
        return r;
      };
    } catch (e) {}
    // 顶栏若被重渲染，补回按钮
    setInterval(injectDataBtn, 5000);
  }


  // ========================================================================
  // 追加 C2：Supabase 云同步（REST 直连）
  //  - items / files / calendar 三张表与本地 IndexedDB 一一对应
  //  - 上传：本地记录、附件、日历事项 upsert 到云端；已存在附件跳过
  //  - 下载：云端数据合并 / 清空后写回本地
  // ========================================================================
  const SUPA_URL = 'https://igturbwyssewzpdcdigx.supabase.co';
  const SUPA_KEY = 'sb_publishable_4THMm4DNm9bnou3CbSQhqA_jQ98O0qo';
  const SUPA_LAST_KEY = 'lili_supa_last_v1';

  function supaLast() { try { return parseInt(localStorage.getItem(SUPA_LAST_KEY) || '0', 10) || 0; } catch (e) { return 0; } }
  function setSupaLast(t) { try { localStorage.setItem(SUPA_LAST_KEY, String(t)); } catch (e) {} }

  function supaIso(ts) {
    const n = Number(ts) || 0;
    const d = n > 946684800000 ? new Date(n) : new Date();
    return d.toISOString();
  }
  function supaFromIso(v) {
    if (!v) return Date.now();
    const t = new Date(v).getTime();
    return isNaN(t) ? Date.now() : t;
  }

  async function supaFetch(path, options) {
    const opt = options || {};
    const headers = {
      apikey: SUPA_KEY,
      Authorization: 'Bearer ' + SUPA_KEY,
      'Content-Type': 'application/json',
      Prefer: opt.prefer || 'return=representation,resolution=merge-duplicates'
    };
    const resp = await fetch(SUPA_URL + '/rest/v1/' + path, {
      method: opt.method || 'GET',
      headers: headers,
      body: opt.body ? JSON.stringify(opt.body) : undefined
    });
    if (!resp.ok) {
      const txt = await resp.text();
      throw new Error('云端返回 ' + resp.status + '：' + txt.slice(0, 180));
    }
    const ct = resp.headers.get('content-type') || '';
    return ct.indexOf('json') >= 0 ? resp.json() : resp.text();
  }

  async function supaBatchUpsert(table, rows, conflict) {
    if (!rows.length) return;
    const size = 50;
    for (let i = 0; i < rows.length; i += size) {
      const chunk = rows.slice(i, i + size);
      await supaFetch(table + '?on_conflict=' + conflict, { method: 'POST', body: chunk });
    }
  }

  function supaBlobToB64(blob) {
    return new Promise(function (res, rej) {
      const r = new FileReader();
      r.onload = function () { res(String(r.result || '').split(',')[1] || ''); };
      r.onerror = function () { rej(new Error('附件读取失败')); };
      r.readAsDataURL(blob);
    });
  }

  // 把附件读成 bytea hex 串（\x…），供 PostgREST 写入真正的二进制
  function supaBlobToHex(blob) {
    return new Promise(function (res, rej) {
      const r = new FileReader();
      r.onload = function () {
        const b = new Uint8Array(r.result);
        let h = '\\x';
        for (let i = 0; i < b.length; i++) h += b[i].toString(16).padStart(2, '0');
        res(h);
      };
      r.onerror = function () { rej(new Error('附件读取失败')); };
      r.readAsArrayBuffer(blob);
    });
  }

  // 上传前压缩大图：最长边 1600px、JPEG 0.75；非图片或压缩后更大则保留原图
  function supaCompressImage(blob) {
    return new Promise(function (resolve) {
      if (!blob || !blob.type || blob.type.indexOf('image/') !== 0) return resolve(blob);
      var img = new Image();
      var url = URL.createObjectURL(blob);
      img.onload = function () {
        var MAX = 1600, w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          var k = MAX / Math.max(w, h);
          w = Math.round(w * k); h = Math.round(h * k);
        }
        var cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        cv.toBlob(function (b) {
          URL.revokeObjectURL(url);
          resolve(b || blob);
        }, 'image/jpeg', 0.75);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(blob); };
      img.src = url;
    });
  }

  function supaDecodeBytea(val) {
    if (val == null) return new Uint8Array();
    if (typeof val === 'string') {
      if (val.indexOf('\\x') === 0) {
        const hex = val.slice(2), u = new Uint8Array(hex.length / 2);
        for (let i = 0; i < u.length; i++) u[i] = parseInt(hex.substr(i * 2, 2), 16);
        return u;
      }
      const bin = atob(val), u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return u;
    }
    return new Uint8Array(val);
  }

  async function supaUpload(onProgress) {
    const say = function (m) { if (onProgress) onProgress(m); };
    const items = await idbAll('items');
    const days = await idbAll('calendar');
    const files = await idbAll('files');

    say('正在上传记录…');
    const rows = items.map(function (it) {
      return {
        id: it.id, store: it.store, data: it.data || {}, files: it.files || [],
        created_at: supaIso(it.createdAt), updated_at: supaIso(it.updatedAt || it.createdAt)
      };
    });
    await supaBatchUpsert('items', rows, 'id');

    const crows = days.map(function (d) {
      return { date: d.date, items: d.items || [], updated_at: supaIso(Date.now()) };
    });
    await supaBatchUpsert('calendar', crows, 'date');

    say('正在核对附件…');
    const remote = await supaFetch('files?select=id');
    const have = {};
    (remote || []).forEach(function (r) { have[r.id] = 1; });
    let sent = 0, skipped = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (!f || !f.blob) continue;
      if (have[f.id]) { skipped++; continue; }
      say('上传附件 ' + (i + 1) + '/' + files.length + '：' + (f.name || ''));
      let useBlob = f.blob;
      try { const c = await supaCompressImage(f.blob); if (c && c.size < useBlob.size) useBlob = c; } catch (e) {}
      const hex = await supaBlobToHex(useBlob);
      await supaFetch('files?on_conflict=id', { method: 'POST', body: {
        id: f.id, name: f.name, type: useBlob.type, size: useBlob.size, blob: hex
      }});
      sent++;
    }
    setSupaLast(Date.now());
    return { items: items.length, files: files.length, sent: sent, skipped: skipped };
  }

  async function supaRestore(opts, onProgress) {
    opts = opts || {};
    const say = function (m) { if (onProgress) onProgress(m); };
    say('正在读取云端数据…');
    const rItems = await supaFetch('items?select=*');
    const rDays = await supaFetch('calendar?select=*');
    // 附件只先取 id 清单；本地没有的再逐条单独拉 blob，避免一次性回读全部大附件超时
    const rFileIds = await supaFetch('files?select=id');

    if (opts.wipeFirst) await idbClear(['items', 'calendar', 'files']);
    for (let i = 0; i < (rItems || []).length; i++) {
      const it = rItems[i];
      await DB.putItem({
        id: it.id, store: it.store, data: it.data || {}, files: it.files || [],
        createdAt: supaFromIso(it.created_at), updatedAt: supaFromIso(it.updated_at)
      });
    }
    for (let i = 0; i < (rDays || []).length; i++) {
      const d = rDays[i];
      await DB.putDay({ date: d.date, items: d.items || [] });
    }
    let got = 0, have = 0;
    const total = (rFileIds || []).length;
    for (let i = 0; i < total; i++) {
      const rid = rFileIds[i].id;
      const local = await DB.getFile(rid);
      if (local) { have++; continue; }
      say('下载附件 ' + (i + 1) + '/' + total + '：' + rid);
      const rows = await supaFetch('files?select=*&id=eq.' + encodeURIComponent(rid));
      const f = (rows || [])[0];
      if (!f) continue;
      const bytes = supaDecodeBytea(f.blob);
      await DB.putFile({
        id: f.id, name: f.name, type: f.type, size: f.size,
        blob: new Blob([bytes], { type: f.type || 'application/octet-stream' })
      });
      got++;
    }
    setSupaLast(Date.now());
    return { items: (rItems || []).length, files: total, got: got, have: have };
  }

  async function supaSelfTest() {
    const steps = [];
    const push = function (name, ok, detail) { steps.push({ name: name, ok: ok, detail: detail || '' }); };
    try {
      await supaFetch('items?select=id&limit=1');
      push('云端连接', true, '接口可访问');
    } catch (e) {
      push('云端连接', false, e.message);
      return steps;
    }
    try {
      const fi = await supaFetch('files?select=id&limit=1');
      push('附件表', true, (fi || []).length + ' 个附件');
    } catch (e) { push('附件表', false, e.message); }
    try {
      const ca = await supaFetch('calendar?select=date&limit=1');
      push('日历表', true, (ca || []).length + ' 天事项');
    } catch (e) { push('日历表', false, e.message); }
    return steps;
  }

  // ========================================================================
  // 追加 C：腾讯云 CloudBase 同步（端到端加密）
  //  - 云端只存密文；密钥由「同步码」经 PBKDF2 派生，服务器与腾讯云都拿不到明文
  //  - 存放路径由同步码的 SHA-256 派生，不可枚举、不可猜测
  //  - 附件按文件单独上传，已存在的自动跳过
  // ========================================================================
  const CLOUD_ENV = 'lili-psy-d6ghrqkejd33a8a21';
  const CLOUD_PASS_KEY = 'lili_cloud_pass_v1';
  const CLOUD_LAST_KEY = 'lili_cloud_last_v1';
  const CLOUD_NS_SALT = 'lili-workbench-ns-v1:';
  const CLOUD_KEY_SALT = 'lili-workbench-key-v1';
  const CLOUD_ITER = 200000;

  let cbApp = null, cbAuth = null, cbLoading = null;
  const cEnc = new TextEncoder(), cDec = new TextDecoder();

  function cloudPass() {
    try { return localStorage.getItem(CLOUD_PASS_KEY) || ''; } catch (e) { return ''; }
  }
  function setCloudPass(p) {
    try { p ? localStorage.setItem(CLOUD_PASS_KEY, p) : localStorage.removeItem(CLOUD_PASS_KEY); } catch (e) {}
  }
  function cloudLast() {
    try { return parseInt(localStorage.getItem(CLOUD_LAST_KEY) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function setCloudLast(t) { try { localStorage.setItem(CLOUD_LAST_KEY, String(t)); } catch (e) {} }
  function fmtTime(t) {
    if (!t) return '尚未同步';
    const d = new Date(t);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function loadCloudSdk() {
    if (window.cloudbase && window.cloudbase.init) return Promise.resolve();
    if (cbLoading) return cbLoading;
    cbLoading = new Promise(function (res, rej) {
      const s = document.createElement('script');
      s.src = 'assets/vendor/cloudbase.full.js';
      s.async = true;
      s.onload = function () {
        if (window.cloudbase && window.cloudbase.init) res();
        else rej(new Error('云组件加载异常，请刷新后重试'));
      };
      s.onerror = function () { rej(new Error('云组件文件缺失（assets/vendor/cloudbase.full.js），请确认已上传完整')); };
      document.head.appendChild(s);
    });
    return cbLoading;
  }

  async function cloudInit() {
    await loadCloudSdk();
    if (cbApp && cbAuth) return cbApp;
    const app = window.cloudbase.init({ env: CLOUD_ENV });
    const auth = app.auth({ persistence: 'local' });
    let st = null;
    try { st = await auth.getLoginState(); } catch (e) {}
    if (!st) {
      try {
        if (typeof auth.signInAnonymously === 'function') await auth.signInAnonymously();
        else await auth.anonymousAuthProvider().signIn();
      } catch (e) {
        throw new Error('云端「匿名登录」尚未开启。请到云开发控制台 → 身份认证 → 登录方式，把「匿名登录」打开后重试');
      }
    }
    cbApp = app; cbAuth = auth;
    return app;
  }

  function needCrypto() {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('当前环境不支持加密，请通过 https 打开网页（不要用本地文件直接打开）');
    }
  }

  async function deriveKey(pass) {
    needCrypto();
    const base = await crypto.subtle.importKey('raw', cEnc.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: cEnc.encode(CLOUD_KEY_SALT), iterations: CLOUD_ITER, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
    );
  }
  async function needNs(pass) {
    const h = await crypto.subtle.digest('SHA-256', cEnc.encode(CLOUD_NS_SALT + pass));
    return Array.prototype.map.call(new Uint8Array(h), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('').slice(0, 40);
  }
  async function sealBuf(key, bytes) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, bytes);
    const out = new Uint8Array(12 + ct.byteLength);
    out.set(iv, 0); out.set(new Uint8Array(ct), 12);
    return out;
  }
  async function openBuf(key, buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    if (u8.length < 13) throw new Error('数据损坏');
    const iv = u8.slice(0, 12), ct = u8.slice(12);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, ct));
  }

  async function cloudPut(path, bytes) {
    const app = await cloudInit();
    const blob = new Blob([bytes], { type: 'application/octet-stream' });
    const r = await app.uploadFile({ cloudPath: path, filePath: blob });
    if (r && r.code) throw new Error(r.message || ('上传失败 ' + r.code));
    return r;
  }

  async function cloudGet(path) {
    const app = await cloudInit();
    const r = await app.getTempFileURL({ fileList: [path] });
    const f = r && r.fileList && r.fileList[0];
    if (!f || !f.tempFileURL) throw new Error('云端还没有同步过数据');
    const resp = await fetch(f.tempFileURL);
    if (!resp.ok) throw new Error('下载失败：' + resp.status);
    return new Uint8Array(await resp.arrayBuffer());
  }

  async function cloudRemove(path) {
    try {
      const app = await cloudInit();
      await app.deleteFile({ fileList: [path] });
    } catch (e) {}
  }

  // 上传：本地 → 云端
  async function cloudUpload(pass, onProgress) {
    const say = function (m) { if (onProgress) onProgress(m); };
    needCrypto();
    const key = await deriveKey(pass);
    const ns = await needNs(pass);
    say('正在连接云端…');
    await cloudInit();

    // 先读云端清单，跳过已上传的附件
    const remote = {};
    let remoteMeta = null;
    try {
      const buf = await cloudGet(ns + '/meta.bin');
      const plain = await openBuf(key, buf);
      remoteMeta = JSON.parse(cDec.decode(plain));
      (remoteMeta.files || []).forEach(function (f) { remote[f.id] = 1; });
    } catch (e) {
      // 云端为空，或同步码与云端已有数据不一致
      if (/解密|operation|decrypt/i.test(String(e && e.message || e))) {
        throw new Error('这个同步码和云端已有数据对不上。请确认同步码是否输错；如果换了新码，请先到控制台清空云端数据');
      }
    }

    const items = await idbAll('items');
    const days = await idbAll('calendar');
    const files = await idbAll('files');
    let sent = 0, skipped = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (!f || !f.blob) continue;
      if (remote[f.id]) { skipped++; continue; }
      say('上传附件 ' + (i + 1) + '/' + files.length + '：' + (f.name || ''));
      const buf = await f.blob.arrayBuffer();
      const sealed = await sealBuf(key, new Uint8Array(buf));
      await cloudPut(ns + '/files/' + f.id + '.bin', sealed);
      sent++;
    }

    const meta = {
      app: 'lili-workbench', version: 1, updatedAt: Date.now(),
      items: items, calendar: days,
      files: files.map(function (f) {
        return { id: f.id, name: f.name, type: f.type, size: f.size || (f.blob && f.blob.size) || 0 };
      })
    };
    say(sent ? '正在写入数据清单…' : '数据没有变化，正在更新同步时间…');
    const sealedMeta = await sealBuf(key, cEnc.encode(JSON.stringify(meta)));
    await cloudPut(ns + '/meta.bin', sealedMeta);
    setCloudLast(meta.updatedAt);
    return { items: items.length, files: files.length, sent: sent, skipped: skipped };
  }

  // 下载：云端 → 本地
  async function cloudRestore(pass, opts, onProgress) {
    opts = opts || {};
    const say = function (m) { if (onProgress) onProgress(m); };
    needCrypto();
    const key = await deriveKey(pass);
    const ns = await needNs(pass);
    say('正在读取云端数据…');
    let plain;
    try {
      const buf = await cloudGet(ns + '/meta.bin');
      plain = await openBuf(key, buf);
    } catch (e) {
      const msg = String(e && e.message || e);
      if (/云端还没有同步过/.test(msg)) throw new Error('云端还没有这份同步码的数据，请先在电脑上点「上传到云端」');
      throw new Error('同步码不正确，或云端数据已损坏');
    }
    const meta = JSON.parse(cDec.decode(plain));
    if (!meta || meta.app !== 'lili-workbench') throw new Error('云端数据格式不认识');

    if (opts.wipeFirst) await idbClear(['items', 'calendar', 'files']);
    for (let i = 0; i < (meta.items || []).length; i++) {
      await DB.putItem(meta.items[i]);
    }
    for (let i = 0; i < (meta.calendar || []).length; i++) {
      await DB.putDay(meta.calendar[i]);
    }
    const fs = meta.files || [];
    let got = 0, have = 0;
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      const local = await DB.getFile(f.id);
      if (local) { have++; continue; }
      say('下载附件 ' + (i + 1) + '/' + fs.length + '：' + (f.name || ''));
      try {
        const buf = await cloudGet(ns + '/files/' + f.id + '.bin');
        const raw = await openBuf(key, buf);
        await DB.putFile({
          id: f.id, name: f.name, type: f.type, size: f.size,
          blob: new Blob([raw], { type: f.type || 'application/octet-stream' })
        });
        got++;
      } catch (e) { /* 单个附件失败不阻断整体 */ }
    }
    setCloudLast(meta.updatedAt);
    return { items: (meta.items || []).length, files: fs.length, got: got, have: have, updatedAt: meta.updatedAt };
  }

  // 连接自检：定位到底哪一步卡住
  async function cloudSelfTest() {
    const steps = [];
    const push = function (name, ok, detail) { steps.push({ name: name, ok: ok, detail: detail || '' }); };
    try {
      push('云组件文件', true, '已加载');
    } catch (e) {}
    try {
      await loadCloudSdk();
      push('云组件加载', true, 'SDK 就绪');
    } catch (e) {
      push('云组件加载', false, e.message);
      return steps;
    }
    let uid = '';
    try {
      await cloudInit();
      try {
        const st = await cbAuth.getLoginState();
        uid = (st && st.user && st.user.uid) || '';
      } catch (e) {}
      push('匿名登录', true, uid ? ('身份 ' + uid.slice(0, 6) + '…') : '已登录');
    } catch (e) {
      push('匿名登录', false, e.message);
      return steps;
    }
    const probe = 'lili-wb-selftest/' + Date.now() + '.txt';
    try {
      await cloudPut(probe, cEnc.encode('ok'));
      push('上传文件', true, '成功');
    } catch (e) {
      push('上传文件', false, (e && e.message || e) + '（请在控制台把云存储权限设为：所有用户可读、所有用户可写）');
      return steps;
    }
    try {
      const back = await cloudGet(probe);
      push('下载文件', true, cDec.decode(back) === 'ok' ? '内容一致' : '内容不一致');
    } catch (e) {
      push('下载文件', false, e.message);
    }
    await cloudRemove(probe);
    push('清理测试文件', true, '完成');
    return steps;
  }

  function openCloudPanel() {
    const html =
      '<div class="gm-bak-note">' +
        '云端保存你录入的记录、附件与日历事项；换设备打开同一站点后，点「从云端更新」即可取回。<br>' +
        '上传会把本机数据写入云端（同一条记录以本机为准覆盖）；下载可选择合并，或先清空本机再恢复。' +
      '</div>' +
      '<div class="gm-bak-log" id="gm-cloud-log">上次同步：' + fmtTime(supaLast()) + '</div>' +
      '<div class="gm-bak-acts">' +
        '<button class="btn btn-primary" id="gm-cloud-up" type="button">⬆ 上传到云端</button>' +
        '<button class="btn" id="gm-cloud-down" type="button">⬇ 从云端更新</button>' +
        '<button class="btn" id="gm-cloud-test" type="button">🔍 测试连接</button>' +
      '</div>' +
      '<div id="gm-cloud-steps" style="margin-top:10px"></div>';
    openStackedModal({
      title: '☁ 云同步（Supabase）',
      body: html,
      footer: '<button class="btn" id="gm-cloud-close" type="button">关闭</button>',
      onMount: function (ctx) {
        const log = function (m) { const el = ctx.body.querySelector('#gm-cloud-log'); if (el) el.textContent = m || ''; };
        const stepsBox = ctx.body.querySelector('#gm-cloud-steps');
        const busy = function (b) {
          ['gm-cloud-up', 'gm-cloud-down', 'gm-cloud-test'].forEach(function (id) {
            const el = ctx.body.querySelector('#' + id); if (el) el.disabled = b;
          });
        };
        ctx.foot.querySelector('#gm-cloud-close').addEventListener('click', ctx.close);

        ctx.body.querySelector('#gm-cloud-up').addEventListener('click', async function () {
          if (!confirm('将把当前设备的数据上传（写入云端，同一条记录以本机为准覆盖）。确定继续？')) return;
          busy(true);
          try {
            const r = await supaUpload(log);
            log('上传完成：' + r.items + ' 条记录、' + r.files + ' 个附件（新增 ' + r.sent + '，跳过 ' + r.skipped + '）· ' + fmtTime(Date.now()));
            UI.toast('已上传到云端', 'success');
          } catch (e) {
            const m = (e && e.message) || String(e);
            log('上传失败：' + m);
            UI.toast('上传失败：' + m, 'error');
          } finally { busy(false); }
        });

        ctx.body.querySelector('#gm-cloud-down').addEventListener('click', async function () {
          const wipe = confirm('是否先用云端数据覆盖本机？\n\n确定＝先清空本机再恢复（推荐在新设备上这样做）\n取消＝合并到现有数据（同 ID 会被覆盖）');
          busy(true);
          try {
            const r = await supaRestore({ wipeFirst: wipe }, log);
            log('更新完成：' + r.items + ' 条记录、附件新增 ' + r.got + '（已有 ' + r.have + '）· ' + fmtTime(Date.now()));
            UI.toast('已从云端更新，即将刷新', 'success');
            setTimeout(function () { location.reload(); }, 1200);
          } catch (e) {
            const m = (e && e.message) || String(e);
            log('更新失败：' + m);
            UI.toast('更新失败：' + m, 'error');
          } finally { busy(false); }
        });

        ctx.body.querySelector('#gm-cloud-test').addEventListener('click', async function () {
          busy(true);
          stepsBox.innerHTML = '<div class="gm-bak-log">正在检测…</div>';
          try {
            const steps = await supaSelfTest();
            stepsBox.innerHTML = steps.map(function (s) {
              return '<div class="gm-bak-log" style="color:' + (s.ok ? '#0d9488' : '#c0392b') + '">' +
                (s.ok ? '✓ ' : '✗ ') + esc(s.name) + (s.detail ? '　<span style="color:#64748b;font-weight:400">' + esc(s.detail) + '</span>' : '') + '</div>';
            }).join('');
          } catch (e) {
            stepsBox.innerHTML = '<div class="gm-bak-log" style="color:#c0392b">检测失败：' + esc(e && e.message || e) + '</div>';
          } finally { busy(false); }
        });
      }
    });
  }

  // ================= 追加 D：后台自动同步 =================
  //  - 写操作（记录/附件/日历）后防抖 15 秒增量上传，不打断录入
  //  - 打开网页进入主页后，自动从云端合并一次（不清空本机）
  //  - 离线或失败时静默保留待同步状态，下次写操作/启动再重试；手动按钮保留
  let autoTimer = null, autoSyncing = false, autoDirty = false, autoRestored = false;

  function scheduleAutoSync() {
    autoDirty = true;
    if (autoSyncing) return;
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = setTimeout(autoSyncNow, 15000);
  }

  async function autoSyncNow() {
    if (autoSyncing) return;
    autoSyncing = true;
    try {
      await supaUpload(function () {});
      autoDirty = false;
    } catch (e) { /* 保留待同步状态，稍后重试 */ }
    finally {
      autoSyncing = false;
      if (autoDirty) scheduleAutoSync();
    }
  }

  async function autoRestoreOnce() {
    if (autoRestored) return;
    autoRestored = true;
    try { await supaRestore({ wipeFirst: false }, function () {}); } catch (e) { /* 离线/失败静默 */ }
  }

  function hookAutoSync() {
    ['putItem', 'deleteItem', 'putFile', 'deleteFile', 'putDay'].forEach(function (m) {
      if (typeof window.DB[m] !== 'function') return;
      const orig = window.DB[m].bind(window.DB);
      window.DB[m] = async function () {
        const r = await orig.apply(null, arguments);
        scheduleAutoSync();
        return r;
      };
    });
  }

  // ================= 启动（等待页面脚本就绪） =================
  // ================= 段 D：导出「汇报版」离线单文件 =================
  //  用途：期末汇报 / 会议室一体机 / 临时借别人电脑 —— 生成一个自带全部数据的 HTML
  //  特点：无外部依赖、可离线打开、可打印成 PDF、图片内联压缩
  const RPT_STORES = [
    ['laifang', '来访辅导'],
    ['pinxuan', '品宣工作'],
    ['waichu', '外出学习'],
    ['huodong', '团员活动'],
    ['mingdan', '成员名单'],
    ['zhuanjie', '团员转接'],
    ['xinli', '心理文件']
  ];
  const RPT_LABEL = {
    theme: '主题', name: '姓名', date: '日期', place: '地点', count: '次数',
    content: '内容', gender: '性别', age: '年龄', className: '班级',
    visitTime: '来访时间', problem: '问题类型', record: '辅导记录',
    category: '分类', remark: '备注', role: '分工', note: '说明'
  };
  const RPT_TITLE_KEYS = ['theme', 'name', 'category'];
  const RPT_DATE_FULL = ['visitTime', 'date', 'time'];
  const RPT_DATE_KEYS = ['date', 'visitTime', 'time'];
  const RPT_BODY_KEYS = ['content', 'record', 'remark', 'note'];

  function rptEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function rptDate(it) {
    const d = it.data || {};
    for (let i = 0; i < RPT_DATE_KEYS.length; i++) {
      const v = d[RPT_DATE_KEYS[i]];
      if (v) return String(v).slice(0, 10);
    }
    if (it.createdAt) {
      const t = new Date(it.createdAt);
      return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    }
    return '';
  }

  function rptDateFull(it) {
    const d = it.data || {};
    for (let i = 0; i < RPT_DATE_FULL.length; i++) {
      const v = d[RPT_DATE_FULL[i]];
      if (v) return String(v);
    }
    return rptDate(it);
  }

  function rptTitle(it) {
    const d = it.data || {};
    for (let i = 0; i < RPT_TITLE_KEYS.length; i++) {
      const v = d[RPT_TITLE_KEYS[i]];
      if (v) return String(v);
    }
    for (const k in d) {
      if (d[k] && typeof d[k] === 'string') return d[k].slice(0, 40);
    }
    return '未命名记录';
  }

  // 把图片压到 maxSide 以内、转 JPEG，控制汇报文件体积
  async function rptImage(blob, maxSide, quality) {
    try {
      if (!/^image\//i.test(blob.type || '')) return null;
      const bmp = await createImageBitmap(blob);
      let w = bmp.width, h = bmp.height;
      const s = Math.min(1, maxSide / Math.max(w, h));
      w = Math.max(1, Math.round(w * s));
      h = Math.max(1, Math.round(h * s));
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      const cx = cv.getContext('2d');
      cx.fillStyle = '#ffffff';
      cx.fillRect(0, 0, w, h);
      cx.drawImage(bmp, 0, 0, w, h);
      if (bmp.close) bmp.close();
      return cv.toDataURL('image/jpeg', quality);
    } catch (e) {
      return null;
    }
  }

  // ---------- 汇报统计 ----------
  const RPT_GRADE_ORDER = ['高一', '高二', '高三', '初一', '初二', '初三', '其他年级', '未填班级'];

  function rptStats(groups) {
    const lf = groups.laifang || [];
    const people = {};
    let chars = 0, words = 0;
    const grade = {}, month = {};

    lf.forEach(function (it) {
      const d = it.data || {};
      const nm = String(d.name || '').trim();
      const cls = String(d.className || '').trim();
      if (nm) people[nm + '|' + cls] = 1;

      const txt = String(d.record || d.content || '').replace(/\s/g, '');
      chars += txt.length;
      if (d.record) words += 1;

      const m = cls.match(/(高[一二三]|初[一二三])/);
      const g = m ? m[1] : (cls ? '其他年级' : '未填班级');
      grade[g] = (grade[g] || 0) + 1;

      const ds = String(d.visitTime || d.date || rptDate(it) || '');
      const k = ds.slice(0, 7);
      if (/^\d{4}-\d{2}$/.test(k)) month[k] = (month[k] || 0) + 1;
    });

    return {
      lfCount: lf.length,
      people: Object.keys(people).length,
      chars: chars,
      recordCount: words,
      grade: grade,
      month: month,
      px: (groups.pinxuan || []).length,
      wc: (groups.waichu || []).length,
      hd: (groups.huodong || []).length
    };
  }

  function rptNum(n) {
    n = n || 0;
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function rptBars(pairs, unit, total) {
    if (!pairs.length) return '<div class="empty">暂无数据</div>';
    let max = 0, sum = 0;
    pairs.forEach(function (p) { if (p[1] > max) max = p[1]; sum += p[1]; });
    let out = '';
    pairs.forEach(function (p) {
      const label = p[0], v = p[1];
      const pct = max ? Math.round(v / max * 100) : 0;
      const share = sum ? Math.round(v / sum * 100) : 0;
      out += '<div class="br"><span class="bl">' + rptEsc(label) + '</span>'
        + '<span class="bt"><i style="width:' + Math.max(share, 6) + '%"></i></span>'
        + '<span class="bv">' + v + ' ' + unit + ' · ' + share + '%</span></div>';
    });
    return out;
  }

  function rptMonthKey(k) {
    const p = k.split('-');
    return p.length === 2 ? (parseInt(p[1], 10) + ' 月') : k;
  }

  function rptMonthFill(map) {
    const keys = Object.keys(map).sort();
    if (keys.length < 2) return map;
    const out = {};
    const s = keys[0], e = keys[keys.length - 1];
    let y = parseInt(s.slice(0, 4), 10), m = parseInt(s.slice(5, 7), 10);
    const ey = parseInt(e.slice(0, 4), 10), em = parseInt(e.slice(5, 7), 10);
    let guard = 0;
    while ((y < ey || (y === ey && m <= em)) && guard++ < 60) {
      const k = y + '-' + String(m).padStart(2, '0');
      out[k] = map[k] || 0;
      m++; if (m > 12) { m = 1; y++; }
    }
    return out;
  }

  function rptDashHtml(groups) {
    const st = rptStats(groups);
    const hasAny = st.lfCount || st.px || st.wc;
    if (!hasAny) return '';
    const gradeMap = {}; Object.keys(st.grade).forEach(function (k) { gradeMap[k] = st.grade[k]; });
    const monthMap = rptMonthFill(st.month);

    const gradePairs = RPT_GRADE_ORDER.filter(function (g) { return st.grade[g]; })
      .map(function (g) { return [g, st.grade[g]]; });
    Object.keys(st.grade).forEach(function (g) {
      if (RPT_GRADE_ORDER.indexOf(g) < 0) gradePairs.push([g, st.grade[g]]);
    });
    const monthPairs = Object.keys(monthMap).sort().map(function (k) { return [rptMonthKey(k), monthMap[k]]; });

    let h = '<section id="m-dash"><h2>数据概览<span class="cnt">按所选日期范围统计</span></h2>';
    h += '<div class="kpis">';
    h += '<div class="kpi"><b>' + st.people + '</b><span>辅导学生人数</span></div>';
    h += '<div class="kpi"><b>' + rptNum(st.chars) + '</b><span>辅导记录总字数</span></div>';
    h += '<div class="kpi"><b>' + st.lfCount + '</b><span>来访辅导次数</span></div>';
    h += '<div class="kpi"><b>' + st.px + '</b><span>品宣推文</span></div>';
    h += '<div class="kpi"><b>' + st.wc + '</b><span>外出学习</span></div>';
    h += '</div>';
    h += '<div class="charts">';
    h += '<div class="chart"><h3>来访学生年级分布（' + st.lfCount + ' 人次）</h3>' + rptBars(gradePairs, '人次', st.lfCount) + '</div>';
    h += '<div class="chart"><h3>来访时间分布（按月）</h3>' + rptBars(monthPairs, '人次', st.lfCount) + '</div>';
    h += '</div>';
    if (st.lfCount || st.px || st.wc) {
      let note = '';
      if (st.lfCount) {
        note = '平均每条辅导记录 ' + Math.round(st.chars / Math.max(st.lfCount, 1)) + ' 字；'
          + '人均来访 ' + (st.people ? (st.lfCount / st.people).toFixed(1) : '0') + ' 次（同名学生按「姓名＋班级」去重）。';
      }
      note += (note ? '　' : '') + '品宣推文、外出学习均按对应板块的记录条数统计。';
      h += '<div class="dash-note">' + note + '</div>';
    }
    h += '</section>';
    return h;
  }

  function rptHumanSize(n) {
    n = n || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB';
    return (n / 1024 / 1024).toFixed(1) + ' MB';
  }

  function rptCss() {
    return ''
      + '*{box-sizing:border-box}'
      + 'body{margin:0;background:#f4f6f8;color:#1f2933;font:16px/1.7 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.wrap{max-width:980px;margin:0 auto;padding:32px 24px 80px}'
      + '.cover{background:#fff;border-radius:14px;padding:32px 28px;box-shadow:0 1px 3px rgba(16,24,40,.08);margin-bottom:22px}'
      + '.cover h1{margin:0 0 6px;font-size:29px;letter-spacing:.5px}'
      + '.cover .sub{color:#667085;font-size:15px}'
      + '.stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}'
      + '.stat{flex:1 1 130px;background:#f8fafc;border:1px solid #e4e7ec;border-radius:10px;padding:12px 14px}'
      + '.stat b{display:block;font-size:24px;color:#175cd3;line-height:1.2}'
      + '.stat span{color:#667085;font-size:13px}'
      + '.toc{background:#fff;border-radius:14px;padding:18px 24px;margin-bottom:22px;box-shadow:0 1px 3px rgba(16,24,40,.08)}'
      + '.toc h2{margin:0 0 10px;font-size:15px;color:#667085;font-weight:600;letter-spacing:1px}'
      + '.toc a{display:inline-block;margin:0 14px 6px 0;color:#175cd3;text-decoration:none;font-size:15px}'
      + '.toc a:hover{text-decoration:underline}'
      + 'section{background:#fff;border-radius:14px;padding:26px 28px;margin-bottom:22px;box-shadow:0 1px 3px rgba(16,24,40,.08)}'
      + 'section>h2{margin:0 0 4px;font-size:22px;border-left:5px solid #175cd3;padding-left:12px}'
      + '.cnt{color:#98a2b3;font-size:14px;margin-left:8px;font-weight:400}'
      + '.sec-desc{color:#667085;font-size:14px;margin:6px 0 18px 17px}'
      + 'article{border-top:1px solid #eef1f4;padding:20px 0 6px}'
      + 'article:first-of-type{border-top:none}'
      + 'article h3{margin:0 0 4px;font-size:18px;color:#101828}'
      + '.date{color:#667085;font-size:14px;margin-bottom:10px}'
      + 'dl{display:grid;grid-template-columns:110px 1fr;gap:6px 14px;margin:10px 0}'
      + 'dt{color:#667085;font-size:14px}'
      + 'dd{margin:0;font-size:15px;white-space:pre-wrap;word-break:break-word}'
      + '.body{background:#f9fafb;border-left:3px solid #d0d5dd;padding:12px 14px;border-radius:6px;margin:12px 0;white-space:pre-wrap;word-break:break-word;font-size:15px}'
      + '.imgs{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}'
      + '.imgs img{width:190px;height:140px;object-fit:cover;border-radius:8px;border:1px solid #e4e7ec;cursor:zoom-in;background:#f2f4f7}'
      + '.imgs img.big{position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(16,24,40,.92);z-index:99;cursor:zoom-out;border:none;border-radius:0}'
      + '.files{margin-top:10px;font-size:14px;color:#475467}'
      + '.files span{display:inline-block;background:#f2f4f7;border-radius:6px;padding:3px 9px;margin:0 8px 6px 0}'
      + '.empty{color:#98a2b3;font-size:15px;padding:10px 0 16px}'
      + '.kpis{display:flex;flex-wrap:wrap;gap:12px;margin:16px 0 4px}'
      + '.kpi{flex:1 1 150px;max-width:280px;background:#f0f6ff;border:1px solid #d1e3ff;border-radius:10px;padding:14px 16px}'
      + '.kpi b{display:block;font-size:26px;color:#175cd3;line-height:1.25;font-variant-numeric:tabular-nums}'
      + '.kpi span{color:#475467;font-size:13px}'
      + '.charts{display:flex;flex-wrap:wrap;gap:26px;margin-top:24px}'
      + '.chart{flex:1 1 320px;min-width:270px}'
      + '.chart h3{font-size:15px;color:#344054;margin:0 0 12px;font-weight:600}'
      + '.br{display:flex;align-items:center;gap:10px;margin-bottom:9px;font-size:14px}'
      + '.bl{width:66px;color:#475467;text-align:right;flex:none}'
      + '.bt{flex:1;height:14px;background:#eef2f6;border-radius:7px;overflow:hidden}'
      + '.bt i{display:block;height:100%;background:linear-gradient(90deg,#53b1fd,#1570ef);border-radius:7px}'
      + '.bv{width:104px;color:#667085;font-size:13px;flex:none;font-variant-numeric:tabular-nums}'
      + '.dash-note{color:#667085;font-size:14px;margin-top:18px;padding-top:14px;border-top:1px dashed #e4e7ec}'
      + '.cover-note{color:#667085;font-size:13.5px;margin-top:14px;padding-top:12px;border-top:1px dashed #e4e7ec}'
      + '.chart.wide{flex:1 1 100%}'
      + '.kpi i{display:block;font-style:normal;color:#98a2b3;font-size:12px;margin-top:3px}'
      + '.plist{margin-top:18px}'
      + '.prow{border-left:3px solid #d1e3ff;background:#f8fafc;border-radius:8px;padding:10px 14px;margin-bottom:10px}'
      + '.prow b{font-size:16px;color:#101828}'
      + '.prow .pn{margin-left:10px;color:#175cd3;font-size:13px;background:#e8f2ff;border-radius:999px;padding:2px 9px}'
      + '.prow .pt{margin-top:5px;color:#667085;font-size:13.5px;line-height:1.65}'
      + '.tlist{margin:16px 0 0;padding-left:22px}'
      + '.tlist li{display:flex;gap:12px;align-items:flex-start;margin-bottom:11px;font-size:15px;color:#101828}'
      + '.tlist .th{width:104px;height:68px;object-fit:cover;border-radius:8px;border:1px solid #e4e7ec;flex:none;cursor:zoom-in;background:#f2f4f7}'
      + '.tlist .th.big{position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(16,24,40,.92);z-index:99;cursor:zoom-out;border:none;border-radius:0}'
      + '.tlist .tx{flex:1;min-width:0}'
      + '.tlist .t{display:inline;line-height:1.55}'
      + '.tlist em{display:inline-block;color:#98a2b3;font-size:13px;font-style:normal;margin-left:10px}'
      + '.tlist .rn{display:inline-block;margin-left:10px;background:#e8f2ff;color:#175cd3;border-radius:999px;padding:1px 9px;font-size:13px;font-weight:600}'
      + '.covers{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-top:18px}'
      + '.cov{margin:0}'
      + '.cov img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:9px;border:1px solid #e4e7ec;cursor:zoom-in;background:#f2f4f7;display:block}'
      + '.cov img.big{position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(16,24,40,.92);z-index:99;cursor:zoom-out;border:none;border-radius:0}'
      + '.cov figcaption{margin-top:6px;font-size:14px;color:#344054;font-weight:600;line-height:1.5}'
      + '.cov figcaption em{display:block;font-style:normal;font-weight:400;color:#98a2b3;font-size:12.5px;margin-top:1px}'
      + '.more{margin-top:18px;border:1px solid #d1e3ff;background:#f0f6ff;color:#175cd3;font-size:14px;border-radius:999px;padding:8px 18px;cursor:pointer}'
      + '.more:hover{background:#e3efff}'
      + '.det{margin-top:16px;border-top:1px dashed #e4e7ec;padding-top:6px}'
      + '.lf-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:20px;margin-top:16px}'
      + '.lf-cal{display:flex;flex-direction:column;gap:16px}'
      + '.lf-month h4{margin:0 0 8px;font-size:14px;color:#344054}'
      + '.lf-wk{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:5px}'
      + '.lf-wk span{text-align:center;font-size:12px;color:#98a2b3}'
      + '.lf-days{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}'
      + '.lf-day{aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:8px;border:1px solid #eef1f4;font-size:13px;color:#98a2b3;gap:2px}'
      + '.lf-day.off{border:none;background:transparent}'
      + '.lf-day.has{background:#f0f6ff;border-color:#d1e3ff;color:#175cd3;cursor:pointer;font-weight:600}'
      + '.lf-day.has i{font-style:normal;font-size:10px;color:#175cd3;background:#e3efff;border-radius:999px;padding:0 6px;line-height:1.4}'
      + '.lf-day.sel{background:#175cd3;border-color:#175cd3;color:#fff}'
      + '.lf-day.sel i{background:rgba(255,255,255,.25);color:#fff}'
      + '.lf-side{display:flex;flex-direction:column;gap:18px}'
      + '.lf-detail{margin-top:18px;border-top:1px dashed #e4e7ec;padding-top:14px}'
      + '.det[hidden]{display:none}'
      + 'footer{text-align:center;color:#98a2b3;font-size:13px;padding:10px 0}'
      + '.bar{position:fixed;right:22px;bottom:22px;z-index:98}'
      + '.bar button{border:none;border-radius:999px;background:#175cd3;color:#fff;font-size:15px;padding:12px 22px;box-shadow:0 6px 16px rgba(23,92,211,.35);cursor:pointer}'
      + '@media print{.more{display:none!important}.cov img{width:150px;height:112px}.tlist .th{width:150px;height:100px}}'
      + '@media print{body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.wrap{max-width:none;padding:0}.cover,.toc,section{box-shadow:none;border:none;border-radius:0;padding:0;margin:0 0 18px}.toc,.bar{display:none}section{page-break-before:auto}article{page-break-inside:avoid}section>h2{page-break-after:avoid}.imgs img{width:150px;height:110px}#m-dash{page-break-inside:avoid}}'
      + '@media (max-width:640px){.wrap{padding:16px 12px 60px}.cover,section{padding:18px 16px}dl{grid-template-columns:88px 1fr}}';
  }

  // 统一取一条记录的附件引用（内置模块用 it.files，自定义板块用 data.__imgs/__docs/__sheets）
  function rptAttachList(it) {
    const out = [], seen = {};
    [(it.files || [])].forEach(function (arr) {
      arr.forEach(function (f) {
        const id = (f && typeof f === 'object') ? f.id : f;
        if (id && !seen[id]) { seen[id] = 1; out.push(f); }
      });
    });
    const d = it.data || {};
    ['__imgs', '__docs', '__sheets'].forEach(function (sec) {
      (d[sec] || []).forEach(function (f) {
        const id = (f && typeof f === 'object') ? f.id : f;
        if (id && !seen[id]) { seen[id] = 1; out.push(f); }
      });
    });
    return out;
  }

  function rptModTitle(mod, d) {
    const fs = (mod && mod.fields) || [];
    const topic = fs.filter(function (f) { return f.id === 'f_topic' || f.label === '主题'; })[0];
    if (topic && d[topic.id]) return String(d[topic.id]);
    for (let i = 0; i < fs.length; i++) {
      const v = d[fs[i].id];
      if (v && typeof v === 'string') return v.slice(0, 60);
    }
    return '未命名记录';
  }

  // 自定义板块的日期：第一个日期/日期区间字段
  function rptModDate(mod, d) {
    const fs = (mod && mod.fields) || [];
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (f.type === 'date' && d[f.id]) return String(d[f.id]);
      if (f.type === 'daterange' && d[f.id]) {
        const e = d[f.id + '_end'];
        return String(d[f.id]) + (e ? ' 至 ' + e : '');
      }
    }
    return '';
  }

  // 按板块名/类型决定汇报里的呈现方式
  function rptKind(sec) {
    const L = String(sec.label || '');
    const s = sec.store || '';
    if (s === 'laifang' || /来访辅导|来访咨询|学生个案|个案辅导|心理咨询/.test(L)) return 'laifang';
    if (s === 'waichu' || /学习|外出|培训|进修|参访|研修/.test(L)) return 'place';
    if (s === 'pinxuan' || /品宣|宣传|推文|公众号|新媒体/.test(L)) return 'pinxuan';
    if (s === 'mingdan' || /名单|名册|成员/.test(L)) return 'roster';
    if (/学生会|学生干部|班团干部/.test(L)) return 'roster';
    if (s === 'huodong' || /团员|团日|团课|入团|团建/.test(L)) return 'titles';
    if (s === 'xinli' || s === 'zhuanjie' || /文件|档案|资料|转接/.test(L)) return 'files';
    return 'cards';
  }

  function rptKpi(num, label, note) {
    return '<div class="kpi"><b>' + num + '</b><span>' + rptEsc(label) + '</span>'
      + (note ? '<i>' + rptEsc(note) + '</i>' : '') + '</div>';
  }

  function rptSecHead(sec, n, desc) {
    return '<h2>' + rptEsc(sec.label) + '<span class="cnt">' + n + ' 条</span></h2>'
      + (desc ? '<div class="sec-desc">' + desc + '</div>' : '');
  }

  function rptMoreBtn(n) {
    return '<button class="more" type="button" data-n="' + n + '">查看详情（' + n + ' 条）</button>';
  }

  // 名单人数：读 Excel 里「姓名」列，按姓名（有班级列时按姓名+班级）去重计数
  async function rptSheetInfo(rec) {
    if (!window.XLSX || !rec || !rec.blob) return null;
    const nm = String(rec.name || '');
    const ty = String(rec.blob.type || '');
    if (!/sheet|excel|csv|xls/i.test(ty + ' ' + nm)) return null;
    const cell = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ''); };
    const countRow = function (r) { return (r || []).filter(function (c) { return cell(c) !== ''; }).length; };
    try {
      const buf = await rec.blob.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: 'array' });
      let fallback = null;
      for (let si = 0; si < wb.SheetNames.length; si++) {
        const ws = wb.Sheets[wb.SheetNames[si]];
        if (!ws) continue;
        let rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, blankrows: false, defval: '' });
        rows = rows.filter(function (r) { return countRow(r) > 0; });
        if (!rows.length) continue;

        // 在前 8 行里找含「姓名」的表头
        let head = -1, nameCol = -1, clsCol = -1;
        for (let i = 0; i < Math.min(rows.length, 8) && head < 0; i++) {
          const r = rows[i] || [];
          for (let j = 0; j < r.length; j++) {
            if (/姓名|名字/.test(cell(r[j]))) { head = i; nameCol = j; break; }
          }
        }
        if (head >= 0) {
          const hr = rows[head] || [];
          for (let j = 0; j < hr.length; j++) {
            if (/班级|班别|所在班|年级/.test(cell(hr[j]))) { clsCol = j; break; }
          }
          const seen = {};
          let raw = 0;
          for (let i = head + 1; i < rows.length; i++) {
            const r = rows[i] || [];
            const nv = cell(r[nameCol]);
            if (!nv) continue;
            if (/^(姓名|名字)$/.test(nv)) continue;
            raw++;
            const cv = clsCol >= 0 ? cell(r[clsCol]) : '';
            seen[nv + '|' + cv] = 1;
          }
          return { n: Object.keys(seen).length, raw: raw, mode: '姓名列', sheet: wb.SheetNames[si] };
        }

        // 没有「姓名」表头：退回按数据行数（去掉大标题行与表头行）
        const r2 = rows.slice();
        if (countRow(r2[0]) <= 1) r2.shift();
        if (r2.length && /姓名|序号|学号|班级|性别|职务|部门|备注|编号/.test(r2[0].map(cell).join(' '))) r2.shift();
        if (!fallback || r2.length > fallback.n) fallback = { n: r2.length, raw: r2.length, mode: '行数', sheet: wb.SheetNames[si] };
      }
      return fallback;
    } catch (e) { return null; }
  }

  // 一条记录的详情（字段表 + 正文 + 图片）
  async function rptDetail(it, sec, fileMap, withImages) {
    const d = it.data || {};
    const isMod = !!sec.mod;
    const title = isMod ? rptModTitle(sec.mod, d) : rptTitle(it);
    const dstr = isMod ? rptModDate(sec.mod, d) : rptDateFull(it);
    let h = '<article><h3>' + rptEsc(title) + '</h3>';
    if (dstr) h += '<div class="date">' + rptEsc(dstr) + '</div>';

    let dts = '';
    if (isMod) {
      (sec.mod.fields || []).forEach(function (f) {
        if (f.id === 'f_topic' || f.label === '主题') return;
        if (f.type === 'date' || f.type === 'daterange') return;
        if (f.type === 'longtext') return;
        const v = fmtVal(f, d);
        if (!v) return;
        dts += '<dt>' + rptEsc(f.label || f.id) + '</dt><dd>' + rptEsc(v) + '</dd>';
      });
    } else {
      for (const k in d) {
        if (RPT_TITLE_KEYS.indexOf(k) >= 0) continue;
        if (RPT_BODY_KEYS.indexOf(k) >= 0) continue;
        if (RPT_DATE_KEYS.indexOf(k) >= 0) continue;
        if (k.indexOf('__') === 0) continue;
        const v = d[k];
        if (v === '' || v == null) continue;
        dts += '<dt>' + rptEsc(RPT_LABEL[k] || k) + '</dt><dd>' + rptEsc(v) + '</dd>';
      }
    }
    if (dts) h += '<dl>' + dts + '</dl>';

    if (!isMod) {
      for (let bi = 0; bi < RPT_BODY_KEYS.length; bi++) {
        const bk = RPT_BODY_KEYS[bi];
        if (d[bk]) h += '<div class="body">' + rptEsc(d[bk]) + '</div>';
      }
    } else {
      (sec.mod.fields || []).forEach(function (f) {
        if (f.type !== 'longtext') return;
        if (d[f.id]) h += '<div class="body">' + rptEsc(d[f.id]) + '</div>';
      });
    }

    const fs = rptAttachList(it);
    if (fs.length) {
      let imgs = '', others = '', nImg = 0;
      for (let fi = 0; fi < fs.length; fi++) {
        const ref = fs[fi];
        const rid = (ref && typeof ref === 'object') ? ref.id : ref;
        const rec = fileMap[rid];
        if (!rec || !rec.blob) continue;
        const nm = rec.name || (ref && ref.name) || ('附件' + (fi + 1));
        if (withImages && /^image\//i.test(rec.blob.type || '') && nImg < 4) {
          const url = await rptImage(rec.blob, 1400, 0.72);
          if (url) { imgs += '<img src="' + url + '" alt="' + rptEsc(nm) + '" onclick="this.classList.toggle(\'big\')">'; nImg++; continue; }
        }
        others += '<span>' + rptEsc(nm) + '（' + rptHumanSize(rec.blob.size) + '）</span>';
      }
      if (imgs) h += '<div class="imgs">' + imgs + '</div>';
      if (others) h += '<div class="files">附件：' + others + '</div>';
    }
    h += '</article>';
    return h;
  }

  async function rptDetailsHtml(arr, sec, fileMap, withImages) {
    let h = '';
    for (let i = 0; i < arr.length; i++) {
      h += await rptDetail(arr[i], sec, fileMap, withImages);
      if (i % 4 === 3) await new Promise(function (r) { setTimeout(r, 0); });
    }
    return h;
  }

  // 封面图墙：每条记录取第一张图
  async function rptCovers(arr, sec, fileMap, withImages, limit) {
    if (!withImages) return '';
    const max = limit || 12;
    let cells = '';
    let n = 0;
    for (let i = 0; i < arr.length && n < max; i++) {
      const it = arr[i];
      const d = it.data || {};
      const refs = rptAttachList(it);
      let url = '';
      for (let j = 0; j < refs.length; j++) {
        const rid = (refs[j] && typeof refs[j] === 'object') ? refs[j].id : refs[j];
        const rec = fileMap[rid];
        if (rec && rec.blob && /^image\//i.test(rec.blob.type || '')) {
          url = await rptImage(rec.blob, 900, 0.7);
          break;
        }
      }
      const title = sec.mod ? rptModTitle(sec.mod, d) : rptTitle(it);
      const date = sec.mod ? rptModDate(sec.mod, d) : (rptDate(it) || '');
      if (!url) continue;
      n++;
      cells += '<figure class="cov"><img src="' + url + '" alt="' + rptEsc(title) + '" onclick="this.classList.toggle(\'big\')">'
        + '<figcaption>' + rptEsc(title) + (date ? '<em>' + rptEsc(String(date).slice(0, 10)) + '</em>' : '') + '</figcaption></figure>';
    }
    if (!cells) return '';
    return '<div class="covers">' + cells + '</div>';
  }

  // 每条记录的首张图（缩略图用）
  async function rptThumbs(arr, fileMap, withImages) {
    const map = {};
    if (!withImages) return map;
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      const refs = rptAttachList(it);
      for (let j = 0; j < refs.length; j++) {
        const rid = (refs[j] && typeof refs[j] === 'object') ? refs[j].id : refs[j];
        const rec = fileMap[rid];
        if (rec && rec.blob && /^image\//i.test(rec.blob.type || '')) {
          const u = await rptImage(rec.blob, 640, 0.7);
          if (u) map[it.id] = u;
          break;
        }
      }
      if (i % 4 === 3) await new Promise(function (r) { setTimeout(r, 0); });
    }
    return map;
  }

  // 标题清单（可带缩略图与人数徽章）
  function rptTitleList(arr, sec, limit, thumbs, rosterMap) {
    const max = limit || 40;
    const th = thumbs || {};
    const rm = rosterMap || {};
    let h = '<ol class="tlist">';
    for (let i = 0; i < arr.length && i < max; i++) {
      const it = arr[i];
      const t = sec.mod ? rptModTitle(sec.mod, it.data || {}) : rptTitle(it);
      let dstr = sec.mod ? rptModDate(sec.mod, it.data || {}) : (rptDate(it) || '');
      dstr = dstr && String(dstr) >= '2000' ? String(dstr).slice(0, 10) : '';
      const img = th[it.id];
      h += '<li>' + (img ? '<img class="th" src="' + img + '" alt="' + rptEsc(t) + '" onclick="this.classList.toggle(\'big\')">' : '')
        + '<div class="tx"><span class="t">' + rptEsc(t) + '</span>'
        + (rm[it.id] != null ? '<b class="rn">' + rm[it.id] + ' 人</b>' : '')
        + (dstr ? '<em>' + dstr + '</em>' : '') + '</div></li>';
    }
    h += '</ol>';
    if (arr.length > max) h += '<div class="empty">另有 ' + (arr.length - max) + ' 条未列出，展开详情可看全部。</div>';
    return h;
  }

  async function buildReport(opts) {
    const from = opts && opts.from ? opts.from : '';
    const to = opts && opts.to ? opts.to : '';
    const withImages = !(opts && opts.noImages);
    const wantPrint = !!(opts && opts.print);

    const st = await Promise.all([idbAll('items'), idbAll('files'), idbAll('calendar')]);
    const items = st[0] || [], files = st[1] || [], days = st[2] || [];
    const fileMap = {};
    files.forEach(function (f) { fileMap[f.id] = f; });

    const modsAll = loadMods();
    function isoDate(v) {
      const t = String(v == null ? '' : v).trim();
      return /^\d{4}-\d{1,2}-\d{1,2}/.test(t) ? t.slice(0, 10) : '';
    }
    function itemDate(it) {
      const sk = it.store || '';
      if (sk.indexOf('gmmod_') === 0) {
        const m = modsAll[sk.slice(6)];
        if (m) {
          const dm = isoDate(rptModDate(m, it.data || {}));
          if (dm) return dm;
        }
      } else {
        // rptDate 会退回创建时间，1970 这类异常时间视为无日期
        const d = isoDate(rptDate(it));
        if (d && d >= '2000-01-01') return d;
        return '';
      }
      if (it.createdAt && it.createdAt > 946684800000) {
        const t = new Date(it.createdAt);
        return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
      }
      return '';
    }

    const groups = {};
    items.forEach(function (it) {
      const d = itemDate(it);
      if (from && d && d < from) return;
      if (to && d && d > to) return;
      const key = it.store || 'other';
      (groups[key] = groups[key] || []).push(it);
    });
    Object.keys(groups).forEach(function (k) {
      groups[k].sort(function (a, b) {
        const da = itemDate(a), db2 = itemDate(b);
        if (da !== db2) return db2 > da ? 1 : -1;
        return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0);
      });
    });

    // 板块清单：内置 + 自定义
    const secs = [];
    const MC = window.MODULE_CONFIGS || {};
    RPT_STORES.forEach(function (s) {
      if (!(groups[s[0]] || []).length) return;
      const cfg = MC[s[0]];
      const lbl = (cfg && cfg.title) ? String(cfg.title).replace(/记录$/, '') : s[1];
      secs.push({ store: s[0], label: lbl, mod: null });
    });
    Object.keys(modsAll).forEach(function (k) {
      const key = 'gmmod_' + k;
      if ((groups[key] || []).length) {
        secs.push({ store: key, label: (modsAll[k] && modsAll[k].label) || ('自定义板块 ' + k), mod: modsAll[k] });
      }
    });
    // 汇报顺序：个案来访 → 心理学习 → 品宣 → 团员活动 → 成员名单 → 学生会 → 其他
    const RPT_ORDER = { laifang: 1, waichu: 2, pinxuan: 3, huodong: 4, mingdan: 5, zhuanjie: 8, xinli: 9 };
    function secRank(sec) {
      if (RPT_ORDER[sec.store]) return RPT_ORDER[sec.store];
      if (/学生会|学生干部/.test(sec.label)) return 6;
      return 7;
    }
    secs.sort(function (a, b) { return secRank(a) - secRank(b); });

    // 全站名单索引：哪些记录带表格、表里有多少人（生成时算好）
    const rosterIndex = [];
    const storeKeys = Object.keys(groups);
    for (let ri = 0; ri < storeKeys.length; ri++) {
      const gk = storeKeys[ri];
      const gArr = groups[gk];
      for (let rj = 0; rj < gArr.length; rj++) {
        const it = gArr[rj];
        const refs = rptAttachList(it);
        for (let rk = 0; rk < refs.length; rk++) {
          const rid = (refs[rk] && typeof refs[rk] === 'object') ? refs[rk].id : refs[rk];
          const rec = fileMap[rid];
          if (!rec) continue;
          const info = await rptSheetInfo(rec);
          if (info) {
            const md = modsAll[(gk || '').replace(/^gmmod_/, '')];
            rosterIndex.push({
              store: gk, id: it.id,
              title: md ? rptModTitle(md, it.data || {}) : rptTitle(it),
              file: rec.name || '', n: info.n, raw: info.raw, mode: info.mode,
              d: itemDate(it), u: it.updatedAt || it.createdAt || 0
            });
            break;
          }
        }
      }
    }
    rosterIndex.sort(function (a, b) {
      if ((a.d || '') !== (b.d || '')) return (b.d || '') > (a.d || '') ? 1 : -1;
      return (b.u || 0) - (a.u || 0);
    });

    let totalRec = 0, totalImg = 0, totalFile = 0;
    const rangeList = [];
    Object.keys(groups).forEach(function (k) {
      totalRec += groups[k].length;
      groups[k].forEach(function (it) {
        totalImg += rptAttachList(it).length;
        const d = itemDate(it); if (d) rangeList.push(d);
      });
    });
    rangeList.sort();
    const rangeText = rangeList.length
      ? (rangeList[0] === rangeList[rangeList.length - 1] ? rangeList[0] : rangeList[0] + ' 至 ' + rangeList[rangeList.length - 1])
      : '暂无记录';

    let html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">'
      + '<meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>工作汇报 · ' + rptEsc(rangeText) + '</title>'
      + '<style>' + rptCss() + '</style></head><body><div class="wrap">';

    html += '<div class="cover"><h1>工作汇报</h1>'
      + '<div class="sub">' + rptEsc(rangeText) + '　·　导出时间 ' + rptEsc(fmtTime(Date.now())) + '</div>'
      + '<div class="stats">'
      + '<div class="stat"><b>' + totalRec + '</b><span>条工作记录</span></div>'
      + '<div class="stat"><b>' + secs.length + '</b><span>个工作板块</span></div>'
      + '<div class="stat"><b>' + totalImg + '</b><span>个附件</span></div>'
      + '<div class="stat"><b>' + (days.length || 0) + '</b><span>天日历事项</span></div>'
      + '</div>'
      + '<div class="cover-note">本页为汇总版：各板块只显示关键数据，点「查看详情」可展开原始记录；打印或存 PDF 时只输出汇总部分。</div>'
      + '</div>';

    if (secs.length) {
      html += '<div class="toc"><h2>目录</h2>';
      secs.forEach(function (s) {
        html += '<a href="#m-' + s.store + '">' + rptEsc(s.label) + '（' + (groups[s.store] || []).length + '）</a>';
      });
      html += '</div>';
    }

    for (let si = 0; si < secs.length; si++) {
      const sec = secs[si];
      const arr = groups[sec.store] || [];
      const kind = rptKind(sec);
      html += '<section id="m-' + sec.store + '">';

      if (kind === 'laifang') {
        const people = {}, grade = {}, month = {}, prob = {};
        let chars = 0, visits = 0;
        const byDay = {};
        for (let i = 0; i < arr.length; i++) {
          const it = arr[i]; const d = it.data || {};
          const nm = String(d.name || '').trim();
          const cls = String(d.className || '').trim();
          if (nm) people[nm + '|' + cls] = 1;
          chars += String(d.record || d.content || '').replace(/\s/g, '').length;
          const c = parseInt(String(d.count || '').replace(/[^\d]/g, ''), 10);
          visits += (isFinite(c) && c > 0) ? c : 1;
          const m = cls.match(/(高[一二三]|初[一二三])/);
          const g = m ? m[1] : (cls ? '其他年级' : '未填班级');
          grade[g] = (grade[g] || 0) + 1;
          const mk = String(d.visitTime || d.date || itemDate(it) || '').slice(0, 7);
          if (/^\d{4}-\d{2}$/.test(mk)) month[mk] = (month[mk] || 0) + 1;
          const pb = String(d.problem || '').trim() || '未填写';
          prob[pb] = (prob[pb] || 0) + 1;
          const dk = isoDate(rptDate(it)) || itemDate(it);
          (byDay[dk] = byDay[dk] || []).push(it);
        }
        const peopleN = Object.keys(people).length;
        const gradePairs = RPT_GRADE_ORDER.filter(function (g) { return grade[g]; })
          .map(function (g) { return [g, grade[g]]; });
        Object.keys(grade).forEach(function (g) {
          if (RPT_GRADE_ORDER.indexOf(g) < 0) gradePairs.push([g, grade[g]]);
        });
        const probPairs = Object.keys(prob).map(function (k) { return [k, prob[k]]; })
          .sort(function (a, b) { return b[1] - a[1]; });
        let probTop = probPairs.slice(0, 6);
        const restP = probPairs.slice(6).reduce(function (x, p) { return x + p[1]; }, 0);
        if (restP) probTop = probTop.concat([['其他类型', restP]]);
        const monthPairs = Object.keys(month).sort().map(function (k) {
          return [parseInt(k.slice(5), 10) + ' 月', month[k]];
        });

        // 详情数据（供日历点击渲染）
        const lfData = {};
        for (const dk in byDay) {
          lfData[dk] = [];
          for (let j = 0; j < byDay[dk].length; j++) {
            const it = byDay[dk][j]; const d = it.data || {};
            const refs = rptAttachList(it);
            const imgs = [], files = [];
            for (let k = 0; k < refs.length; k++) {
              const rid = (refs[k] && typeof refs[k] === 'object') ? refs[k].id : refs[k];
              const rec = fileMap[rid];
              if (!rec || !rec.blob) continue;
              const nm = rec.name || (refs[k] && refs[k].name) || ('附件' + (k + 1));
              if (withImages && /^image\//i.test(rec.blob.type || '')) {
                const u = await rptImage(rec.blob, 1400, 0.72);
                if (u) { imgs.push(u); continue; }
              }
              files.push({ n: nm, s: rptHumanSize(rec.blob.size) });
            }
            lfData[dk].push({
              title: rptEsc(rptTitle(it)), date: rptEsc(rptDateFull(it)), cls: rptEsc(d.className || ''),
              problem: rptEsc(d.problem || ''), count: rptEsc(d.count || ''), body: rptEsc(d.record || ''),
              imgs: imgs, files: files.map(function (f) { return { n: rptEsc(f.n), s: f.s }; })
            });
          }
        }

        // 学期日历
        const yms = Array.from(new Set(Object.keys(byDay).map(function (k) { return k.slice(0, 7); }))).sort();
        let cal = '';
        yms.forEach(function (ym) {
          const parts = ym.split('-'); const y = +parts[0], M = +parts[1];
          const firstWd = new Date(y, M - 1, 1).getDay();
          const dim = new Date(y, M, 0).getDate();
          let cells = '';
          for (let w = 0; w < firstWd; w++) cells += '<div class="lf-day off"></div>';
          for (let dd = 1; dd <= dim; dd++) {
            const k = y + '-' + parts[1] + '-' + String(dd).padStart(2, '0');
            const n = (byDay[k] || []).length;
            cells += n
              ? '<div class="lf-day has" data-date="' + k + '"><span>' + dd + '</span><i>' + n + '</i></div>'
              : '<div class="lf-day"><span>' + dd + '</span></div>';
          }
          cal += '<div class="lf-month"><h4>' + y + ' 年 ' + M + ' 月</h4>'
            + '<div class="lf-wk">' + ['日','一','二','三','四','五','六'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'
            + '<div class="lf-days">' + cells + '</div></div>';
        });

        html += rptSecHead(sec, arr.length, '点击日历中带圆点的日期，查看当天个案记录；人数按「姓名＋班级」去重，字数为正文去空格后的字符数。');
        html += '<div class="kpis">'
          + rptKpi(peopleN, '来访学生人数', '去重')
          + rptKpi(visits, '来访总人次', '')
          + rptKpi(rptNum(chars), '记录总字数', '不含空格')
          + rptKpi(arr.length, '辅导记录条数', '')
          + '</div>';
        html += '<div class="lf-grid"><div class="lf-cal">' + cal + '</div><div class="lf-side">'
          + '<div class="chart"><h3>年级分布</h3>' + rptBars(gradePairs, '人次', visits) + '</div>'
          + '<div class="chart"><h3>问题类型分布</h3>' + rptBars(probTop, '例', arr.length) + '</div>'
          + '<div class="chart"><h3>来访时间分布（按月）</h3>' + rptBars(monthPairs, '人次', visits) + '</div>'
          + '</div></div>';
        html += '<div class="lf-detail" id="lf-detail"><div class="empty">日历中带圆点的日期可点击，展开当天来访个案记录。</div></div>';
        let lfJson = JSON.stringify(lfData).replace(/</g, '\u003c');
        html += '<scr' + 'ipt type="application/json" id="lf-data">' + lfJson + '</scr' + 'ipt>';
      } else if (kind === 'place') {
        const byPlace = {};
        arr.forEach(function (it) {
          const d = it.data || {};
          const p = String(d.place || '').trim() || '未填写地点';
          (byPlace[p] = byPlace[p] || []).push({
            t: String(d.theme || rptTitle(it) || ''),
            d: String(d.date || itemDate(it) || '').slice(0, 10)
          });
        });
        let rows = '';
        Object.keys(byPlace).sort(function (a, b) { return byPlace[b].length - byPlace[a].length; })
          .forEach(function (p) {
            const list = byPlace[p];
            rows += '<div class="prow"><b>' + rptEsc(p) + '</b><span class="pn">' + list.length + ' 次</span>'
              + '<div class="pt">' + list.slice(0, 4).map(function (o) {
                return rptEsc(o.d + '　' + o.t);
              }).join('　·　') + (list.length > 4 ? '　…' : '') + '</div></div>';
          });
        html += rptSecHead(sec, arr.length, '按地点归并统计，同一地点多次参加的会合并显示。');
        html += '<div class="kpis">'
          + rptKpi(arr.length, '参加总次数', '')
          + rptKpi(Object.keys(byPlace).length, '去过的地点', '')
          + '</div>';
        html += '<div class="plist">' + rows + '</div>';
      } else if (kind === 'pinxuan') {
        html += rptSecHead(sec, arr.length, '标题汇总，按时间倒序，配图为对应推文/活动照片。');
        html += '<div class="kpis">' + rptKpi(arr.length, '品宣推文总篇数', '') + '</div>';
        html += rptTitleList(arr, sec, 40, await rptThumbs(arr, fileMap, withImages));
      } else if (kind === 'roster') {
        const own = rosterIndex.filter(function (x) { return x.store === sec.store; });
        const kw = String(sec.label || '').replace(/工作|名单|名册|成员|记录|管理|表格|表/g, '');
        let ext = null;
        if (!own.length) {
          if (kw) {
            ext = rosterIndex.filter(function (x) {
              return x.title.indexOf(kw) >= 0 || String(x.file).indexOf(kw) >= 0;
            })[0] || null;
          }
          if (!ext) ext = rosterIndex[0] || null;
        }
        const mainN = own.length ? own[0].n : (ext ? ext.n : null);
        html += rptSecHead(sec, arr.length, own.length
          ? '人数按最新一份名单表格的「姓名」列去重统计（同一姓名＋班级只计 1 人）。'
          : (ext ? '本板块没有名单表格，人数取自「' + rptEsc(ext.title) + '」的「姓名」列。' : '没有读到可统计的名单表格。'));
        html += '<div class="kpis">'
          + rptKpi(arr.length, sec.store === 'mingdan' ? '名单份数' : '记录条数', '')
          + (mainN != null
            ? rptKpi(mainN, '名单人数', own.length
                ? ('最新一份表格 · ' + (own[0].mode === '姓名列' ? '姓名列去重' : '按行数'))
                : ('来自 ' + rptEsc(ext ? ext.file : '')))
            : rptKpi('—', '名单人数', '未找到表格'))
          + '</div>';
        const th1 = await rptThumbs(arr, fileMap, withImages);
        const rm1 = {};
        own.forEach(function (x) { rm1[x.id] = x.n; });
        html += rptTitleList(arr, sec, 30, th1, rm1);
      } else if (kind === 'titles') {
        const kwT = String(sec.label || '').replace(/工作|活动|记录|管理/g, '');
        const ro = rosterIndex.filter(function (x) {
          return kwT && (x.title.indexOf(kwT) >= 0 || String(x.file).indexOf(kwT) >= 0);
        })[0] || rosterIndex.filter(function (x) { return x.store === sec.store; })[0] || null;
        html += rptSecHead(sec, arr.length, ro
          ? ('人数按「' + rptEsc(ro.title) + '」的姓名列去重统计。')
          : '列出每次活动的标题。');
        html += '<div class="kpis">'
          + rptKpi(arr.length, '活动次数', '')
          + (ro ? rptKpi(ro.n, '名单人数', '来自 ' + (ro.file || '')) : '')
          + '</div>';
        html += rptTitleList(arr, sec, 30, await rptThumbs(arr, fileMap, withImages));
      } else if (kind === 'files') {
        let att = 0;
        arr.forEach(function (it) { att += rptAttachList(it).length; });
        html += rptSecHead(sec, arr.length, '');
        html += '<div class="kpis">'
          + rptKpi(arr.length, '记录条数', '')
          + rptKpi(att, '附件个数', '')
          + '</div>';
        html += rptTitleList(arr, sec, 30);
      } else {
        const kwC = String(sec.label || '').replace(/工作|活动|记录|管理|课研|会议/g, '');
        const ro = (kwC && kwC.length >= 2) ? (rosterIndex.filter(function (x) {
          return x.title.indexOf(kwC) >= 0 || String(x.file).indexOf(kwC) >= 0;
        })[0] || null) : null;
        html += rptSecHead(sec, arr.length, '每次活动的标题与封面照片。');
        html += '<div class="kpis">'
          + rptKpi(arr.length, '记录次数', sec.mod ? '会议 / 活动' : '')
          + (ro ? rptKpi(ro.n, '名单人数', '来自 ' + ro.name) : '')
          + '</div>';
        html += rptTitleList(arr, sec, 30, await rptThumbs(arr, fileMap, withImages));
      }

      // 详情（默认收起，打印不输出）
      html += rptMoreBtn(arr.length);
      html += '<div class="det" hidden>' + await rptDetailsHtml(arr, sec, fileMap, withImages) + '</div>';
      html += '</section>';
    }

    if (!totalRec) {
      html += '<section><h2>暂无记录</h2><div class="empty">所选时间范围内没有工作记录。换个日期范围试试，或先在网页里录入内容。</div></section>';
    }

    html += '<footer>由「Lili 老师工作台」导出　·　共 ' + totalRec + ' 条记录、' + totalImg + ' 个附件　·　可离线打开</footer>'
      + '</div>';

    html += '<scr' + 'ipt>(function(){'
      + 'function lfArt(r){'
      + 'var h=\'<article><h3>\'+r.title+\'</h3>\';'
      + 'if(r.date)h+=\'<div class="date">\'+r.date+\'</div>\';'
      + 'var dl=\'\';'
      + 'if(r.cls)dl+=\'<dt>班级</dt><dd>\'+r.cls+\'</dd>\';'
      + 'if(r.problem)dl+=\'<dt>问题类型</dt><dd>\'+r.problem+\'</dd>\';'
      + 'if(r.count)dl+=\'<dt>次数</dt><dd>\'+r.count+\'</dd>\';'
      + 'if(dl)h+=\'<dl>\'+dl+\'</dl>\';'
      + 'if(r.body)h+=\'<div class="body">\'+r.body+\'</div>\';'
      + 'if(r.imgs&&r.imgs.length)h+=\'<div class="imgs">\'+r.imgs.map(function(u){return \'<img src="\'+u+\'">\';}).join(\'\')+\'</div>\';'
      + 'if(r.files&&r.files.length)h+=\'<div class="files">附件：\'+r.files.map(function(f){return \'<span>\'+f.n+\'（\'+f.s+\'）</span>\';}).join(\'\')+\'</div>\';'
      + 'h+=\'</article>\';return h;'
      + '}'
      + 'document.addEventListener(\'click\',function(e){'
      + 'var b=e.target.closest?e.target.closest(\'.more\'):null;'
      + 'if(b){var d=b.nextElementSibling;if(d){if(d.hasAttribute(\'hidden\')){d.removeAttribute(\'hidden\');b.textContent=\'收起详情\';}else{d.setAttribute(\'hidden\',\'\');b.textContent=\'查看详情（\'+b.getAttribute(\'data-n\')+\' 条）\';}}return;}'
      + 'var el=e.target.closest?e.target.closest(\'.lf-day.has\'):null;if(!el)return;'
      + 'document.querySelectorAll(\'.lf-day\').forEach(function(x){x.classList.remove(\'sel\')});'
      + 'el.classList.add(\'sel\');'
      + 'var lr=JSON.parse(document.getElementById(\'lf-data\').textContent)[el.dataset.date]||[];'
      + 'document.getElementById(\'lf-detail\').innerHTML=lr.map(lfArt).join(\'\')||\'<div class="empty">该天没有记录</div>\';'
      + '});'
      + (wantPrint ? 'window.addEventListener("load",function(){setTimeout(function(){window.print();},700)});' : '')
      + '})();</scr' + 'ipt>';

    if (!wantPrint) {
      html += '<div class="bar"><button onclick="window.print()">打印 / 存为 PDF</button></div>';
    }
    html += '</body></html>';
    return { html: html, count: totalRec, files: totalFile, range: rangeText };
  }

  function rptLoadH2C() {
    return new Promise(function (res, rej) {
      if (window.html2canvas) return res();
      const s = document.createElement('script');
      s.src = 'assets/vendor/html2canvas.min.js';
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error('图片组件加载失败，请检查网络后重试')); };
      document.head.appendChild(s);
    });
  }

  async function rptToImage(html, log) {
    await rptLoadH2C();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const styleEl = doc.querySelector('style');
    const stage = document.createElement('div');
    stage.style.cssText = 'position:fixed;left:-12000px;top:0;width:900px;background:#f4f6f8;z-index:-1';
    if (styleEl) {
      const s2 = document.createElement('style');
      s2.textContent = styleEl.textContent;
      stage.appendChild(s2);
    }
    const inner = document.createElement('div');
    inner.innerHTML = doc.body.innerHTML;
    const dets = inner.querySelectorAll('.det');
    for (let i = 0; i < dets.length; i++) dets[i].parentNode.removeChild(dets[i]);
    const mores = inner.querySelectorAll('.more');
    for (let i = 0; i < mores.length; i++) mores[i].parentNode.removeChild(mores[i]);
    const bars = inner.querySelectorAll('.bar, script');
    for (let i = 0; i < bars.length; i++) bars[i].parentNode.removeChild(bars[i]);
    stage.appendChild(inner);
    document.body.appendChild(stage);

    try {
      log('正在渲染图片（内容多时需要十几秒）…');
      await new Promise(function (r) { setTimeout(r, 300); });
      const h = stage.scrollHeight;
      if (h > 22000) throw new Error('内容太长（约 ' + Math.round(h / 100) / 10 + ' 屏），图片会失真。建议改用 PDF，或勾选「不含图片」后再导出图片');
      const canvas = await window.html2canvas(stage, {
        scale: 1.5, backgroundColor: '#f4f6f8', logging: false, useCORS: true, windowWidth: 900
      });
      const blob = await new Promise(function (res) { canvas.toBlob(res, 'image/jpeg', 0.92); });
      if (!blob) throw new Error('图片生成失败');
      return blob;
    } finally {
      stage.remove();
    }
  }

  function openReportPanel() {
    const today = new Date();
    const pad = function (n) { return String(n).padStart(2, '0'); };
    const todayStr = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
    const body =
      '<div class="gm-bak-note">' +
        '生成一份<b>可离线打开</b>的工作汇报册：每个板块只显示关键数据，原始记录收在「查看详情」里。' +
      '</div>' +
      '<div class="form-row"><label>起始日期</label><input class="input" id="gm-rpt-from" type="date"></div>' +
      '<div class="form-row"><label>结束日期</label><input class="input" id="gm-rpt-to" type="date" value="' + todayStr + '"></div>' +
      '<div class="form-row full"><label style="display:flex;align-items:center;gap:8px;font-weight:400">' +
        '<input type="checkbox" id="gm-rpt-noimg" style="width:auto"> 不含图片（文件更小，只有文字）</label></div>' +
      '<div class="form-row full"><label>导出格式</label>' +
        '<div class="gm-fmt">' +
          '<label class="gm-fmt-i"><input type="radio" name="gm-rpt-fmt" value="html" checked><span><b>网页 HTML</b>可离线打开、详情可点开，推荐存档</span></label>' +
          '<label class="gm-fmt-i"><input type="radio" name="gm-rpt-fmt" value="pdf"><span><b>PDF</b>弹出打印窗口，选「另存为 PDF」，只输出汇总部分</span></label>' +
          '<label class="gm-fmt-i"><input type="radio" name="gm-rpt-fmt" value="jpg"><span><b>图片 JPG</b>一整张长图（只含汇总），适合发微信</span></label>' +
        '</div>' +
      '</div>' +
      '<div class="gm-bak-log" id="gm-rpt-log">日期留空表示全部；图片会压缩到适合投影的大小。</div>';
    openStackedModal({
      title: '📱 导出汇报版',
      body: body,
      footer: '<button class="btn" id="gm-rpt-cancel" type="button">取消</button>'
        + '<button class="btn btn-primary" id="gm-rpt-go" type="button">开始生成</button>',
      onMount: function (ctx) {
        const log = function (m) { const el = ctx.body.querySelector('#gm-rpt-log'); if (el) el.textContent = m || ''; };
        const btn = ctx.foot.querySelector('#gm-rpt-go');
        const cancel = ctx.foot.querySelector('#gm-rpt-cancel');
        cancel.addEventListener('click', ctx.close);
        btn.addEventListener('click', async function () {
          const from = (ctx.body.querySelector('#gm-rpt-from').value || '').trim();
          const to = (ctx.body.querySelector('#gm-rpt-to').value || '').trim();
          const noImages = ctx.body.querySelector('#gm-rpt-noimg').checked;
          const fmtEl = ctx.body.querySelector('input[name="gm-rpt-fmt"]:checked');
          const fmt = fmtEl ? fmtEl.value : 'html';
          btn.disabled = true; cancel.disabled = true;
          btn.textContent = '生成中…';
          log('正在整理记录…');
          try {
            const r = await buildReport({ from: from, to: to, noImages: noImages, print: fmt === 'pdf' });
            const base = '工作汇报_' + (from ? from + '_' : '') + (to || todayStr);
            if (fmt === 'pdf') {
              log('已打开打印窗口（' + r.count + ' 条记录）。在打印对话框里把「目标」选成「另存为 PDF」，再点保存。');
              const blob = new Blob([r.html], { type: 'text/html;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const w = window.open(url, '_blank');
              if (!w) throw new Error('浏览器拦住了新窗口，请允许本页弹出窗口后重试');
              setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
              UI.toast('已打开打印窗口，选「另存为 PDF」');
            } else if (fmt === 'jpg') {
              const blob = await rptToImage(r.html, log);
              saveBlob(blob, base + '.jpg');
              log('已生成：' + base + '.jpg（' + r.count + ' 条记录，' + rptHumanSize(blob.size) + '）');
              UI.toast('汇报长图已生成', 'success');
            } else {
              log('正在写入文件（' + r.count + ' 条记录，' + r.files + ' 个附件）…');
              saveBlob(new Blob([r.html], { type: 'text/html;charset=utf-8' }), base + '.html');
              log('已生成：' + base + '.html（' + r.count + ' 条记录，' + r.files + ' 个附件）');
              UI.toast('汇报版已生成，去「下载」文件夹拿', 'success');
            }
          } catch (e) {
            const m = (e && e.message) || String(e);
            log('生成失败：' + m);
            UI.toast('生成失败：' + m, 'error');
          } finally {
            btn.disabled = false; cancel.disabled = false;
            btn.textContent = '再次生成';
          }
        });
      }
    });
  }

  let tries = 0;
  function init() {
    const ready = window.DB && window.UI && window.Calendar && window.Auth && window.WaiChu && window.Pinxuan && window.APP;
    if (!ready) {
      if (++tries < 50) { setTimeout(init, 200); return; }
      console.warn('[GM+] 页面脚本加载异常，增强功能未启用');
      return;
    }
    applyPatches();
    // 若页面在补丁前已完成渲染（如已登录直接进入首页），补一次标注
    if (document.getElementById('cal-grid')) annotateCalendar();
    // 若登录页已在补丁前渲染，补挂"忘记密码"
    enhanceLoginScreen();
    // 菜单管理按钮（sidebar 静态存在，挂一次即可）
    injectNavManageBtn();
    hookAutoSync();
    initExtras();
    console.log('[GM+] Lili 老师工作台 · 功能增强版 已加载');
  }
  init();
})();
