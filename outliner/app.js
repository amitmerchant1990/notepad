(function () {
  const storageKey = 'notepad-outliner-v2';
  const oldKey = 'notepad-outliner-v1';
  const demoRows = [
    { text: 'Choose a place', level: 0, checked: false },
    { text: 'Compare travel times', level: 1, checked: false },
    { text: 'Check the weather', level: 1, checked: false },
    { text: 'Make a short list of things to do', level: 0, checked: false },
    { text: 'Book a place to stay', level: 1, checked: false },
    { text: 'Pack the essentials', level: 0, checked: false }
  ];
  const titleInput = document.getElementById('outlineTitle');
  const rowsElement = document.getElementById('outlineRows');
  const outlineList = document.getElementById('outlineList');
  let state = loadState();
  let activeId = state.activeId;
  let outline = getActive();
  let collapsed = new Set();
  let draggedIndex = null;

  function makeId() { return 'outline-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7); }
  function makeDemo() { return { id: makeId(), title: 'Plan a weekend trip', rows: JSON.parse(JSON.stringify(demoRows)) }; }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && Array.isArray(saved.outlines) && saved.outlines.length) return saved;
    } catch (_) { }
    try {
      const old = JSON.parse(localStorage.getItem(oldKey));
      if (old && Array.isArray(old.rows)) {
        const migrated = { id: makeId(), title: old.title || 'Plan a weekend trip', rows: old.rows };
        return { activeId: migrated.id, outlines: [migrated] };
      }
    } catch (_) { }
    const first = makeDemo();
    return { activeId: first.id, outlines: [first] };
  }
  function getActive() { return state.outlines.find(item => item.id === activeId) || state.outlines[0]; }
  function save() {
    outline.title = titleInput.value.trim() || 'Untitled outline';
    state.activeId = activeId;
    localStorage.setItem(storageKey, JSON.stringify(state));
    renderSidebar();
  }
  function hasChildren(index) { return outline.rows[index + 1] && outline.rows[index + 1].level > outline.rows[index].level; }
  function isHidden(index) {
    for (let n = index - 1; n >= 0; n -= 1) {
      if (outline.rows[n].level < outline.rows[index].level) {
        if (collapsed.has(n)) return true;
        index = n;
      }
    }
    return false;
  }
  function placeCaretAtEnd(element) {
    const range = document.createRange();
    const selection = window.getSelection();
    range.selectNodeContents(element);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  function renderSidebar() {
    outlineList.innerHTML = '';
    state.outlines.forEach(item => {
      const itemRow = document.createElement('div');
      itemRow.className = 'outline-list-item' + (item.id === activeId ? ' active' : '');
      const select = document.createElement('button');
      select.className = 'outline-list-select';
      select.type = 'button';
      select.textContent = item.title || 'Untitled outline';
      select.title = item.title || 'Untitled outline';
      select.addEventListener('click', () => selectOutline(item.id));
      itemRow.appendChild(select);
      const remove = document.createElement('button');
      remove.className = 'outline-delete';
      remove.type = 'button';
      remove.textContent = '×';
      remove.title = 'Delete outline';
      remove.setAttribute('aria-label', 'Delete ' + (item.title || 'untitled outline'));
      remove.addEventListener('click', event => { event.stopPropagation(); openDeleteConfirm(item); });
      itemRow.appendChild(remove);
      outlineList.appendChild(itemRow);
    });
  }
  function selectOutline(nextId) {
    if (nextId === activeId) return;
    activeId = nextId;
    outline = getActive();
    collapsed.clear();
    titleInput.value = outline.title;
    render();
    renderSidebar();
  }
  function subtreeEnd(index) {
    const level = outline.rows[index].level;
    let end = index + 1;
    while (end < outline.rows.length && outline.rows[end].level > level) end += 1;
    return end;
  }
  function render(focusIndex) {
    rowsElement.innerHTML = '';
    outline.rows.forEach((row, index) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'outline-row' + (isHidden(index) ? ' is-hidden' : '');
      wrapper.style.setProperty('--level', row.level);
      wrapper.draggable = true;
      wrapper.setAttribute('role', 'treeitem');
      wrapper.setAttribute('aria-level', row.level + 1);
      wrapper.addEventListener('dragstart', event => {
        draggedIndex = index;
        wrapper.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', String(index));
      });
      wrapper.addEventListener('dragend', () => {
        draggedIndex = null;
        wrapper.classList.remove('dragging');
        document.querySelectorAll('.drop-target').forEach(element => element.classList.remove('drop-target'));
      });
      wrapper.addEventListener('dragover', event => {
        if (draggedIndex === null || draggedIndex === index) return;
        event.preventDefault();
        wrapper.classList.add('drop-target');
      });
      wrapper.addEventListener('dragleave', () => wrapper.classList.remove('drop-target'));
      wrapper.addEventListener('drop', event => {
        event.preventDefault();
        wrapper.classList.remove('drop-target');
        moveDragged(index);
      });

      const indent = document.createElement('span');
      indent.className = 'row-indent';
      wrapper.appendChild(indent);
      const drag = document.createElement('button');
      drag.className = 'row-drag';
      drag.type = 'button';
      drag.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M14 18C14 18.5523 14.4477 19 15 19C15.5523 19 16 18.5523 16 18C16 17.4477 15.5523 17 15 17C14.4477 17 14 18Z"/><path d="M8 18C8 18.5523 8.44772 19 9 19C9.55228 19 10 18.5523 10 18C10 17.4477 9.55228 17 9 17C8.44772 17 8 17 8 18Z"/><path d="M14 12C14 12.5523 14.4477 13 15 13C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12Z"/><path d="M8 12C8 12.5523 8.44772 13 9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12Z"/><path d="M14 6C14 6.55228 14.4477 7 15 7C15.5523 7 16 6.55228 16 6C16 5.44772 15.5523 5 15 5C14.4477 5 14 5.44772 14 6Z"/><path d="M8 6C8 6.55228 8.44772 7 9 7C9.55228 7 10 6.55228 10 6C10 5.44772 9.55228 5 9 5C8.44772 5 8 5.44772 8 6Z"/></svg>';
      drag.title = 'Drag to reorder';
      drag.setAttribute('aria-label', 'Drag to reorder');
      wrapper.appendChild(drag);
      const toggle = document.createElement('button');
      toggle.className = 'row-toggle' + (hasChildren(index) ? '' : ' empty');
      toggle.type = 'button';
      toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
      if (collapsed.has(index)) toggle.querySelector('svg').classList.add('is-collapsed');
      toggle.setAttribute('aria-label', collapsed.has(index) ? 'Expand item' : 'Collapse item');
      toggle.addEventListener('click', () => { if (collapsed.has(index)) collapsed.delete(index); else collapsed.add(index); render(); });
      wrapper.appendChild(toggle);
      const check = document.createElement('input');
      check.className = 'row-check';
      check.type = 'checkbox';
      check.checked = Boolean(row.checked);
      check.setAttribute('aria-label', 'Complete item');
      check.addEventListener('change', () => { row.checked = check.checked; render(index); save(); });
      wrapper.appendChild(check);
      const text = document.createElement('div');
      text.className = 'row-text' + (row.checked ? ' completed' : '');
      text.contentEditable = 'true';
      text.spellcheck = true;
      text.textContent = row.text;
      text.dataset.index = index;
      text.addEventListener('input', () => { row.text = text.textContent; save(); });
      text.addEventListener('keydown', handleKeydown);
      text.addEventListener('blur', () => { row.text = text.textContent.trim(); save(); });
      wrapper.appendChild(text);
      const subitem = document.createElement('button');
      subitem.className = 'row-action';
      subitem.type = 'button';
      subitem.textContent = '+';
      subitem.title = 'Add subitem';
      subitem.setAttribute('aria-label', 'Add subitem');
      subitem.addEventListener('click', () => addSubitem(index));
      wrapper.appendChild(subitem);
      const remove = document.createElement('button');
      remove.className = 'row-action row-delete';
      remove.type = 'button';
      remove.textContent = '×';
      remove.title = 'Delete item';
      remove.setAttribute('aria-label', 'Delete item');
      remove.addEventListener('click', () => removeRow(index));
      wrapper.appendChild(remove);
      rowsElement.appendChild(wrapper);
    });
    if (typeof focusIndex === 'number') {
      const next = rowsElement.querySelector('[data-index="' + focusIndex + '"]');
      if (next) { next.focus(); placeCaretAtEnd(next); }
    }
  }
  function addSubitem(index) {
    const end = subtreeEnd(index);
    outline.rows.splice(end, 0, { text: '', level: outline.rows[index].level + 1, checked: false });
    render(end);
    save();
  }
  function moveDragged(targetIndex) {
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const source = draggedIndex;
    const sourceEnd = subtreeEnd(source);
    if (targetIndex >= source && targetIndex < sourceEnd) return;
    const moving = outline.rows.splice(source, sourceEnd - source);
    let target = targetIndex;
    if (source < target) target -= moving.length;
    const targetLevel = outline.rows[target].level;
    const sourceLevel = moving[0].level;
    moving.forEach((row, index) => { row.level = index === 0 ? targetLevel + 1 : row.level - sourceLevel + targetLevel + 1; });
    outline.rows.splice(target + 1, 0, ...moving);
    draggedIndex = null;
    render();
    save();
  }
  function handleKeydown(event) {
    const index = Number(event.currentTarget.dataset.index);
    if (event.key === 'Enter') {
      event.preventDefault();
      outline.rows.splice(index + 1, 0, { text: '', level: outline.rows[index].level, checked: false });
      render(index + 1); save();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (event.shiftKey) outline.rows[index].level = Math.max(0, outline.rows[index].level - 1);
      else if (index > 0) outline.rows[index].level = Math.min(outline.rows[index - 1].level + 1, outline.rows[index].level + 1);
      render(index); save();
    } else if (event.key === 'Backspace' && !event.currentTarget.textContent && outline.rows.length > 1) {
      event.preventDefault(); removeRow(index, index > 0 ? index - 1 : 0);
    }
  }
  function removeRow(index, focusIndex) {
    outline.rows.splice(index, subtreeEnd(index) - index);
    if (!outline.rows.length) outline.rows.push({ text: '', level: 0, checked: false });
    render(focusIndex); save();
  }
  document.getElementById('addItem').addEventListener('click', () => { outline.rows.push({ text: '', level: 0, checked: false }); render(outline.rows.length - 1); save(); });
  document.getElementById('newOutline').addEventListener('click', () => {
    const fresh = { id: makeId(), title: 'Untitled outline', rows: [{ text: '', level: 0, checked: false }] };
    state.outlines.push(fresh); activeId = fresh.id; outline = fresh; collapsed.clear(); titleInput.value = outline.title; render(0); save();
  });
  titleInput.addEventListener('input', save);
  document.getElementById('downloadImage').addEventListener('click', downloadImage);
  function escapeXml(value) { return String(value).replace(/[<>&'\"]/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '\"': '&quot;' }[char])); }
  function downloadImage() {
    const visibleRows = outline.rows.filter((row, index) => !isHidden(index) && row.text.trim());
    const width = 1600;
    const rowHeight = 72;
    const topSpace = 260;
    const bottomSpace = 120;
    const height = Math.max(520, topSpace + visibleRows.length * rowHeight + bottomSpace);
    const itemSvg = visibleRows.map((row, index) => {
      const y = topSpace + index * rowHeight;
      const x = 120 + row.level * 54;
      const guide = row.level > 0 ? `<path d="M ${x - 26} ${y - 48} V ${y - 12} H ${x - 10}" fill="none" stroke="#43566a" stroke-width="3" stroke-linecap="round"/>` : '';
      const color = row.checked ? '#788899' : '#f4f7fa';
      const decoration = row.checked ? ' text-decoration="line-through"' : '';
      return `${guide}<circle cx="${x}" cy="${y - 10}" r="11" fill="none" stroke="#65b9ff" stroke-width="4"/><text x="${x + 28}" y="${y}" fill="${color}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="30"${decoration}>${escapeXml(row.text)}</text>`;
    }).join('');
    const count = visibleRows.length;
    const completed = visibleRows.filter(row => row.checked).length;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" rx="28" fill="#111922"/><rect x="52" y="44" width="1496" height="${height - 88}" rx="22" fill="#182330" stroke="#2d4052" stroke-width="2"/><text x="100" y="105" fill="#65b9ff" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="22" font-weight="700" letter-spacing="2">OUTLINER</text><text x="100" y="170" fill="#f4f7fa" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="44" font-weight="700">${escapeXml(titleInput.value || 'Untitled outline')}</text><text x="${width - 100}" y="105" text-anchor="end" fill="#91a2b4" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="20">${completed} of ${count} complete</text><path d="M 100 200 H ${width - 100}" stroke="#304355" stroke-width="2"/>${itemSvg}<text x="${width - 100}" y="${height - 52}" text-anchor="end" fill="#718396" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="18">notepad.js.org</text></svg>`;
    const exportSvg = svg.replace(`y="${height - 52}"`, `y="${height - 18}"`).replace(`x="${width - 100}" y="${height - 18}"`, `x="${width - 52}" y="${height - 18}"`);
    const svgUrl = URL.createObjectURL(new Blob([exportSvg], { type: 'image/svg+xml' }));
    const image = new Image();
    image.onload = () => { const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; canvas.getContext('2d').drawImage(image, 0, 0); URL.revokeObjectURL(svgUrl); const link = document.createElement('a'); link.download = (titleInput.value.trim() || 'outliner').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png'; link.href = canvas.toDataURL('image/png'); link.click(); };
    image.src = svgUrl;
  }
  const aboutModal = document.getElementById('aboutModal');
  function closeAbout() { aboutModal.hidden = true; }
  document.getElementById('aboutButton').addEventListener('click', () => { aboutModal.hidden = false; document.getElementById('closeAbout').focus(); });
  document.getElementById('closeAbout').addEventListener('click', closeAbout);
  document.querySelectorAll('[data-close-about]').forEach(element => element.addEventListener('click', closeAbout));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !aboutModal.hidden) closeAbout(); });
  const deleteModal = document.getElementById('deleteModal');
  const deleteMessage = document.getElementById('deleteMessage');
  let pendingDeleteId = null;
  function openDeleteConfirm(item) {
    pendingDeleteId = item.id;
    deleteMessage.textContent = '“' + (item.title || 'Untitled outline') + '” will be permanently removed from this device.';
    deleteModal.hidden = false;
    document.getElementById('confirmDelete').focus();
  }
  function closeDelete() { pendingDeleteId = null; deleteModal.hidden = true; }
  function deletePendingOutline() {
    if (!pendingDeleteId) return;
    state.outlines = state.outlines.filter(item => item.id !== pendingDeleteId);
    if (!state.outlines.length) state.outlines.push({ id: makeId(), title: 'Untitled outline', rows: [{ text: '', level: 0, checked: false }] });
    if (!state.outlines.some(item => item.id === activeId)) activeId = state.outlines[0].id;
    outline = getActive();
    titleInput.value = outline.title;
    collapsed.clear();
    closeDelete();
    render();
    save();
  }
  document.getElementById('closeDelete').addEventListener('click', closeDelete);
  document.getElementById('cancelDelete').addEventListener('click', closeDelete);
  document.getElementById('confirmDelete').addEventListener('click', deletePendingOutline);
  document.querySelectorAll('[data-close-delete]').forEach(element => element.addEventListener('click', closeDelete));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !deleteModal.hidden) closeDelete(); });
  const toastLinks = [
    { text: 'If Notepad is part of your daily workflow, consider supporting it.', url: 'https://buymeacoffee.com/amitmerchant', active: true },
    { text: 'Notepad is free and ad-free. Click here to support its development.', url: 'https://buymeacoffee.com/amitmerchant', active: true },
  ];
  function showRandomToastLink() {
    const activeLinks = toastLinks.filter(link => link.active);
    const link = activeLinks[Math.floor(Math.random() * activeLinks.length)];
    if (!link) return;
    document.getElementById('toastText').textContent = link.text;
    document.getElementById('toastLink').href = link.url;
    document.getElementById('toastPopup').classList.add('show');
  }
  function closeToastPopup() {
    const toast = document.getElementById('toastPopup');
    toast.classList.add('hide');
    setTimeout(() => toast.classList.remove('show', 'hide'), 500);
  }
  document.getElementById('closeToastPopup').addEventListener('click', closeToastPopup);
  document.getElementById('toastLink').addEventListener('click', closeToastPopup);
  setTimeout(showRandomToastLink, 5000);
  titleInput.value = outline.title;
  render();
  renderSidebar();
})();
