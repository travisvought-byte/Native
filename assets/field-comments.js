// Travis's field comments (owner direction, December 7, 2026): short, plain notes on what usually happens, what to
// check and what nobody says, named for the collector's "field comment" on an intelligence report. Off until the
// reader turns them on with the switch under the page title. Like the rest of this site it saves nothing in the
// browser, so the switch starts off on every page. Nothing is read or sent. Loaded by assets/site.js; pages without
// comments are left untouched.
//
// To add a comment: add an entry to COMMENTS with the page path ("index.html" for the home page), a title, the
// text, and an official source for any factual claim, then set CHECKED to the day you read the sources.
(function () {
  'use strict';
  if (window.fieldCommentsLoaded) return;
  window.fieldCommentsLoaded = true;

  var LABEL = "Travis's field comments", ONE = "Field comment:", KEY = "nm-field-comments", CHECKED = "2026-12-07";
  var HOSTS = /^(www\.)?(ninas-map\.com|localhost|127\.0\.0\.1|[\w-]+\.github\.io)$/;
  var COMMENTS = [
    {"page": "guides/native-veterans.html", "title": "Ask the clinic two questions before the visit", "text": "Most surprise bills come from one missed question. Before an appointment, ask your Indian health, tribal or urban Indian clinic whether it has a reimbursement agreement with the VA, and check that you are enrolled in VA health care. Those two answers decide whether the VA pays and whether a copay applies. Write down who told you and the date, so you have it if a bill shows up later.", "sources": [["VA: Does VA cover Indian Health Service or Tribal Health Programs care?", "https://www.va.gov/resources/does-va-cover-indian-health-service-or-tribal-health-programs-care/"], ["VA: Copay exemptions for American Indian and Alaska Native veterans", "https://www.va.gov/resources/copay-exemptions-for-american-indian-and-alaska-native-veterans/"]]},
    {"page": "guides/tribal-liheap.html", "title": "Call before the shutoff notice, not after", "text": "Energy help moves slower than a shutoff date. Find out now whether your Nation or your state runs LIHEAP where you live, and ask what papers they want. Keep the latest bill, any shutoff notice and proof of income together in one folder, so a crisis call takes minutes instead of days.", "sources": [["Administration for Children and Families: LIHEAP tribal contact listing", "https://acf.gov/ocs/map/liheap-map-tribal-contact-listing"], ["Administration for Children and Families: LIHEAP fact sheet", "https://acf.gov/ocs/fact-sheet/liheap-fact-sheet"]]},
    {"page": "guides/missing-and-murdered.html", "title": "Write it all down now, and log every call", "text": "Details fade fast, and investigators work from what families can hand them. Write down the last time and place the person was seen, what they wore, who they were with, their phone, vehicle and social media accounts, and date every note. Keep a log of every call: the date, the agency, the person you spoke with and any case or tip number. When you send a tip to the BIA unit, you get a number. Keep it: it is how you check on the tip later.", "sources": [["Bureau of Indian Affairs: Submit a tip or case information", "https://www.bia.gov/service/mmu/submit-tip-or-case-information"], ["U.S. Department of Justice: Report and identify missing persons", "https://www.justice.gov/actioncenter/report-and-identify-missing-persons"]]},
    {"page": "guides/nagpra.html", "title": "The paper trail is the case", "text": "This process runs on writing. Send the request in writing, keep a copy of everything you send, and keep a simple log of who you wrote to, the date, and what came back. The museum or agency has 90 days to answer in writing, so mark the date. Before you write, check with your Nation's office: it may already be talking with that museum.", "sources": [["National Park Service, NAGPRA: Requesting repatriation of human remains", "https://www.nps.gov/subjects/nagpra/requesting-repatriation-of-human-remains.htm"], ["National Park Service, NAGPRA: Frequently asked questions", "https://www.nps.gov/subjects/nagpra/frequently-asked-questions.htm"]]},
    {"page": "find-your-nation.html", "title": "Treat the family story as a lead, not proof", "text": "Work from what you know toward what you don't, one generation at a time. Put every name, date and place on its own line with where you got it. A family story tells you where to look; a record backs it up. Talk to your oldest relatives first, while you still can, and write down their words the way they said them.", "sources": [["Bureau of Indian Affairs: Tracing American Indian and Alaska Native ancestry", "https://www.bia.gov/guide/tracing-american-indian-and-alaska-native-aian-ancestry"]]},
    {"page": "guides/tribal-tanf.html", "title": "Find out which program covers your address first", "text": "One Tribal TANF program often serves several Nations, and its rules can differ from the state's. Before you apply anywhere, ask which program covers where you live and what it counts toward work hours and time limits. Asking first can save you from filling out the wrong application.", "sources": [["Office of Family Assistance: Tribal TANF", "https://acf.gov/ofa/programs/tribal/tribal-tanf"]]}
  ];

  if (!HOSTS.test(location.hostname)) return;
  var here = location.pathname.replace(/^\//, '');
  if (/\.github\.io$/.test(location.hostname)) here = here.replace(/^[^\/]+\//, ''); // project preview: drop the repo name
  if (here === '' || /\/$/.test(here)) here += 'index.html';
  var mine = COMMENTS.filter(function (c) { return here === c.page; });
  if (!mine.length) return;
  var h1 = document.querySelector('main h1') || document.querySelector('h1');
  if (!h1) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  var css = '.fc-bar{margin:12px 0 4px}' +
    '.fc-toggle{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px;background:#fff;color:#1b2a4a;border:2px solid #1b2a4a;border-radius:999px;font:700 16px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}' +
    '.fc-toggle:hover{background:#eef2f8}.fc-toggle:focus-visible{outline:3px solid #b3261e;outline-offset:3px}' +
    '.fc-state{font-size:13px;padding:2px 8px;border-radius:999px;background:#e8e8e8;color:#1a1a1a;text-transform:uppercase;letter-spacing:.05em}' +
    '.fc-toggle[aria-pressed=true] .fc-state{background:#1b2a4a;color:#fff}' +
    '.fc-note{margin:14px 0;padding:12px 16px;background:#fff;color:#1a1a1a;border:2px solid #1b2a4a;border-left:10px solid #1b2a4a;border-radius:8px;font-size:16px;line-height:1.55;text-align:left}' +
    '.fc-note[hidden]{display:none}.fc-note p{margin:.35em 0;color:#1a1a1a;max-width:none}' +
    '.fc-note .fc-k{font-weight:700;color:#b3261e;text-transform:uppercase;letter-spacing:.06em;font-size:13px}' +
    '.fc-note .fc-t{font-weight:700;font-size:18px;color:#1b2a4a}.fc-note .fc-src{font-size:14px;color:#4a4a4a}.fc-note .fc-src a{color:#1b4f9c}' +
    '.fc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '@media print{.fc-bar{display:none}}@media (forced-colors:active){.fc-note,.fc-toggle{border-color:CanvasText}}';
  var style = el('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bar = el('p', 'fc-bar'), btn = el('button', 'fc-toggle'), live = el('span', 'fc-sr');
  btn.type = 'button';
  btn.setAttribute('aria-pressed', 'false');
  btn.appendChild(el('span', '', LABEL));
  var state = el('span', 'fc-state', 'Off');
  state.setAttribute('aria-hidden', 'true');
  btn.appendChild(state);
  live.setAttribute('role', 'status');
  bar.appendChild(btn);
  bar.appendChild(live);

  var notes = mine.map(function (c, i) {
    var box = el('div', 'fc-note'), id = 'fc-t-' + i;
    box.setAttribute('role', 'note');
    box.setAttribute('aria-labelledby', id);
    box.hidden = true;
    box.appendChild(el('p', 'fc-k', ONE));
    var t = el('p', 'fc-t', c.title);
    t.id = id;
    box.appendChild(t);
    box.appendChild(el('p', '', c.text));
    if (c.sources && c.sources.length) {
      var src = el('p', 'fc-src', 'Sources: ');
      c.sources.forEach(function (s, j) {
        if (j) src.appendChild(document.createTextNode(' · '));
        var a = el('a', '', s[0]);
        a.href = s[1];
        a.rel = 'noopener';
        src.appendChild(a);
      });
      src.appendChild(document.createTextNode('. Checked ' + CHECKED + '.'));
      box.appendChild(src);
    }
    return box;
  });

  // The switch goes under the title (after its lede paragraph, if one follows), the comments right after it.
  var anchor = h1.nextElementSibling && h1.nextElementSibling.tagName === 'P' ? h1.nextElementSibling : h1;
  anchor.insertAdjacentElement('afterend', bar);
  var after = bar;
  notes.forEach(function (n) { after.insertAdjacentElement('afterend', n); after = n; });

  function saved() { return false; } // this site keeps nothing in the browser: the switch starts off on every page
  function show(on, say) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    state.textContent = on ? 'On' : 'Off';
    notes.forEach(function (n) { n.hidden = !on; });
    if (say) live.textContent = on ? LABEL + ' on: ' + notes.length + ' on this page.' : LABEL + ' off.';
  }
  show(saved(), false);
  btn.addEventListener('click', function () {
    var on = btn.getAttribute('aria-pressed') !== 'true';
    show(on, true);
  });
}());
