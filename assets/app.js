// 姑苏面事 · 面之五章 —— 页面交互：四格拼图的读屏状态、红汤/白汤切换、到店信息弹窗
// （四格撑开的动画在 motion.js；这里只补 aria 状态，两者互不依赖）
(function () {
  // 1) 四格拼图：点、悬停、键盘聚焦到哪一格，哪一格就是「撑开」的那格
  var tiles = document.querySelectorAll('.tiles button');
  tiles.forEach(function (b) {
    ['click', 'mouseenter', 'focus'].forEach(function (ev) {
      b.addEventListener(ev, function () {
        tiles.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
  });

  // 2) 红汤 / 白汤切换：图片、图注、说明、大字提示一起换
  var soups = {
    red: {
      img: document.getElementById('soup-red'), cap: '红汤 · 色如琥珀',
      desc: '红汤是在白汤的底子上加酱汁或酱油，色如琥珀，多一层醇厚。配一块焖肉，是许多老吃客的心头好。',
      note: '红汤配焖肉，浓淡刚好。'
    },
    white: {
      img: document.getElementById('soup-white'), cap: '白汤 · 一清见底',
      desc: '白汤不用酱油压色，靠的是高汤与母卤慢慢吊出来的鲜。清，不等于淡；喝一口，嘴里是干净的鲜。',
      note: '白汤配枫镇大肉，是夏天的念想。'
    }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.soup-tab'));
  var soupDesc = document.getElementById('soup-desc');
  var soupNote = document.getElementById('soup-note');
  var soupCap = document.querySelector('#soup-cap span');
  var panel = document.getElementById('soup-panel');

  function setSoup(kind) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-soup') === kind;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    ['red', 'white'].forEach(function (k) {
      soups[k].img.classList.toggle('show', k === kind);
      soups[k].img.setAttribute('aria-hidden', k === kind ? 'false' : 'true');
    });
    soupDesc.textContent = soups[kind].desc;
    soupNote.textContent = soups[kind].note;
    soupCap.textContent = soups[kind].cap;
    panel.setAttribute('aria-labelledby', kind === 'red' ? 'tab-red' : 'tab-white');
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setSoup(t.getAttribute('data-soup')); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); setSoup(n.getAttribute('data-soup'));
    });
  });

  // 3) 到店信息弹窗：用原生 <dialog>，Esc 关闭由浏览器负责；点遮罩或关闭按钮也能关
  var modal = document.getElementById('visit-modal');
  function openModal() { if (modal && modal.showModal) { modal.showModal(); } else if (modal) { modal.setAttribute('open', ''); } }
  function closeModal() { if (modal && modal.close) { modal.close(); } else if (modal) { modal.removeAttribute('open'); } }
  document.querySelectorAll('[data-open-modal]').forEach(function (b) { b.addEventListener('click', openModal); });
  document.querySelectorAll('[data-close-modal]').forEach(function (b) { b.addEventListener('click', closeModal); });
  if (modal) { modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); }); }
})();
