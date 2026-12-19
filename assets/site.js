// Nina's Map. Everything on the site works without this file; it only adds
// the state picker, the filter on the help page, the search on the Nations page,
// hiding events and asks whose date has passed, the print button, and My saved list (kept only in this
// browser's own storage). Nothing is sent anywhere.
(function () {
  'use strict';

  // State picker
  var pick = document.querySelector('select[data-go]');
  if (pick) pick.addEventListener('change', function () { if (pick.value) window.location.href = pick.value; });

  // Help page: show only listings with certain "who can use it" labels
  var filter = document.querySelector('select[data-access-filter]');
  if (filter) {
    var count = document.getElementById('filter-count');
    var apply = function () {
      var wanted = filter.value ? filter.value.split(' ') : null;
      var shown = 0;
      document.querySelectorAll('section.need').forEach(function (section) {
        var visible = 0;
        section.querySelectorAll('.card').forEach(function (card) {
          var ok = !wanted || wanted.indexOf(card.getAttribute('data-access')) !== -1;
          card.hidden = !ok;
          if (ok) visible++;
        });
        section.hidden = visible === 0;
        var also = section.querySelector('.also');
        if (also) also.hidden = !!wanted;
        shown += visible;
      });
      if (count) count.textContent = wanted ? shown + ' listings shown' : '';
    };
    filter.addEventListener('change', apply);
  }

  // Nations page: search by name, town or state
  var search = document.querySelector('input[data-nation-search]');
  if (search) {
    var qCount = document.getElementById('q-count');
    var sections = Array.prototype.slice.call(document.querySelectorAll('section.st'));
    var run = function () {
      var words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      sections.forEach(function (section) {
        var visible = 0;
        section.querySelectorAll('li').forEach(function (li) {
          var key = li.getAttribute('data-k') || '';
          var ok = words.every(function (w) { return key.indexOf(w) !== -1; });
          li.hidden = !ok;
          if (ok) visible++;
        });
        section.hidden = visible === 0;
        shown += visible;
      });
      if (qCount) qCount.textContent = words.length ? (shown === 0 ? 'No match. Try part of the name, or the town.' : shown + ' found') : '';
    };
    search.addEventListener('input', run);
    if (search.value) run();
  }
  // Community pages: events and asks carry a last date; hide them once it has passed.
  var d = new Date();
  var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  document.querySelectorAll('[data-expiring]').forEach(function (list) {
    var left = 0;
    Array.prototype.forEach.call(list.children, function (item) {
      var until = item.getAttribute('data-until');
      if (until && until < today) item.hidden = true; else left++;
    });
    if (!left) {
      list.hidden = true;
      var none = list.parentNode.querySelector('[data-none]');
      if (none) none.hidden = false;
    }
  });

  // Print button on the free page offer
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () { window.print(); });
  });
})();

// Travis's field comments (assets/field-comments.js): an on/off switch and notes on the pages that have them.
// It stores nothing, reads nothing and sends nothing; on pages with no comments it does nothing.
(function () {
  var me = document.currentScript;
  if (!me || !me.src) return;
  var fc = document.createElement('script');
  fc.defer = true;
  fc.src = new URL('field-comments.js', me.src).href;
  document.head.appendChild(fc);
})();

// My saved list (saved.html): the places tapped Save on in the map (assets/finder.js), read from this browser's own
// storage. Share sends the list through the phone's share sheet or copies it; Print uses the browser's print.
(function () {
  'use strict';
  var box = document.querySelector('[data-saved]');
  if (!box) return;
  var KEY = 'ninasmap-saved';
  var ol = box.querySelector('[data-saved-list]'), empty = box.querySelector('[data-saved-empty]'), tools = box.querySelector('[data-saved-tools]');
  var live = document.createElement('p');
  live.className = 'sr';
  live.setAttribute('role', 'status');
  box.appendChild(live);
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 50); }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(l) { try { localStorage.setItem(KEY, JSON.stringify(l)); return true; } catch (e) { return false; } }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safe(u) { return /^(https?:|tel:)/.test(u || '') ? u : ''; }
  function draw() {
    var list = read();
    empty.hidden = list.length > 0;
    tools.hidden = list.length === 0;
    ol.innerHTML = list.map(function (x, i) {
      var nm = '<span class="sr"> ' + esc(x.name) + '</span>', b = '';
      if (safe(x.tel)) b += '<a class="btn sm call" href="' + esc(x.tel) + '">Call' + nm + '</a>';
      if (safe(x.dir)) b += '<a class="btn sm line" href="' + esc(x.dir) + '" rel="noopener">Directions' + nm + '</a>';
      if (safe(x.url)) b += '<a class="btn sm line" href="' + esc(x.url) + '" rel="noopener">Website' + nm + '</a>';
      if (safe(x.page)) b += '<a class="btn sm line" href="' + esc(x.page) + '">More' + nm + '</a>';
      b += '<button type="button" class="btn sm line" data-remove="' + i + '">Remove' + nm + '</button>';
      return '<li><h2>' + esc(x.name) + '</h2><p class="sub">' + esc(x.kind) + (x.sub ? ' · ' + esc(x.sub) : '') + '</p>' +
        (x.phone ? '<p class="phone">Phone: ' + esc(x.phone) + '</p>' : '') +
        (safe(x.url) ? '<p class="web print-only">' + esc(x.url) + '</p>' : '') +
        (x.town ? '<p class="sub">Shown at the town center on the map; check the address before you go.</p>' : '') +
        '<p class="acts">' + b + '</p></li>';
    }).join('');
  }
  box.addEventListener('click', function (e) {
    var r = e.target.closest ? e.target.closest('[data-remove]') : null;
    if (r) {
      var list = read(), gone = list.splice(parseInt(r.getAttribute('data-remove'), 10), 1)[0];
      write(list);
      draw();
      say((gone ? gone.name : 'That place') + ' taken off your list. ' + list.length + ' left.');
      var next = ol.querySelector('[data-remove]');
      (next || box.querySelector('a')).focus();
      return;
    }
    if (e.target.closest && e.target.closest('[data-saved-share]')) {
      var text = read().map(function (x) {
        return x.name + (x.sub ? ', ' + x.sub : '') + (x.phone ? '. ' + x.phone : '') + ((x.page || x.url) ? '. ' + (x.page || x.url) : '');
      }).join('\n');
      if (navigator.share) navigator.share({ title: "My list from Nina's Map", text: text }).catch(function () {});
      else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { say('List copied.'); });
      else window.prompt('Copy your list:', text);
    }
  });
  draw();
})();
