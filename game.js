{
const $ = id => document.getElementById(id);
const P = {};
const U = f => P[f] || (/^https?:/.test(f) ? f : 'assets/' + f);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rub = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('ru-RU') + ' ₽';
const cap = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const TOK = {
  f: {pa:'а',pa_el:'ла',pa_g:'ла',sya:'ась',nuzhen:'нужна',prav:'права',pscam:'мошенница',pron:'нее',ca:'а',sib:'сестра',advisor:'мужем',advisor_nom:'муж',zemlyak:'землячке',znak:'знакомая',nastoyash:'настоящая подруга',own:'владелица',pa_ss:'лась',fika:'фики',subn:'подписчица',ona:'она',ee:'ее',oy:'Ой, '},
  m: {pa:'',pa_el:'ел',pa_g:'',sya:'ся',nuzhen:'нужен',prav:'прав',pscam:'мошенник',pron:'него',ca:'',sib:'брат',advisor:'братом',advisor_nom:'брат',zemlyak:'земляку',znak:'знакомый',nastoyash:'настоящий брат',own:'владелец',pa_ss:'ся',fika:'фика',subn:'подписчик',ona:'он',ee:'его',oy:''}
};
const NAMES = {
  f: ['Амина','Патимат','Мадина','Хадижат','Зарема','Аминат','Фатима','Сабина','Луиза','Марьям','Айшат','Камила','Залина','Раяна','Хава','Сафия','Асият','Джамиля','Элина','Нурия'],
  m: ['Ахмед','Магомед','Рашид','Ислам','Тимур','Руслан','Шамиль','Арсен','Умар','Абдулла','Саид','Мурад','Ибрагим','Юсуф','Хасан','Билал','Камиль','Расул','Гаджи','Анзор']
};
const ACH_BY_TAG = {first_cold:'first_cold', held_price:'held_price', no_discount:'no_discount', boundary:'boundary', returned:'returned', trust_back:'trust_back', contract:'contract', calm:'calm'};
const GOAL = 100000, DAYS = 7, ADS_PRICE = 10000, SAVE = 'kp_sim_v2';
const SV = {cm: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 5.5h16v10H9l-5 4z"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  ck1: '<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5l3.2 3.2L12 2.5"/></svg>',
  ck2: '<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6.5l3.2 3.2L11 2.5M7.5 9.2l.5.5L15 2.5"/></svg>',
  pin: '<svg class="pin" viewBox="0 0 24 24" fill="currentColor"><path d="M15 3l6 6-2 1-3 3 .5 5-1.5 1.5-4-4-5 5-1-1 5-5-4-4L7.5 9l5 .5 3-3z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/></svg>',
  clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.5 3.5 0 0 1 5 5L10 17.5a2 2 0 0 1-3-3l7.5-7.5"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4l17.5-7.6c.8-.4.8-1.5 0-1.9L3.4 3.6c-.7-.3-1.4.3-1.2 1l1.8 6.4 9 1-9 1-1.8 6.4c-.2.7.5 1.3 1.2 1z"/></svg>'
};

let C, M, S = null, busy = false, open = null, live = 0, audio;
const g = () => S?.g || 'f';
const fill0 = (s, ex = {}) => String(s ?? '').replace(/\{(\w+)\}/g, (m, k) => ex[k] ?? (k === 'prof' ? (S.prof || 'продвижение в Телеграме') : TOK[g()][k]) ?? '');
const fill = (s, ex) => { const r = fill0(s, ex); if (g() !== 'm') return r; const t = r.replace(/ ?(🤍|❤️|💖|😘|🥰|💕|💞|🌹|🌸|🌷|🥹|😍)/g, ''); const u = t.replace(/(^|\|\|)([а-яё])/g, (m, x, y) => x + y.toUpperCase()); return u.trim() || (r.trim() ? '👍' : r); };
const ic = n => U(M.ic[g()][n] || M.ic.f[n]);
const realMin = () => Math.floor((Date.now() - S.d0) / 60000) + (S.skew || 0);
const day = () => Math.floor(S.min / 1440) + 1;
const tod = () => S.min % 1440;
const hhmm = m => String(Math.floor((m % 1440) / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const now = () => hhmm(S.min);
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} };
function beep(f = 880) { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); const o = audio.createOscillator(), v = audio.createGain(); o.frequency.value = f; v.gain.setValueAtTime(.05, audio.currentTime); v.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .2); o.connect(v).connect(audio.destination); o.start(); o.stop(audio.currentTime + .22); } catch (e) {} }
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* ---------- состояние ---------- */
function fresh() {
  S = {g: null, min: 9 * 60, money: 0, trust: 50, energy: 100, sales: 0, picks: [], ach: [], chats: {}, order: [], q: [], used: {}, names: [],
       contacted: {}, ref: false, refLeft: 0, adsTold: false, cold: 0, lost: 0, burn: 0, done: false, daily: [{m: 0, s: 0, l: 0}]};
  { const d = new Date(); d.setHours(0, 0, 0, 0); S.rt = true; S.d0 = d.getTime(); S.skew = 0; S.min = realMin(); }
  addChat({id: 'mentor', type: 'mentor', name: 'Наставник', ava: '', pinned: true});
  addChat({id: 'ads', type: 'ads', name: 'Реклама', ava: '', pinned: true, muted: true});
  S.me = TGU ? {...TGU} : null;
  if (S.me) say('mentor', [{k: 'in', t: `Ассаляму алейкум, ${S.me.name}! 🤍 Я твой наставник в этом симуляторе.`}, {k: 'in', t: 'Сначала скажи, ты сестра или брат?'}], {quiet: true});
  else say('mentor', [{k: 'in', t: 'Ассаляму алейкум! 🤍 Я твой наставник в этом симуляторе.'}, {k: 'in', t: 'Как тебя зовут? Напиши свое имя внизу.'}], {quiet: true});
  S.chats.mentor.unread = 2;
  save();
}
function addChat(c) { S.chats[c.id] = {msgs: [], unread: 0, pend: null, dlg: null, last: S.min, ...c}; S.order.unshift(c.id); return S.chats[c.id]; }
function touch(id) { S.chats[id].last = S.min; S.order = [id, ...S.order.filter(x => x !== id)]; }
const NG = {f: ['auto', 'renovation', 'cargo'], m: ['women_coach', 'brows', 'fitness', 'driving', 'abayas']};
const nichesG = () => C.niches.filter(n => !NG[g() || 'f'].includes(n.id));
function newName() { const n = rnd(NAMES[g()].filter(x => !S.names.includes(x))) || rnd(NAMES[g()]); S.names.push(n); return n; }
function track() {
  const p = ' ' + (S.prof || '').toLowerCase() + ' ';
  if (/сайт|бот|лендинг|разраб|мини.?апп|приложен|вайб.?код|программ|автоматиз|веб|web/.test(p)) return 'web';
  if (/монтаж|рилс|видео|ролик|съ[её]м|reels|клип/.test(p)) return 'video';
  if (/копирайт|текст|сторител|редакт|пост[ыа ]/.test(p)) return 'text';
  if (/[^a-z]ai[^a-z]|[^а-яё]ии[^а-яё]|нейро|генерац|креатор|продюсер|промпт|midjourney/.test(p)) return 'ai';
  return 'promo';
}
function pickSit(slot, path, nid) {
  const T = track(), ok = s => !s.tracks || s.tracks.includes(T);
  const base = C.situations.filter(s => s.slot === slot && (s.gender === 'any' || s.gender === g()) && ok(s));
  let pool = base.filter(s => !path || s.path === path);
  const own = T === 'promo' ? [] : pool.filter(s => s.tracks && (slot !== 'niche' || !s.nids));
  if (slot === 'niche' && nid) {
    const n = niche(nid), sp = pool.filter(s => s.nids && s.nids.includes(nid)), gen = pool.filter(s => s.grp === n.grp && !s.nids);
    pool = own.length && (Math.random() < .6 || !(sp.length || gen.length)) ? own : sp.length && (Math.random() < .6 || !gen.length) ? sp : gen.length ? gen : sp;
  } else if (own.length && Math.random() < .6) pool = own;
  if (!pool.length) pool = base.filter(s => s.path === 'any' || !path || s.path === path);
  if (!pool.length) pool = base;
  if (!pool.length) pool = C.situations.filter(s => s.slot === slot);
  const min = Math.min(...pool.map(s => S.used[s.id] || 0));
  const s = rnd(pool.filter(s => (S.used[s.id] || 0) === min)); S.used[s.id] = (S.used[s.id] || 0) + 1; return s;
}
const sit = id => C.situations.find(s => s.id === id);
const niche = id => C.niches.find(n => n.id === id);
function ex(c) { const n = niche(c.niche || S.niche0) || C.niches[0]; return {me: (S.me && S.me.name) || '', name: c.name, friend: c.friend || 'Амина', biz: n.biz, niche: n.title.toLowerCase(), pain: n.pain, flaw: n.flaw, wrongflaw: n.wrongflaw, loss: n.loss, thing: n.thing, who: fill(n.who), price: rub(n.budget), price_n: n.budget.toLocaleString('ru-RU')}; }
const scale = (c, v) => v ? Math.round(v * niche(c.niche).budget / 25000 / 500) * 500 : 0;
function schedule(at, fn, a = {}) { if (S.rt && at % 1440 < 8 * 60 && !['gm', 'morning', 'cmt'].includes(fn)) at = at - at % 1440 + 8 * 60 + ri(10, 180); S.q.push({at, fn, a}); S.q.sort((x, y) => x.at - y.at); }

/* ---------- сообщения ---------- */
function say(id, list, o = {}) {
  const c = S.chats[id]; const stamp = now();
  list = list.map(m => ({tm: stamp, ...m}));
  if (replyTo && open === id) { const o = list.find(m => m.k === 'out'); if (o) { o.rq = replyTo; setReply(null); } }
  list.forEach(m => c.msgs.push(m));
  touch(id);
  const n = list.filter(m => m.k !== 'out').length;
  if (open === id) { live++; animate(id, list).then(() => { live--; }); }
  else if (n) { c.unread += n; if (!o.quiet) notify(c, list.filter(m => m.k === 'in' || m.k === 'fwd').pop()); }
  save(); if (open !== id) renderList();
}
function notify(c, m) {
  if (!m) return;
  const nt = $('notif');
  nt.innerHTML = `<div class="app"><i></i>Симулятор продаж · сейчас</div><div class="bd"><div><b>${esc(c.name)}</b><span>${esc(m.k === 'fwd' ? 'Разбор ответа' : m.t)}</span></div></div>`;
  nt.dataset.id = c.id; nt.classList.add('on'); beep(); buzz(50); try { TG && TG.HapticFeedback && TG.HapticFeedback.notificationOccurred('success'); } catch (e) {}
  clearTimeout(nt._t); nt._t = setTimeout(() => nt.classList.remove('on'), 3800);
}
function avaSrc(c) {
  if (c.type === 'mentor') return S.g ? U(M.fin[S.g].confident) : ic('bulb');
  if (c.type === 'ads') return ic('bell');
  return c.ava;
}
const avaCls = c => c.type === 'ads' ? 'av c' : c.type === 'mentor' ? 'av m' : 'av';

/* ---------- список ---------- */
let tab = 0, searching = false;
function renderList() {
  if (!S) return;
  const L = $('list'); const q = $('srch').value.trim().toLowerCase();
  $('lhead').querySelector('h1').innerHTML = `Симулятор продаж<div style="font-size:13px;color:var(--mute);font-weight:400;margin-top:1px">День ${Math.min(day(), DAYS)} из ${DAYS} · ${now()} · ${rub(S.money)}</div>`;
  if (searching || tab === 2) {
    const res = nichesG().filter(n => !q || (n.title + ' ' + n.biz + ' ' + n.group).toLowerCase().includes(q));
    L.innerHTML = (q || tab === 2 ? '' : '<div class="hint">Ищи бизнесы по нише. Например арабский, хиджабы, мед, недвижимость, ремонт</div>')
      + (res.length ? `<div class="sec-h">${q ? 'Глобальный поиск' : 'Каналы'}</div>` + res.map(n => `<button class="row" data-ch="${n.id}"><img class="av" src="${U(M.logo[n.id])}" alt=""><div class="tx"><div class="l1"><b>${esc(n.biz)}</b></div><div class="l2"><span class="pv">${subs(n)} подписчиков · ${esc(n.title)}</span>${S.contacted[n.id] ? '<span class="badge mu">✓</span>' : ''}</div></div></button>`).join('') : '<div class="hint">Ничего не нашлось. Попробуй другое слово</div>');
    return;
  }
  const ids = S.order.filter(id => tab === 0 || S.chats[id].type === 'client');
  const pinned = ids.filter(id => S.chats[id].pinned), rest = ids.filter(id => !S.chats[id].pinned);
  L.innerHTML = [...pinned, ...rest].map(id => {
    const c = S.chats[id], m = [...c.msgs].reverse().find(x => x.k === 'in' || x.k === 'out' || x.k === 'st') || c.msgs[c.msgs.length - 1];
    let pv = m ? (m.k === 'st' ? 'Стикер' : m.k === 'fwd' ? 'Разбор ответа' : m.t) : '';
    if (m && m.k === 'out') pv = `<em>Вы:</em> ${esc(pv)}`; else pv = esc(pv);
    if (c.pend && !c.unread) pv = `<i>Ждет вашего ответа</i>`;
    return `<button class="row" data-id="${id}"><img class="${avaCls(c)}" src="${avaSrc(c)}" alt=""><div class="tx"><div class="l1"><b>${esc(c.name)}</b><span class="tm">${m && m.k === 'out' ? SV.ck2 : ''}${m ? m.tm : ''}</span></div>
      <div class="l2"><span class="pv">${pv}</span>${c.unread ? `<span class="badge${c.muted ? ' mu' : ''}">${c.unread}</span>` : c.pinned ? SV.pin : ''}</div></div></button>`;
  }).join('') + (ids.length < 4 && tab === 0 && S.g ? '<div class="hint">Новые клиенты сами не появятся. Нажми поиск сверху и найди каналы бизнесов, которым нужна твоя помощь.</div>' : '');
}
const subs = n => (900 + hash(n.id) % 14000).toLocaleString('ru-RU');

/* ---------- чат ---------- */
const STO = {thumbs: ['o:thumbs', 'o:check', 'd:ok', 'd:daypyat'], heart: ['o:heart', 'd:lyublyu'], joy: ['o:trophy', 'o:fire', 'd:daypyat', 'd:lyublyu'], dua: ['o:lantern', 'o:moon', 'd:inshaallah'], tea: ['o:tea', 'o:coffee', 'd:chai'], angry: ['o:storm', 'd:oyvse', 'd:nutakoe'], think: ['o:question', 'o:hourglass', 'd:podumayu', 'd:posovetuyus'], money: ['o:moneybag', 'o:coin', 'd:skolko', 'd:skidka'], cry: ['o:heart_broken', 'd:dorogo'], sad: ['o:heart_broken', 'd:dorogo', 'd:nutakoe'], sleep: ['o:web', 'd:spryatalsya'], surprise: ['o:excl', 'd:skolko', 'd:ne_ponyal'], tired: ['o:batt_empty', 'd:bezsil'], no: ['o:cross', 'd:nutakoe', 'd:oyvse']};
const stk = k => { if (g() === 'm' && k === 'heart') k = 'thumbs'; const o = [...(STO[k] || ['o:thumbs']), ...(M.st[g()][k] ? [k, k] : [])].filter(x => g() === 'f' || !/heart$|lyublyu/.test(x)); if (g() === 'm' && k === 'thumbs') o.push('o:handshake'); return rnd(o).replace('SPOUSE', g() === 'f' ? 'muzh_podumaem' : 'zhena_ne_razreshila'); };
const DOODLE = ['salam', 'ok', 'daypyat', 'lyublyu', 'oplata', 'alhamdu', 'inshaallah', 'juma', 'chai', 'popcorn', 'molchit', 'skrin', 'otpravil', 'otzyv', 'kruto', 'schitayu', 'ceny', 'rabotayu', 'ishu', 'sabr', 'gorit', 'bezsil', 'skolko', 'dorogo', 'skidka', 'besplatno', 'podumayu', 'posovetuyus', 'opyat_podumayu', 'opyat_skidka', 'ne_ponyal', 'nutakoe', 'oyvse', 'stesnyayus', 'spryatalsya', 'neznayu', 'tapok', 'podushka', 'venik', 'vstavay', 'komissiya', 'podskazka', 'smotri', 'ya_prodala', 'tsvety', 'semeyny', 'mozhno_kurs', 'muzh_podumaem', 'zhena_ne_razreshila'];
const OBJ = ['thumbs', 'check', 'cross', 'heart', 'heart_broken', 'fire', 'trophy', 'rocket', 'handshake', 'coffee', 'tea', 'question', 'excl', 'hourglass', 'alarm', 'bulb', 'sun', 'storm', 'moneybag', 'coin', 'gift', 'key', 'target', 'peak', 'lantern', 'moon', 'dates', 'web'];
const stSrc = t => U(t.startsWith('o:') ? 'st_o_' + t.slice(2) + '.webp' : t.startsWith('d:') ? 'st_d_' + g() + '_' + t.slice(2) + '.webp' : M.st[g()][t]);
function bubble(m, last, isNew) {
  const nw = isNew ? ' new' : '';
  if (m.k === 'sys') return `<div class="sys${nw}">${esc(m.t)}</div>`;
  if (m.k === 'st') return `<img class="sticker${m.out ? ' out' : ''}${nw}" src="${stSrc(m.t)}" alt="Стикер">`;
  if (m.k === 'post') return `<div class="msg post${nw}">${m.img ? `<img src="${U(m.img)}" alt="">` : ''}${m.alb && m.alb.length ? `<div class="alb">${m.alb.map(x => `<img src="${U(x)}" alt="">`).join('')}</div>` : ''}<div class="pb"><b>${esc(m.ch)}</b>${m.fw ? `<div class="fh">Переслано из ${esc(m.fw)}</div>` : ''}${esc(m.t)}<span class="tm">${SV.eye}${m.v} ${m.tm}</span></div>${m.re ? `<div class="rx">${Object.entries(m.re).map(([e, n]) => `<span>${e} ${n}</span>`).join('')}</div>` : ''}${m.pid != null ? `<button class="cmb" data-pid="${m.pid}">${SV.cm || '💬'}<span>${cmLabel(m.pid)}</span>${(S.chan && S.chan.cm && (S.chan.cm[m.pid] || []).some(x => !x.ans)) ? '<i></i>' : ''}<b>›</b></button>` : m.k === 'post' && m.fw != null ? `<div class="cmb ro"><span>${cmLabel(null, m.t)}</span></div>` : ''}</div>`;
  if (m.k === 'fwd') return `<div class="msg fwd${last ? ' tl' : ''}${nw}"><div class="fh">Переслано от Наставник</div><span class="stars">${'★'.repeat(m.s)}${'☆'.repeat(3 - m.s)}</span> <b>${esc(m.h)}</b>${m.ch ? `\n<span style="color:var(--mute);font-size:14px">${esc(m.ch)}</span>` : ''}\n${esc(m.t)}${m.b ? `<blockquote class="cl">Сильнее было бы так:\n${esc(m.b)}</blockquote>` : ''}<span class="tm">${m.tm}</span></div>`;
  const out = m.k === 'out', ix = open && S.chats[open] ? S.chats[open].msgs.indexOf(m) : -1;
  return `<div class="msg ${out ? 'out' : 'in'}${last ? ' tl' : ''}${nw}" data-mi="${ix}">${m.rq ? `<div class="rq"><b>${esc(m.rq.n)}</b>${esc(m.rq.t)}</div>` : ''}${esc(m.t)}${m.r ? `<span class="react">${m.r}</span>` : ''}<span class="tm">${m.tm}${out ? (m.read ? SV.ck2 : SV.ck1) : ''}</span></div>`;
}
function renderChat(id, skip = 0, unr = 0) {
  const c = S.chats[id]; let ms = c.msgs.slice(0, c.msgs.length - skip);
  if (c.type === 'channel' && REAL[c.niche] && canNet() && (!LIVE[c.niche] || LIVE[c.niche] === 'wait') && !c._to) { $('msgs').innerHTML = bubble(ms[0], true) + '<div class="ldr"><i></i></div>'; return; }
  if (c.type === 'channel' && Array.isArray(LIVE[c.niche])) ms = [ms[0], ...LIVE[c.niche], ...ms.slice(1)];
  let cut = -1;
  if (unr > 0 && c.type !== 'channel') { let n = 0; for (let i = ms.length - 1; i >= 0; i--) { if (ms[i].k === 'in' || ms[i].k === 'fwd' || ms[i].k === 'st' && !ms[i].out) n++; if (n === unr) { cut = i; break; } } }
  $('msgs').innerHTML = ms.map((m, i) => (i === cut ? '<div class="sys unr">Непрочитанные сообщения</div>' : '') + bubble(m, !ms[i + 1] || ms[i + 1].k !== m.k)).join('');
  if (cut > 0) setTimeout(() => { const u = $('msgs').querySelector('.unr'); if (u) $('msgs').scrollTop = u.offsetTop - 120; downUpd(); }, 0); else $('msgs').scrollTop = 1e6;
}
function addLive(m) {
  const box = $('msgs'), last = box.lastElementChild;
  if (last && last.classList.contains('tl') && ((m.k === 'out') === last.classList.contains('out')) && (m.k === 'in' || m.k === 'out')) last.classList.remove('tl');
  const far = box.scrollHeight - box.scrollTop - box.clientHeight > 260 && m.k !== 'out';
  box.insertAdjacentHTML('beforeend', bubble(m, true, true));
  if (far) { downN++; downUpd(); return; }
  box.lastElementChild.querySelector('img')?.addEventListener('load', () => box.scrollTo({top: 1e6}));
  box.scrollTo({top: 1e6, behavior: 'smooth'});
}
async function animate(id, list) {
  for (const m of list) {
    if (open !== id) return;
    if (m.k === 'in') {
      $('cStatus').textContent = 'печатает...'; $('cStatus').className = 't';
      $('msgs').insertAdjacentHTML('beforeend', '<div class="typing" id="typ"><i></i><i></i><i></i></div>'); $('msgs').scrollTo({top: 1e6, behavior: 'smooth'});
      await sleep(Math.min(1700, 500 + m.t.length * 16));
      $('typ')?.remove(); if (open !== id) return; $('cStatus').textContent = status(S.chats[id]); $('cStatus').className = '';
      if (open !== id) return;
      addLive(m); beep(720);
    } else { await sleep(m.k === 'out' ? 0 : 350); addLive(m); }
    await sleep(220);
  }
}
const status = c => c.type === 'mentor' ? 'бот' : c.type === 'ads' ? 'бот' : c.type === 'channel' ? `${subs(niche(c.niche))} подписчиков` : c.type === 'mychannel' ? `${S.chan.subs} подписчиков` : (c.dlg ? fill(niche(c.niche).who) + ' · ' : '') + (c.pend || (c.dlg && !c.dlg.done) ? 'в сети' : 'был' + (g() === 'f' ? 'а' : '') + ' недавно');
function pinbar() {
  const pb = $('pinbar'), oc = open && S.chats[open]; if (!S.g || (oc && (oc.type === 'channel' || oc.type === 'mychannel'))) { pb.style.display = 'none'; $('msgs').classList.add('nopin'); return; }
  pb.style.display = ''; $('msgs').classList.remove('nopin');
  pb.innerHTML = `<div class="ln"></div><div class="pt"><b>Закреплённое сообщение · День ${Math.min(day(), DAYS)}, ${now()}</b>
    <div class="stats"><span><img src="${ic('coin')}" alt="Деньги">${rub(S.money)}</span><span><img src="${ic(S.trust >= 30 ? 'heart' : 'heart_broken')}" alt="Доверие">${Math.max(0, Math.min(100, S.trust))}%</span><span><img src="${ic(S.energy > 35 ? 'batt_full' : 'batt_empty')}" alt="Силы">${Math.max(0, S.energy)}%</span></div></div>
    <img class="goal" src="${ic(S.money >= GOAL ? 'trophy' : 'lvl' + Math.min(5, 1 + Math.floor(S.money / (GOAL / 5))))}" alt="Цель ${rub(GOAL)}">`;
}
function openChat(id) {
  const c = S.chats[id]; open = id; const unr = c.unread || 0; c.unread = 0; touch(id); save(); setReply(null); downN = 0;
  $('cAva').src = avaSrc(c); $('cAva').className = c.type === 'ads' ? 'av c' : c.type === 'mentor' ? 'av m' : ''; $('cAva').style.cssText = 'width:46px;height:46px';
  $('cName').textContent = c.name; $('cStatus').textContent = status(c); $('cStatus').className = '';
  doodle(c); pinbar(); renderChat(id, 0, unr); dock(); if (id === 'mych') refreshReal();
  $('v-chat').classList.remove('off'); $('v-list').classList.add('under');
  try { TG && TG.BackButton && TG.BackButton.show(); } catch (e) {}
  $('notif').classList.remove('on');
}
function swipeBack() {
  const v = $('v-chat'); let x0 = null, y0 = 0, dx = 0, on = false;
  let mel = null;
  v.addEventListener('touchstart', e => { if (e.target.closest('textarea,.emo,.kb,.menu,.cmenu')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; on = false; mel = e.target.closest('#msgs .msg.in, #msgs .msg.out'); }, {passive: true});
  v.addEventListener('touchmove', e => { if (x0 == null) return; const mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
    if (!on && Math.abs(mx) > 14 && Math.abs(mx) > Math.abs(my) * 1.5) on = true; if (!on) return; dx = mx;
    if (mel && dx < 0 && canReply()) { mel.style.transition = 'none'; mel.style.transform = `translateX(${Math.max(-70, dx)}px)`; return; }
    v.style.transition = 'none'; v.style.transform = `translateX(${dx}px)`; }, {passive: true});
  v.addEventListener('touchend', () => { if (x0 == null || !on) { x0 = null; return; } x0 = null;
    if (mel && dx < 0 && canReply()) { const el = mel; el.style.transition = 'transform .2s'; el.style.transform = ''; if (dx < -55) { replyFrom(el); buzz(15); } mel = null; return; }
    v.style.transition = 'transform .22s ease';
    if (Math.abs(dx) > Math.min(110, innerWidth * .28)) { v.style.transform = `translateX(${dx > 0 ? '' : '-'}100%)`; setTimeout(() => { v.style.transition = 'none'; v.style.transform = ''; closeChat(); }, 200); }
    else { v.style.transform = ''; } });
}
function closeChat() {
  try { TG && TG.BackButton && TG.BackButton.hide(); } catch (e) {}
  open = null; $('v-chat').classList.add('off'); $('v-list').classList.remove('under'); renderList();
}

/* ---------- нижняя панель ---------- */
function pad() { requestAnimationFrame(() => { $('msgs').style.paddingBottom = ($('bottom').offsetHeight + 10) + 'px'; $('msgs').scrollTop = 1e6; }); }
function dock() {
  pad(); setTimeout(pad, 60);
  const c = S.chats[open], b = $('bottom');
  if (c.type === 'channel') {
    b.innerHTML = `<button class="join pillb" id="wr">${S.contacted[c.niche] ? 'ОТКРЫТЬ ЧАТ С АДМИНИСТРАТОРОМ' : 'НАПИСАТЬ АДМИНИСТРАТОРУ'}</button>`;
    $('wr').onclick = () => writeAdmin(c.niche); pad(); return;
  }
  let kb = '';
  if (c.type === 'mentor' && (!S.me || S.profAsk)) kb = '';
  else if (c.type === 'mentor') kb = !S.g ? `<div class="kb"><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-b="f">Я сестра 🧕</button><button class="c" data-b="m">Я брат 🧔</button></div></div>`
    : S.done ? `<div class="kb"><button class="c" data-b="res">🏁 Открыть итоги</button><button class="c" data-b="reset">🔄 Начать заново</button></div>`
    : `<div class="kb"><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-b="stat">📊 Как я иду?</button><button class="c" data-b="how">🔍 Где клиенты?</button><button class="c" data-b="end">🏁 Итоги сейчас</button><button class="c" data-b="reset">🔄 Начать заново</button>${S.rt ? '<button class="c" data-b="skip" style="grid-column:1/-1">⏩ Перемотать до следующего события</button>' : ''}</div></div>`;
  else if (c.type === 'mychannel' && (S.chan.pq || 0) < PACK.length) { const q = PACK[S.chan.pq || 0]; S.chan.pq = S.chan.pq || 0;
    kb = `<div class="kb"><div class="lb">Оформление канала ${S.chan.pq + 1} из ${PACK.length}. ${q[0]}</div>${q[1].map((o, i) => `<button data-k="${i}">${esc(fill(o.replace('{me}', S.me ? S.me.name : 'Я')))}</button>`).join('')}</div>`; }
  else if (c.type === 'mychannel' && S.chan.askLink) kb = `<div class="kb"><div class="lb">Подходит и закрытый канал. Перешли 3–5 своих постов в бот игры, потом нажми «Загрузить». Открытый канал можно подключить ссылкой в поле ниже</div><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-p="bot">1. Открыть бот</button><button class="c" data-p="fwd">2. Загрузить посты</button></div><button class="c" data-p="link">‹ Назад</button></div>`;
  else if (c.type === 'mychannel' && S.chan.writing) kb = `<div class="kb"><div class="lb">Напиши пост сам ✍️ Сильный пост: боль читателя, польза, вопрос и призыв написать. Наставник разберет его</div><button class="c" data-p="nowrite">‹ Назад</button></div>`;
  else if (c.type === 'mychannel' && !S.chan.kbOpen) kb = `<div class="kb"><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-p="open">✍️ Новый пост</button><button class="c" data-p="menu">⋯ Канал</button></div></div>`;
  else if (c.type === 'mychannel' && S.chan.kbOpen === 'menu') kb = `<div class="kb"><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-p="check">🔍 Проверь канал</button><button class="c" data-p="link">${S.chan.real ? '🔗 Сменить канал' : '🔗 Мой настоящий канал'}</button></div><button class="c" data-p="close">Свернуть ▾</button></div>`;
  else if (c.type === 'mychannel') { const n = (S.chan.pd[day()] || 0), dn = S.chan.done || {};
    const btn = t => `<button data-p="${t[0]}">${dn[t[0]] ? '✓ ' : ''}${t[2]}</button>`;
    kb = n >= 2 ? `<div class="kb"><div class="lb">Сегодня уже ${n} поста. Новый пост можно завтра 🙂</div><button class="c" data-p="close">Свернуть ▾</button></div>` : !S.chan.more
      ? `<div class="kb"><button class="c" data-p="write">✏️ Написать свой пост</button><div class="lb">Или выбери тему. Золотая девятка 🥇 Без нее подписчики не покупают</div><div class="row3" style="grid-template-columns:1fr 1fr">${TOPICS.filter(t => t[1]).map(btn).join('')}<button class="c" data-p="more">Еще 24 темы ›</button></div><button class="c" data-p="close">Свернуть ▾</button></div>`
      : `<div class="kb"><div class="lb">Темы для постов</div><div class="row3" style="grid-template-columns:1fr 1fr"><button class="c" data-p="more">‹ Золотая девятка</button>${TOPICS.filter(t => !t[1]).map(btn).join('')}</div><button class="c" data-p="close">Свернуть ▾</button></div>`; }
  else if (c.type === 'ads' && S.g) { if (S.ad && S.ad.st > 1 && !['tg', 'seed'].includes(S.ad.pl)) S.ad = {st: 0}; const a = S.ad || {st: 0};
    kb = !a.st ? `<div class="kb"><button class="c" data-a="start">🚀 Создать рекламу</button></div>` : a.st === 5 ? ''
      : a.st === 9 ? `<div class="kb"><div class="lb">Цель</div><button data-a="g0"><b>Заявки на мои услуги</b><br><small>Люди сразу пишут тебе в личку</small></button><button data-a="g1"><b>Подписчики в мой канал</b><br><small>Люди читают посты и потом покупают</small></button></div>`
      : a.st === 1 ? `<div class="kb"><div class="lb">Где показывать</div>${AD.pl.map((p, i) => `<button data-a="${i}"><b>${p[1]}</b><br><small>${p[2]}</small></button>`).join('')}</div>`
      : a.st === 2 ? `<div class="kb"><div class="lb">${a.pl === 'seed' ? 'Канал для поста' : 'Аудитория'}</div>${AD.aud[a.pl].map((x, i) => `<button data-a="${i}">${esc(x[0])}</button>`).join('')}</div>`
      : a.st === 3 ? `<div class="kb"><div class="lb">Бюджет. Баланс ${rub(S.money)}</div><div class="row3">${AD.b.map((x, i) => `<button data-a="${i}">${rub(x)}</button>`).join('')}</div></div>`
      : `<div class="kb"><div class="lb">Текст объявления для «${esc(a.aud[0])}»</div>${shuffleIdx(AD.cr.length, a).map(i => `<button data-a="${i}">${esc((a.goal === 'subs' ? AD.crs : AD.cr)[i][1])}</button>`).join('')}</div>`; }
  else if (c.pend && !busy) {
    const s = sit(c.pend.sid), opts = shuffle(s.answers);
    c._opts = opts;
    kb = `<div class="kb"><div class="lb">Черновики. Выбери или напиши свой ответ</div>${opts.map((a, k) => `<button data-o="${k}">${esc(fill(a.text, ex(c)))}</button>`).join('')}</div>`;
  }
  const canType = (c.type === 'client' && c.pend && !busy) || (c.type === 'mentor' && (!S.me || S.profAsk)) || (c.type === 'mychannel' && (S.chan.askLink || S.chan.writing));
  b.innerHTML = kb + `<div class="ibar"><div class="fld pillb"><button class="ib" id="emoB" aria-label="Эмодзи">${SV.smile}</button><textarea id="ta" rows="1" placeholder="${c.type === 'mentor' && !S.me ? 'Твое имя' : c.type === 'mentor' && S.profAsk ? 'Твое направление' : c.type === 'mychannel' && S.chan.askLink ? 't.me/имя_канала' : c.type === 'mychannel' && S.chan.writing ? 'Текст поста' : 'Сообщение'}" aria-label="Сообщение" ${canType ? '' : 'readonly'}></textarea><button class="ib" id="clipB" aria-label="Прикрепить">${SV.clip}</button></div><button class="mic" id="mic" aria-label="Отправить">${SV.mic}</button></div>`;
  $('emoB').onclick = emoPanel; $('clipB').onclick = clipMenu; if (replyTo) setReply(replyTo); setTimeout(downUpd, 50);
  $('ta').onclick = () => { if ($('ta').readOnly) toast(c.type === 'client' ? 'Клиент еще не ответил. Подожди или займись другими чатами' : c.type === 'mentor' || c.type === 'ads' ? 'Это бот. Пользуйся кнопками выше' : c.type === 'mychannel' ? 'Выбери, какой пост опубликовать' : ''); };
  pad();
  const ta = $('ta'), mic = $('mic');
  let chosen = null, typer;
  const setSend = on => { mic.innerHTML = on ? SV.send : SV.mic; mic.classList.toggle('go', on); };
  ta.oninput = () => { chosen = null; b.querySelectorAll('[data-o]').forEach(x => x.classList.remove('sel')); ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; setSend(ta.value.trim().length > (c.type === 'mentor' ? 1 : 2)); };
  b.querySelector('.kb')?.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.o != null) {
      b.querySelectorAll('[data-o]').forEach(y => y.classList.toggle('sel', y === x));
      chosen = c._opts[+x.dataset.o]; const full = fill(chosen.text, ex(c)); clearInterval(typer); let n = 0, st = Math.max(3, Math.ceil(full.length / 26));
      typer = setInterval(() => { n += st; ta.value = full.slice(0, n); ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; if (n >= full.length) clearInterval(typer); }, 20);
      setSend(true); return;
    }
    if (x.dataset.k != null) return packStep(+x.dataset.k);
    if (x.dataset.a != null) return adStep(x.dataset.a);
    if (x.dataset.p === 'write') { S.chan.writing = true; S.chan.kbOpen = false; dock(); return setTimeout(() => $('ta')?.focus(), 50); }
    if (x.dataset.p === 'nowrite') { S.chan.writing = false; return dock(); }
    if (x.dataset.p === 'open') { S.chan.kbOpen = true; return dock(); }
    if (x.dataset.p === 'menu') { S.chan.kbOpen = 'menu'; return dock(); }
    if (x.dataset.p === 'close') { S.chan.kbOpen = false; S.chan.more = false; return dock(); }
    if (x.dataset.p === 'bot') return openSimBot();
    if (x.dataset.p === 'fwd') return loadFromBot();
    if (x.dataset.p === 'link') { S.chan.askLink = !S.chan.askLink; S.chan.kbOpen = false; return dock(); }
    if (x.dataset.p === 'check') { S.chan.kbOpen = false; return checkChan(); }
    if (x.dataset.p === 'more') { S.chan.more = !S.chan.more; return dock(); }
    if (x.dataset.p) return post(x.dataset.p);
    bot(x.dataset.b);
  });
  mic.onclick = () => {
    if (!canType) return toast('Голосовые в симуляторе недоступны. Пиши текстом');
    if (c.type === 'mychannel') return S.chan.writing ? myPost(ta.value) : connectReal(ta.value);
    if (c.type === 'mentor') { const v = ta.value.trim().replace(/\s+/g, ' ').slice(0, S.me ? 60 : 30); if (v.length < 2) return toast(S.me ? 'Напиши свое направление' : 'Напиши имя'); return S.me ? setProf(v) : setName(v); }
    clearInterval(typer);
    if (chosen) return answer(c.id, chosen);
    const v = ta.value.trim(); if (v.length > 2) compare(c.id, v); else toast('Выбери черновик или напиши свой ответ');
  };
}
function compare(id, text) {
  const c = S.chats[id], s = sit(c.pend.sid), best = s.answers.find(a => a.is_best);
  say(id, [{k: 'out', t: text, read: true}]);
  busy = true;
  $('bottom').innerHTML = `<div class="kb"><div class="cmp"><b>Сильный ответ выглядел бы так</b>${esc(fill(s.example_answer || best.text, ex(c)))}</div>
    <div class="lb">Честно оцени, насколько твой ответ похож по смыслу</div><div class="row3"><button class="c" data-r="2">Похож</button><button class="c" data-r="1">Частично</button><button class="c" data-r="0">Другой</button></div></div>`;
  $('bottom').querySelector('.row3').onclick = e => {
    const r = e.target.closest('button'); if (!r) return;
    const others = s.answers.filter(a => !a.is_best).sort((x, y) => y.trust - x.trust);
    busy = false;
    answer(id, r.dataset.r === '2' ? best : r.dataset.r === '1' ? (s.answers.find(a => a.kind === 'shy') || others[0]) : others[others.length - 1], text);
  };
}

/* ---------- ход игры ---------- */
function startDialog(c, path, firstSit) {
  c.dlg = {path, seq: niche(c.niche).seq.slice(), i: 0};
  const n = niche(c.niche);
  say(c.id, [{k: 'sys', t: `${cap(fill(n.who))} · ${n.title}`}], {quiet: true});
  deliver(c.id, firstSit);
}
function deliver(id, forced) {
  const c = S.chats[id], d = c.dlg;
  const s = forced || pickSit(d.seq[d.i], d.i === 0 ? d.path : null, c.niche);
  c.pend = {sid: s.id, at: S.min, rt: Date.now()};
  const e = ex(c), list = [];
  if (d.i === 0 && s.context) list.push({k: 'sys', t: fill(s.context, e)});
  pushClient(list, s.client_message, e);
  if (s.sticker) list.push({k: 'st', t: stk(s.sticker)});
  say(id, list);
  if (open === id) { dockLite(); waitLive().then(() => open === id && !busy && dock()); }
}
function pushClient(list, raw, e) {
  fill(raw, e).split('||').map(x => x.trim()).filter(Boolean).forEach(p => list.push(p.startsWith('!') ? {k: 'sys', t: p.slice(1)} : {k: 'in', t: cap(p)}));
}
function single(id, s) {
  const c = S.chats[id]; c.pend = {sid: s.id, at: S.min, rt: Date.now(), single: true};
  const list = [{k: 'sys', t: fill(s.context, ex(c))}]; pushClient(list, s.client_message, ex(c)); if (s.sticker) list.push({k: 'st', t: stk(s.sticker)});
  say(id, list);
}
function newClientChat(path, extra = {}) {
  const id = 'c' + Date.now() + ri(10, 99), name = newName();
  return addChat({id, type: 'client', name, ava: U(rnd(g() === 'f' ? M.avf : M.avm)), friend: rnd(NAMES[g()].filter(x => x !== name)), niche: extra.niche || rnd(nichesG()).id, path, ...extra});
}
const EV = {
  unsub({n}) { if (!S.chan) return; S.chan.subs = Math.max(0, S.chan.subs - n); say('mych', [{k: 'sys', t: `${n} подписчиков отписались. В канале мало полезных постов`}], {quiet: true}); },
  ref() { if (S.done) return; const c = newClientChat('referral'); startDialog(c, 'referral', pickSit('open', 'referral')); },
  ads() { if (S.done) return; const c = newClientChat('ads'); startDialog(c, 'ads', pickSit('open', 'ads')); },
  sub() { if (S.done) return; if (S.chan) S.chan.leads = (S.chan.leads || 0) + 1; const c = newClientChat('sub'); startDialog(c, 'sub', pickSit('open', 'sub')); },
  pity() { if (S.done) return; const c = newClientChat('pity'); S.pityChat = c.id; single(c.id, pickSit('pity')); },
  stage({id}) { if (S.chats[id]) deliver(id); },
  close({id}) {
    const c = S.chats[id]; if (!c || !c.dlg || c.dlg.done !== 'closing') return;
    const amt = scale(c, 25000), D = S.daily[day() - 1] || (S.daily[day() - 1] = {m: 0, s: 0, l: 0});
    c.dlg.done = 'sale'; c.paid = amt; S.money += amt; S.sales++; D.m += amt; D.s++;
    say(id, [{k: 'in', t: rnd(['Подумали и решили попробовать с вами. Куда перевести?', 'Мы обсудили, давайте начнем. Пришлите реквизиты', `Я все взвесил${g() === 'f' ? 'а' : ''}, готовы начать. Как оплатить?`])}, {k: 'sys', t: `Оплата получена ✅ ${rub(amt)}`}]);
    if (open === id) flyCoins(Math.min(8, 2 + Math.round(amt / 5000)));
    if (S.sales >= 2 && !S.chan) setTimeout(unlockChan, 2500);
    afterSale(id);
  },
  cons({id, tag}) { const s = C.situations.find(x => x.slot === 'consequence' && x.trigger === tag); if (s && S.chats[id]) single(id, s); },
  trouble({id}) { if (!S.chats[id] || S.chats[id].pend) return; let s; for (let i = 0; i < 6 && (!s || s.id === 'hard_comments'); i++) s = pickSit('hard'); if (s.id !== 'hard_comments') single(id, s); },
  gm({d}) { say('mentor', [{k: 'sys', t: `День ${d}`}, {k: 'in', t: `Доброе утро ☀️ Силы восстановились до ${S.energy}%.`}], {quiet: true}); },
  morning() { if (S.done) return; if (S.ref) for (let i = 0; i < ri(1, 2); i++) schedule(S.min + ri(30, 600), 'ref'); if (S.chan) schedule(S.min + ri(60, 500), 'sub'); },
  nudge() { if (S.cold === 0) say('mentor', [{k: 'in', t: 'Пока никто не пишет? Так и бывает в начале 🙂 Нажми поиск сверху в списке чатов, найди каналы бизнесов и напиши владельцам. Посмотри их посты, чтобы понять, что у них не так.'}]); },
  help() { if (S.done || S.sales) return; say('mentor', [{k: 'in', t: `Вижу, что пока не получается продать 🤍 Я рассказал о тебе ${g() === 'f' ? 'одной знакомой, у нее' : 'одному знакомому, у него'} свой бизнес. Скоро напишет, постарайся не упустить.`}]); schedule(S.min + ri(30, 90), 'ref'); },
  tip() { say('mentor', [{k: 'in', t: rnd(['Совет дня. Отвечай быстро, особенно людям из рекламы. Первые минуты самые горячие 🔥', 'Совет дня. Перед ценой всегда покажи пользу. Цена без ценности почти всегда «дорого».', 'Совет дня. Помогать можно, но давай бесплатный материал, а не свое личное время 🤍'])}]); }
};
function afterSale(id) {
  if (Math.random() < .5) schedule(S.min + ri(1, 2) * 1440 + ri(-120, 240), 'trouble', {id});
  if (!S.ref) { S.ref = true; S.refLeft = 4; say('mentor', [{k: 'in', t: 'Первая продажа! МашаАллах 🎉 Довольные клиенты рассказывают знакомым. Скоро тебе начнут писать по рекомендации.'}]); schedule(S.min + ri(180, 420), 'ref'); }
  else if (S.refLeft > 0 && Math.random() < .6) { S.refLeft--; schedule(S.min + ri(240, 1440), 'ref'); }
}
async function answer(id, a, own) {
  const c = S.chats[id], s = sit(c.pend.sid), e = ex(c);
  busy = true; $('bottom').innerHTML = ''; dockLite();
  const t = fill(a.text, e);
  if (!own) {
    const q = t.match(/«([^»]+)»/);
    if (/^(Не писать|Не отвечать|Ответить|Написать|Удалить)/.test(t)) { say(id, [{k: 'sys', t: t.replace(/«[^»]+»/, '').trim()}]); if (q) say(id, [{k: 'out', t: q[1], read: true}]); }
    else say(id, [{k: 'out', t, read: false}]);
    beep(560);
  }
  await waitLive(); await sleep(600);
  const outs = c.msgs.filter(m => m.k === 'out'); if (outs.length) outs[outs.length - 1].read = true;
  if (open === id) renderChat(id);
  const ghost = a.is_best && s.slot === 'open' && c.dlg && !c.dlg.done && c.dlg.path === 'cold' && !s.client_message && Math.random() < .2;
  const rl = []; if (!ghost) pushClient(rl, a.reaction, e);
  if (a.sticker && !ghost) rl.push({k: 'st', t: stk(a.sticker)});
  const hasText = rl.some(m => m.k === 'in');
  const R = {confident: rnd(g() === 'f' ? ['❤️', '👍', '🔥'] : ['👍', '🤝', '🔥']), rescuer: '🙏', pushy: '😐', offended: '👎'}[a.kind];
  if (hasText && R && outs.length) outs[outs.length - 1].r = R;
  if (rl.length) { say(id, rl); await waitLive(); }
  if (open === id) renderChat(id);
  // статистика
  let amt = a.money < 0 && c.paid ? -c.paid : c.dlg ? scale(c, a.money) : a.money, failSale = false;
  if (amt > 0 && c.dlg && !c.dlg.done && ['open', 'niche', 'price', 'doubt', 'trust'].includes(s.slot) && Math.random() > (a.is_best ? (S.trust < 40 ? .9 : 1) : Math.max(.4, Math.min(.85, .45 + S.trust / 250)))) { failSale = true; amt = 0; }
  S.money += amt; S.trust = Math.max(0, Math.min(100, S.trust + a.trust)); S.energy = Math.min(100, S.energy + a.energy - 3);
  const D = S.daily[day() - 1] || (S.daily[day() - 1] = {m: 0, s: 0, l: 0}); D.m += amt;
  if (amt > 0) { S.sales++; D.s++; if (open === id) flyCoins(Math.min(8, 2 + Math.round(amt / 5000))); }
  if (amt > 0 && S.sales >= 2 && !S.chan) setTimeout(unlockChan, 2500);
  const stars = a.is_best ? 3 : (a.trust <= -15 || a.energy <= -20) ? 1 : 2;
  S.picks.push({sid: s.id, kind: a.kind, best: a.is_best, stars, own: own || null, text: fill(a.text, e), ex: e, fear: a.fear, energy: a.energy});
  const ch = [amt ? `Деньги ${amt > 0 ? '+' : '−'}${Math.abs(amt).toLocaleString('ru-RU')} ₽` : '', a.trust ? `Доверие ${a.trust > 0 ? '+' : ''}${a.trust}` : '', a.energy ? `Силы ${a.energy > 0 ? '+' : ''}${a.energy}` : ''].filter(Boolean).join(' · ');
  const best = s.answers.find(x => x.is_best);
  const fw = {k: 'fwd', s: stars, h: stars === 3 ? 'Сильный ответ' : stars === 1 ? 'Так клиента теряют' : 'Можно сильнее', ch, t: fill(a.feedback), b: !a.is_best && !own ? fill(best.text, e) : ''};
  await sleep(400); say(id, [fw]); S.chats.mentor.msgs.push({...fw, tm: now()});
  if (open === id) pinbar();
  // награды
  const got = [], give = k => { if (k && C.ach[k] && !S.ach.includes(k)) { S.ach.push(k); got.push(k); } };
  give(ACH_BY_TAG[a.tag]); if (s.slot === 'pity' && a.is_best) give('not_used'); if (amt > 0) give('first_sale'); if (S.sales >= 5) give('five_sales');
  await waitLive();
  for (const k of got) await award(k);
  // исход
  c.pend = null;
  const lostWords = /Ответа нет|вышел из чата|купил у другого|поищу кого|Тогда не надо|Всего доброго|Ну и пойду|(^|[^а-яё])удачи|так и не|затих|больше не писал|за беспокойство|(^|[^а-яё])не нужно/i;
  if (s.slot === 'pity') { if (a.tag === 'gave' || a.tag === 'boundary') schedule(S.min + 1440 * 2 - 120, 'cons', {id, tag: a.tag === 'gave' ? 'gave' : 'boundary'}); }
  else if (c.dlg && !c.dlg.done && ['open', 'niche', 'price', 'doubt', 'trust'].includes(s.slot)) {
    const d = c.dlg;
    if (failSale) {
      d.done = 'lost'; S.lost++; D.l++;
      say(id, [{k: 'sys', t: 'Через пару часов'}, {k: 'in', t: rnd(['Знаете, мы все таки решили пока подождать. Спасибо вам 🙏', 'Мы посоветовались и выбрали другого специалиста, извините', 'Сейчас не лучшее время по деньгам, вернусь позже'])}, {k: 'sys', t: 'Клиент не купил. Так бывает даже после хорошего разговора'}]);
    } else if (ghost) {
      d.done = 'lost'; say(id, [{k: 'sys', t: 'Сообщение прочитали, но не ответили. Так бывает, это не про тебя. Пиши следующим'}]);
    } else if (amt > 0 && a.mini && d.i + 1 < d.seq.length) {
      c.paid = (c.paid || 0) + amt; say(id, [{k: 'sys', t: `Оплата получена ✅ ${rub(amt)}. Клиент присматривается к большой услуге`}]); d.i++; schedule(S.min + ri(60, 240) * niche(c.niche).speed, 'stage', {id});
    } else if (amt > 0) {
      d.done = 'sale'; c.paid = (c.paid || 0) + amt; say(id, [{k: 'sys', t: `Оплата получена ✅ ${rub(amt)}`}]); afterSale(id);
    } else if (a.is_best && d.i + 1 >= d.seq.length) {
      d.done = 'closing'; schedule(S.min + ri(40, 180) * niche(c.niche).speed, 'close', {id});
    } else if (a.kind === 'rescuer' && amt === 0 && a.trust > 0 && a.exit !== true) {
      d.done = 'free'; say(id, [{k: 'sys', t: 'Договорились работать бесплатно. Денег не будет'}]);
    } else if (a.exit === true || (a.exit !== false && (a.trust <= -15 || a.kind === 'silent' || (a.kind === 'shy' && a.fear !== 'dengi') || lostWords.test(a.reaction)))) {
      d.done = 'lost'; S.lost++; D.l++; say(id, [{k: 'sys', t: 'Клиент ушел'}]);
    } else if (d.i + 1 < d.seq.length) { d.i++; schedule(S.min + ri(25, 90) * niche(c.niche).speed, 'stage', {id}); }
    else { d.done = 'lost'; S.lost++; D.l++; say(id, [{k: 'sys', t: 'Клиент сказал «я подумаю» и пропал'}]); }
  }
  if (S.money >= ADS_PRICE && !S.adsTold) { S.adsTold = true; say('ads', [{k: 'in', t: `Ваш баланс ${rub(S.money)}. Можно настроить рекламу в Телеграме и получать заявки от новых людей 🚀 Бюджет от ${rub(AD.b[0])}`}]); }
  await waitLive();
  busy = false;
  advance(20);
  if (open === id) { renderChat(id); dock(); }
}
const waitLive = async () => { while (live > 0) await sleep(120); };
function dockLite() { setTimeout(pad, 30); $('bottom').innerHTML = `<div class="ibar"><div class="fld pillb"><span class="ib">${SV.smile}</span><textarea rows="1" placeholder="Сообщение" readonly></textarea><span class="ib">${SV.clip}</span></div><button class="mic">${SV.mic}</button></div>`; }
function flyCoins(n) {
  const app = $('app').getBoundingClientRect(), t = $('pinbar').querySelector('.stats img')?.getBoundingClientRect(); if (!t) return;
  for (let k = 0; k < n; k++) {
    const im = document.createElement('img'); im.src = ic('coin'); im.className = 'coinfly'; im.alt = '';
    const x0 = app.width / 2 - 13 + ri(-70, 70), y0 = app.height * .6 + ri(0, 60); im.style.left = x0 + 'px'; im.style.top = y0 + 'px'; $('app').appendChild(im);
    setTimeout(() => { im.style.transform = `translate(${t.left - app.left - x0}px,${t.top - app.top - y0}px) scale(.6)`; im.style.opacity = '.2'; }, 40 + k * 90);
    setTimeout(() => im.remove(), 1100 + k * 90);
  }
  setTimeout(() => { beep(1320); $('pinbar').classList.remove('flash'); void $('pinbar').offsetWidth; $('pinbar').classList.add('flash'); }, 750);
}
function award(k) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'award';
    d.innerHTML = `<div><img src="${ic(C.ach[k][1])}" alt=""><b>${esc(fill(C.ach[k][0]))}</b><small>Новая награда</small></div>`;
    $('app').appendChild(d); beep(1046); buzz(30);
    const close = () => { d.remove(); res(); }; d.onclick = close; setTimeout(() => d.isConnected && close(), 1800);
  });
}

/* ---------- время ---------- */
function advance(mins, clock) {
  if (!S.g || S.done) return;
  if (S.rt && !clock) mins = 0;
  let cross = false;
  if (S.rt && mins > 0) { const end = (Math.floor(S.min / 1440) + 1) * 1440; if (S.min + mins >= end) { mins = end - 1 - S.min; cross = true; } }
  S.min += Math.max(0, mins);
  Object.values(S.chats).forEach(c => {
    if (S.rt && tod() < 9 * 60) return;
    if (c.type === 'client' && c.pend && c.pend.single && c.id !== open && S.min - c.pend.at > 480) {
      c.pend = null; S.trust = Math.max(0, S.trust - 5); say(c.id, [{k: 'sys', t: fill('Ты так и не ответил{pa}. Человек обиделся')}], {quiet: true});
    }
    if (c.type === 'client' && c.pend && !c.pend.single && c.id !== open && S.min - c.pend.at > 240) {
      const cold = !sit(c.pend.sid).client_message; c.pend = null; if (c.dlg && !c.dlg.done) { c.dlg.done = 'lost'; S.lost++; }
      S.trust = Math.max(0, S.trust - 5);
      say(c.id, [cold ? {k: 'sys', t: fill('Ты так и не написал{pa}. Канал нашел другого специалиста')} : {k: 'in', t: 'Видимо, вам не до меня. Я уже нашл' + (g() === 'f' ? 'а' : 'ел') + ' другого специалиста'}, {k: 'sys', t: 'Клиент не дождался ответа и ушел'}]);
    }
  });
  while (S.q.length && S.q[0].at <= S.min) { const e = S.q.shift(); EV[e.fn] && EV[e.fn](e.a); }
  if (S.rt ? (cross || S.energy <= 0) : (tod() >= 21 * 60 || S.energy <= 0)) endDay();
  save(); if (open) pinbar(); renderList();
}
function clockTick() {
  if (!S || !S.g || S.done || !S.rt || busy || live) return;
  for (let i = 0; i < 20 && !S.done; i++) { const t = realMin(); if (t <= S.min) break; advance(Math.min(t - S.min, 180), true); }
}
function skipTime() {
  if (!S.rt || S.done) return;
  const busyChat = Object.values(S.chats).find(c => c.pend);
  if (busyChat) return toast('Сначала ответь ' + busyChat.name + '. Клиент ждет');
  const nx = S.q.length ? S.q[0].at : (Math.floor(S.min / 1440) + 1) * 1440 + 9 * 60, tgt = Math.max(nx, S.min) - realMin();
  if (tgt > 0) S.skew = (S.skew || 0) + tgt + 1; clockTick(); toast('Время перемотано · ' + now());
}
function endDay() {
  const d = day(), D = S.daily[d - 1] || {m: 0, s: 0, l: 0}, tired = S.energy <= 0;
  if (tired) S.burn++;
  const todays = S.picks.slice(S._pk || 0); S._pk = S.picks.length;
  const bad = {}; todays.filter(p => !p.best).forEach(p => bad[p.kind] = (bad[p.kind] || 0) + 1);
  const worst = Object.keys(bad).sort((x, y) => bad[y] - bad[x])[0];
  const tip = {rescuer: 'Сегодня ты много отдавал{pa} бесплатно. Завтра попробуй давать материал, а не свое время.', shy: 'Сегодня часто уступал{pa}. Завтра называй цену спокойно и один раз.', pushy: 'Сегодня было много давления. Завтра больше вопросов и меньше уговоров.', silent: 'Сегодня ты часто молчал{pa}. Завтра отвечай быстро и договаривайся о следующем шаге.', offended: 'Сегодня было много обид. Завтра воспринимай вопросы клиента как просьбу объяснить.'}[worst] || 'Хороший день. Так держать 🤍';
  say('mentor', [{k: 'in', t: fill(`${tired ? 'Силы закончились, день пришлось закончить раньше 😮‍💨\n\n' : ''}День ${d} закончен 🌙\nЗаработано сегодня ${rub(D.m)}, продаж ${D.s}, потеряно клиентов ${D.l}.\nВсего ${rub(S.money)} из ${rub(GOAL)}.\n\n${tip}`)}]);
  if (d >= DAYS) { S.done = true; S.min = (d - 1) * 1440 + 21 * 60; say('mentor', [{k: 'in', t: `${S.me ? S.me.name + ', неделя' : 'Неделя'} закончилась! Нажми «Открыть итоги» внизу 👇`}]); save(); if (open === 'mentor') dock(); return; }
  S.min = S.rt && !tired ? d * 1440 : d * 1440 + 9 * 60; S.energy = Math.min(100, Math.max(S.energy, 0) + 45);
  if (S.sales === 0 && !S.helped && d >= 1) { S.helped = true; schedule(S.min + ri(60, 180), 'help'); }
  S.daily[d] = {m: 0, s: 0, l: 0};
  while (S.q.length && S.q[0].at <= S.min) { const e = S.q.shift(); EV[e.fn] && EV[e.fn](e.a); }
  if (S.rt) schedule(d * 1440 + 9 * 60, 'gm', {d: d + 1}); else say('mentor', [{k: 'sys', t: `День ${d + 1}`}, {k: 'in', t: `Доброе утро ☀️ Силы восстановились до ${S.energy}%.`}], {quiet: true});
  if (d + 1 === 3) schedule(S.min + ri(60, 300), 'tip');
  schedule(d * 1440 + 9 * 60 + 5, 'morning');
}
setInterval(clockTick, 5000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(clockTick, 300); });
setInterval(() => {
  if (!S || !S.g || S.done || busy || live || document.hidden || S.rt) return;
  const t = Date.now();
  if (Object.values(S.chats).some(c => c.pend && (c.id === open || !c.pend.rt || t - c.pend.rt < 60000))) return;
  advance(20);
}, 5000);

/* ---------- бот и каналы ---------- */

/* ---------- свой канал ---------- */
const TOPICS = [
  ['about', 1, 'О себе', 3, .15, 'Как я пришл{pa} в продвижение. Год назад я сам{pa} не понимал{pa}, почему у бизнесов нет заявок. Рассказываю свою историю и что могу дать вам бесплатно 👇'],
  ['product', 1, 'О продукте', 1, 0, 'У вас есть канал, но клиенты не пишут? Я делаю разбор и настраиваю продвижение так, чтобы заявки шли каждую неделю. Напишите мне в личку слово «разбор» 💌'],
  ['case', 1, 'Кейс', 3, .35, 'Кейс. Школа арабского написала мне с 12 заявками в месяц. Мы поменяли оформление и запустили рекламу, через месяц стало 47 заявок 🔥'],
  ['pain', 1, 'Острый вопрос', 2, .2, 'Вы публикуете посты каждый день, а в личку никто не пишет. Знакомо? Разбираю, почему так происходит и сколько денег это у вас забирает'],
  ['root', 1, 'От симптома к проблеме', 2, .15, 'Нет просмотров, нет заявок, нет продаж. Кажется, что это три разные проблемы. Но корень у них один, и я покажу какой'],
  ['tip', 1, 'Просто попробуй это', 2, .2, 'Сделайте прямо сейчас. Откройте описание канала и допишите в конце, куда писать, чтобы заказать. Это займет минуту и уже принесет заявки ✍️'],
  ['why', 1, 'Зачем результат?', 2, .15, 'Пока вы думаете «потом займусь продвижением», ваши клиенты покупают у тех, кто занялся уже сейчас. Рассказываю, что изменится, когда заявки пойдут сами'],
  ['objection', 1, 'Возражение', 3, .25, '«Реклама в Телеграме это слив денег». Я тоже так думал{pa}, пока не потерял{pa} свои первые 10 000 ₽. Объясняю, откуда этот страх и как его избежать'],
  ['notwork', 1, 'Это не работает', 2, .2, 'Взаимопиар с маленькими каналами больше не работает. Показываю, почему, и что делать вместо него'],
  ['child', 0, 'История из детства', 1, .1, 'В детстве у бабушки была лавка, и к ней шли все соседи. Только сейчас понимаю, что она умела то, чего не умеют многие бизнесы в Телеграме'],
  ['myths', 0, 'Разрушение мифов', 2, .15, '5 мифов о продвижении в Телеграме, в которые верят почти все владельцы бизнеса'],
  ['avatar', 0, 'История вашего клиента', 2, .15, 'Две школы открылись в один месяц. Одна сразу занялась каналом, другая ждала сентября. Угадайте, что было через полгода'],
  ['books', 0, 'Список книг', 1, .05, '3 книги, после которых я по-другому пишу посты 📚'],
  ['whatif', 0, 'Что будет, если...', 1, .1, 'Что будет, если еще год вести канал «как получится»'],
  ['qa', 0, 'Ответ на вопрос', 2, .2, 'Мне написали в личку: «Сколько нужно постов в неделю?» Отвечаю честно'],
  ['weak', 0, 'Моя слабость', 2, .1, 'Признаюсь, я долго боял{sya} писать первым. Вот что мне помогло'],
  ['humor', 0, 'Юмор', 1, .05, 'Клиент: «Сделайте рекламу, но бесплатно, зато я вас всем порекомендую» 😅'],
  ['news', 0, 'Новость проекта', 1, .1, 'Над чем я сейчас работаю. Показываю внутреннюю кухню запуска для магазина хиджабов'],
  ['event', 0, 'Яркое событие', 1, .05, 'День, когда я получил{pa} первую оплату за свою работу. Помню до сих пор'],
  ['whattodo', 0, 'Что делать, если...', 2, .15, 'Что делать, если реклама идет, а подписчики сразу отписываются'],
  ['ways', 0, '5 способов', 2, .15, '5 способов получить первых 100 подписчиков без большого бюджета'],
  ['badtips', 0, 'Вредные советы', 1, .1, 'Вредный совет. Никогда не пишите цены в канале, пусть клиенты сами догадываются 🙃'],
  ['why_me', 0, 'Почему у меня получилось', 2, .15, 'Почему у меня получилось выйти на стабильный доход. Без секретов'],
  ['patience', 0, 'Хочу всё и сразу', 1, .1, 'Хочу 1000 подписчиков за неделю. Разбираю, почему так не бывает и что делать вместо этого'],
  ['review', 0, 'Разбор полетов', 1, .1, 'Разбираю канал известного магазина. Что у них работает, а что можно сделать лучше'],
  ['common', 0, 'Что общего у...', 1, .1, 'Что общего у канала без закрепа и магазина без вывески?'],
  ['rules', 0, '3 правила', 2, .15, '3 правила канала, в котором покупают'],
  ['simple', 0, 'Из сложного в простое', 2, .15, 'Что такое CPM и почему вам важно это знать. Объясняю на примере базара'],
  ['local', 0, 'Близкая всем аналогия', 2, .15, 'Канал без рекламы как свекровь без новостей. Вроде всё есть, но никто не знает 😄'],
  ['save', 0, '3 совета, которые спасут', 2, .15, '3 совета, которые спасут вас от слива рекламного бюджета'],
  ['one', 0, 'Всего одно действие', 2, .15, 'Всего одно действие, которое увеличит заявки из вашего канала'],
  ['today', 0, 'Способы получить результат сегодня', 2, .15, '3 способа получить первую заявку уже сегодня'],
  ['mistakes', 0, 'Ошибки, из-за которых теряешь', 2, .2, '7 ошибок, из-за которых вы теряете клиентов в личке'],
];
const TP = Object.fromEntries(TOPICS.map(t => [t[0], t]));
const PACK = [
  ['Название канала', ['Мой канал ✨', 'Продвижение в Телеграме для мусульманских бизнесов', '{me} | маркетинг, продажи и жизнь'], 1, 'Название должно за 3 секунды объяснять, для кого канал и о чем.'],
  ['Кому ты помогаешь?', ['Всем, кому нужен маркетинг', 'Мусульманским школам и магазинам получать заявки', 'Экспертам зарабатывать больше'], 1, 'Узкая ниша и своя формулировка запоминаются. «Помогаю экспертам зарабатывать» пишут все.'],
  ['Описание канала', ['Привет! Здесь я делюсь мыслями и опытом 🤍', 'Помогаю школам и магазинам получать заявки из Телеграма. Забери бесплатный чек-лист по ссылке 👇', 'Маркетинг, таргет, SMM, дизайн, сайты, боты, консультации'], 1, 'В описании нужны боль клиента, результат и призыв.'],
  ['Аватарка', ['Красивый закат', 'Узнаваемый логотип', 'Без аватарки'], 1, 'Аватарка должна узнаваться в списке чатов. Закат есть у тысячи каналов.'],
  ['Закрепленный пост', ['Привет, меня зовут {me}, рад{pa} знакомству', 'Пост о себе и ссылка на бесплатный чек-лист', 'Прайс на все услуги'], 1, 'Закреп должен вести человека дальше, в воронку, а не просто здороваться или сразу продавать.'],
  ['Ссылка в шапке', ['Купить ведение со скидкой 50%', 'Бесплатный чек-лист «10 ошибок канала»', 'Без ссылки'], 1, 'Ссылка в шапке должна греть. Бесплатный продукт работает лучше, чем продажа в лоб.']
];
const PERSONAL = ['about', 'child', 'weak', 'event', 'why_me'], HOOK = ['pain', 'myths', 'whatif', 'notwork', 'mistakes', 'badtips'];
function packGood() { const p = S.chan.pack || {}; return PACK.filter((q, i) => p[i] === q[2]).length; }
function packStep(i) {
  const ch = S.chan, q = PACK[ch.pq], ok = i === q[2]; ch.pack = ch.pack || {}; ch.pack[ch.pq] = i;
  say('mych', [{k: 'out', t: q[0] + '\n' + fill(q[1][i].replace('{me}', S.me ? S.me.name : 'Я')), read: true}, {k: 'sys', t: ok ? 'Сильный выбор ✓' : 'Можно лучше. ' + q[3]}]);
  ch.pq++; if (ch.pq >= PACK.length) setTimeout(() => say('mych', [{k: 'sys', t: `Канал оформлен · ${packGood()} из ${PACK.length} сильных решений. Теперь публикуй посты`}]), 700);
  save(); dock();
}
function checkChan() {
  const ch = S.chan, p = ch.pack || {}, dn = ch.done || {}, has = k => !!dn[k], any = a => a.some(has), cnt = a => a.filter(has).length;
  const gold = TOPICS.filter(x => x[1] && x[0] !== 'product' && dn[x[0]]).length, days = Object.keys(ch.pd).length, posts = Object.values(dn).reduce((a, b) => a + b, 0), P = i => p[i] === PACK[i][2];
  const vr = ch.vr || 0;
  const B = [
    ['Упаковка', [['Закреп ведёт в воронку', P(4)], ['Название понятно за 3 секунды', P(0)], ['В описании есть боль, результат и призыв', P(2)], ['Аватарка узнаваемая', P(3)], ['Ссылка в шапке греет, а не продаёт в лоб', P(5)]]],
    ['Контент', [['Есть личное, экспертное и продающее', any(PERSONAL) && has('product') && posts - cnt(PERSONAL) - (dn.product || 0) > 0], ['Есть посты из золотой девятки', gold > 0], ['Тон живой, есть личные истории', cnt(PERSONAL) >= 2], ['Есть истории с деталями', any(['case', 'avatar'])], ['Заголовки цепляют с первой строки', any(HOOK)], ['Посты выходят системно', days >= 3]]],
    ['Вовлечённость', [['Просмотры 20–40% от подписчиков', vr >= .2], ['Комментарии живые', any(['qa', 'objection', 'humor'])], ['Понятно, что собирает реакции', posts >= 6], ['Люди пишут в личку сами', (ch.leads || 0) > 0]]],
    ['Продажи', [['Продающие посты есть', has('product')], ['Цена подаётся через ценность', ch.prodAfter >= 3], ['Кейсы с деталями', has('case')], ['Есть бесплатный продукт как точка входа', P(5) || has('tip')], ['Прогревы идут системно', gold >= 5]]],
    ['Позиционирование', [['За минуту понятно, кто ты и кому помогаешь', P(0) && P(1)], ['Есть уникальность', P(1)], ['Транслируется личность', any(['about', 'weak', 'event'])], ['Есть микродоказательства', any(['case', 'news', 'qa'])]]],
    ['Стратегия', [['Контент от холодного к горячему', ch.prodAfter >= 3], ['Есть воронка от бесплатного к основному', P(5) && has('product')], ['Канал бьёт в одну узкую нишу', P(1) && P(2)], ['Есть система, а не вдохновение', days >= 4 && posts >= 6], ['Личность и бренд главный актив', has('about') && any(['weak', 'event', 'why_me'])]]]
  ];
  const all = B.flatMap(b => b[1]), ok = all.filter(x => x[1]).length, pct = Math.round(ok / all.length * 100);
  const R = pct < 40 ? ['Канал теряет клиентов прямо сейчас', 'Минимум 3–5 мест, где люди уходят без покупки. Пройдись по красным пунктам по порядку.'] : pct < 75 ? ['База есть, но есть конкретные дыры', 'Канал работает, но не на полную. Начни с красных пунктов в упаковке и продажах.'] : ['Сильный канал, есть точки роста', 'Хорошая база. Теперь держи систему и пробуй новые темы из списка.'];
  const txt = `🔍 Проверь свой канал\n${ok} из ${all.length} · ${pct}%\n\n${R[0]}\n${R[1]}\n\n` + B.map(([n, it]) => `${n}\n` + it.map(([t, v]) => (v ? '✅ ' : '❌ ') + t).join('\n')).join('\n\n');
  say('mych', [{k: 'in', t: txt}]); save();
}
function unlockChan() {
  if (S.chan) return;
  S.chan = {subs: 140, warm: 0, pd: {}, pq: 0, pack: {}, leads: 0};
  addChat({id: 'mych', type: 'mychannel', name: 'Мой канал', ava: U('st_o_megaphone.webp')});
  say('mych', [{k: 'sys', t: 'Канал создан · 140 подписчиков'}], {quiet: true});
  say('mentor', [{k: 'in', t: fill('Машаллах, у тебя уже две продажи! 🎉 Пора завести свой канал. Я создал{pa} его за тебя, он в списке чатов.')}, {k: 'in', t: 'Сначала оформи его, а потом публикуй посты, и подписчики начнут писать тебе сами. Начни с золотой девятки. Это темы, без которых подписчики только читают, но не покупают. Пост о продукте ставь, когда люди уже тебя знают.'}]);
  save(); renderList();
}
function post(k) {
  const t = TP[k], ch = S.chan, d = day();
  if ((ch.pd[d] || 0) >= 2) return;
  if (S.energy < 12) return toast('Нет сил на пост. Отдохни до завтра 🙂');
  ch.pd[d] = (ch.pd[d] || 0) + 1; S.energy -= 8; ch.done = ch.done || {}; ch.done[k] = (ch.done[k] || 0) + 1;
  const pm = .6 + packGood() * .1, repeat = ch.done[k] > 1, grow = Math.round((ri(4, 14) + t[3] * 3) * (repeat ? .5 : 1) * pm); ch.subs += grow; ch.warm += repeat ? 1 : t[3];
  const pv = Math.round(ch.subs * (ch.vr = Math.min(.45, .08 + packGood() * .035 + Math.min(.12, Object.keys(ch.done).length * .01) + Math.random() * .05))), pid = ch.np = (ch.np || 0) + 1;
  say('mych', [{k: 'post', pid, ch: S.chats.mych.name, t: '«' + t[2] + '»\n' + fill(t[5]), v: pv, alb: [], re: fakeRe(t[2] + pid, pv)}]);
  planComments(pid, k === 'product');
  if (k === 'product' && ch.warm < 5) { const un = ri(2, 6); ch.subs = Math.max(0, ch.subs - un); setTimeout(() => toast(`−${un} отписались после продающего поста`), 2600); }
  const gold = TOPICS.filter(x => x[1] && x[0] !== 'product' && ch.done[x[0]]).length;
  let leads = 0;
  if (k === 'product' && ch.prodAfter == null) ch.prodAfter = gold;
  if (k === 'product') {
    if (ch.warm >= 5 && gold >= 3) { leads = ch.warm >= 10 ? 2 : 1; ch.warm = Math.max(0, ch.warm - 5); }
    else { const miss = TOPICS.filter(x => x[1] && x[0] !== 'product' && !ch.done[x[0]]).slice(0, 3).map(x => '«' + x[2] + '»').join(', ');
      setTimeout(() => say('mentor', [{k: 'in', t: `Пост о продукте вышел, но никто не написал 😔 Подписчики тебя еще не знают. Сначала опубликуй посты из золотой девятки, например ${miss}. Потом снова о продукте.`}]), 1500); }
  } else if (Math.random() < (t[4] * (repeat ? .5 : 1) + Math.min(.2, ch.warm * .015)) * pm) leads = 1;
  for (let i = 0; i < leads; i++) schedule(S.min + ri(60, 300) + i * 120, 'sub');
  if (gold === 8 && !ch.goldTold) { ch.goldTold = 1; setTimeout(() => say('mentor', [{k: 'in', t: 'Машаллах! Ты закрыл{pa} всю золотую девятку 🥇 Теперь подписчики тебя знают и доверяют. Самое время для поста о продукте.'}]), 1800); }
  setTimeout(() => toast(`+${grow} подписчиков · всего ${ch.subs}`), 900); ch.kbOpen = false; ch.more = false;
  save(); if (open === 'mych') dock();
}
function bot(b) {
  if (b === 'f' || b === 'm') {
    S.g = b; document.documentElement.classList.toggle('m', b === 'm');
    S.profAsk = true;
    say('mentor', [{k: 'out', t: b === 'f' ? 'Я сестра 🧕' : 'Я брат 🧔', read: true},
      {k: 'in', t: 'Какое у тебя направление? Напиши своими словами внизу. Например ведение каналов, таргет, тексты, монтаж роликов, сайты и боты, AI-контент.'}]);
    setTimeout(() => { if (open === 'mentor') dock(); }, 300); save(); return;
  }
  if (b === 'stat') return say('mentor', [{k: 'out', t: '📊 Как я иду?', read: true}, {k: 'in', t: `День ${day()} из ${DAYS}, ${now()}.\nЗаработано ${rub(S.money)} из ${rub(GOAL)}.\nПродаж ${S.sales}, потеряно клиентов ${S.lost}.\nДоверие ${S.trust}%, силы ${S.energy}%.\nСильных ответов ${S.picks.filter(p => p.best).length} из ${S.picks.length}.`}]);
  if (b === 'how') return say('mentor', [{k: 'out', t: '🔍 Где клиенты?', read: true}, {k: 'in', t: fill(`Сейчас у тебя открыто: поиск каналов${S.ref ? ', рекомендации' : ''}${S.adsOn ? ', реклама' : ''}.\n${!S.ref ? 'Рекомендации откроются после первой продажи.\n' : ''}${S.money < ADS_PRICE && !S.adsOn ? `Реклама откроется, когда заработаешь ${rub(ADS_PRICE)}.` : 'Можешь запустить рекламу в боте «Реклама».'}`)}]);
  if (b === 'end') return showResult();
  if (b === 'skip') return skipTime();
  if (b === 'res') return showResult();
  if (b === 'reset') {
    if (!S._resetAsk) { S._resetAsk = true; return say('mentor', [{k: 'in', t: 'Точно начать заново? Все чаты и деньги удалятся. Нажми «Начать заново» еще раз.'}]); }
    try { localStorage.removeItem(SAVE); } catch (e) {} fresh(); closeChat(); document.documentElement.classList.remove('m'); renderList(); return;
  }
  if (b === 'ads') return adStep('start');
  if (b === 'ads_old') {
    if (S.money < ADS_PRICE) return say('ads', [{k: 'out', t: '🚀 Запустить рекламу', read: true}, {k: 'in', t: `Недостаточно средств. Ваш баланс ${rub(S.money)}, нужно ${rub(ADS_PRICE)}.`}]);
    S.money -= ADS_PRICE; S.adsOn = true; (S.daily[day() - 1] || {}).m -= ADS_PRICE;
    say('ads', [{k: 'out', t: '🚀 Запустить рекламу', read: true}, {k: 'in', t: `Реклама запущена ✅ Списано ${rub(ADS_PRICE)}.\nЗаявки начнут приходить в ближайшие часы и завтра.`}]);
    [ri(40, 120), ri(180, 360), ri(1440 + 30, 1440 + 300)].forEach(m => schedule(S.min + m, 'ads'));
    pinbar();
  }
}
/* ---------- живые посты реальных каналов (только визуал) ---------- */
const LIVE_API = 'https://gihmmltajamjstqfcoin.supabase.co/functions/v1/tg-posts';
// только каналы с мусульманской аудиторией. [канал, показывать фото 1/0]
const REAL = {arabic: ['markaz_al_hidaya', 1], tajweed: ['tadjved', 1], fiqh: ['fiqhacademy', 1], sira: ['prorokmuhammad', 1], muslim_school: ['muslim_school_online', 1], kindergarten: ['young_muslim_center', 1], hafiz: ['maqraa_naim', 1],
  english: ['al_taj_school_man', 1], kids_online: ['adele_school', 1], marketplaces: ['islamzagamaev', 0], sales_mentor: ['dnevnikislamaa', 0], relations: ['islam_semua', 1], women_coach: ['sestram', 0], fitness: ['missmuslima', 0],
  hijabs: ['am1na_hijab', 0], abayas: ['bazovayaodejda', 0], atelier: ['munibaaru', 0], perfume: ['asiyabantik2', 1], books: ['mahmudiya', 1], honey: ['marbisano', 0],
  hajj: ['manasiktrevel', 1], halal_travel: ['visahijra', 1], hijama: ['lechenieposunneonlain', 0], catering: ['mamadu_pekarnya', 0], installment: ['muslimdesk', 0], invest: ['nurfinance', 1], charity: ['kolos_rahma', 1], mosque: ['islam4umma', 1]};
Object.assign(REAL, {ege: ['muslim_school_online', 1], china: ['islamzagamaev', 0], avito: ['dnevnikislamaa', 0], nutrition: ['missmuslima', 0], kamis: ['muslimdesk', 0], kids_clothes: ['bazovayaodejda', 0],
  cosmetics: ['asiyabantik2', 1], meat: ['mamadu_pekarnya', 0], wedding: ['islam_semua', 1], brows: ['sestram', 0], confectioner: ['mamadu_pekarnya', 0], freelance: ['dnevnikislamaa', 0], lawyer: ['muslimdesk', 0],
  driving: ['muslimdesk', 0], auto: ['muslimdesk', 0], cargo: ['islamzagamaev', 0], kids_center: ['young_muslim_center', 1], handmade: ['bazovayaodejda', 0], renovation: ['muslimdesk', 0], interior: ['muslimdesk', 0],
  furniture: ['muslimdesk', 0], resale: ['muslimdesk', 0], newbuild: ['muslimdesk', 0], rent: ['muslimdesk', 0], country: ['muslimdesk', 0], commercial: ['muslimdesk', 0]});
const HARAM = /алкогол|вино|вина\b|пиво|коньяк|водк|виски|свинин|бекон|казино|ставк[аи] на|букмекер|18\+|секс|интим|гороскоп|таро|эзотер|ипотек|кредит|займ|лотере|мухомор/i;
const LIVE = {};
try { const z = JSON.parse(localStorage.getItem('kp_live') || '{}'); Object.keys(z).forEach(k => { if (Date.now() - z[k].t < 2 * 3600e3) LIVE[k] = z[k].p; }); } catch (e) {}
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const canNet = () => /^https?:/.test(location.protocol);
function livePosts(d, nid, photos, own) {
  const out = []; let last = '';
  d.posts.filter(p => !HARAM.test(p.text)).slice(own ? -5 : -4).forEach(p => {
    const dt = new Date(p.date), lbl = isNaN(dt) ? '' : dt.getDate() + ' ' + MON[dt.getMonth()];
    if (lbl && lbl !== last) { out.push({k: 'sys', t: lbl}); last = lbl; }
    const ph = photos ? p.photos : [], t = p.text.length > 600 ? p.text.slice(0, 600) + '…' : p.text;
    out.push({k: 'post', rid: p.id, ch: own ? d.title : niche(nid).biz, fw: own ? '' : d.title, t: t || '📷', v: p.views || (own && S.chan ? Math.round(S.chan.subs * (.25 + Math.random() * .15)) : ''), tm: isNaN(dt) ? '' : String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0'),
      img: ph.length === 1 ? ph[0] : '', alb: ph.length > 1 ? ph : null, re: fakeRe(p.text, parseViews(p.views))});
  });
  return out;
}
const parseViews = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 300 : /K/i.test(v) ? n * 1000 : /M/i.test(v) ? n * 1e6 : n; };
function fakeRe(t, views) { const h = hash(String(t || 'x')), base = Math.max(3, Math.round(views * (.02 + (h % 7) / 200))); const e = ['👍', '❤️', '🔥', '🤲', '😍'], r = {}; [0, 1, 2].forEach(i => { const k = e[(h + i * 3) % e.length]; r[k] = (r[k] || 0) + Math.max(1, Math.round(base / (i + 1.4))); }); return r; }
function loadLive(nid, cb) {
  const r = REAL[nid]; if (!r || LIVE[nid] || !canNet()) return;
  LIVE[nid] = 'wait';
  fetch(LIVE_API + '?c=' + r[0]).then(x => x.json()).then(d => {
    if (!d || !d.posts || !d.posts.length) { LIVE[nid] = 'none'; cb && cb(); return; }
    LIVE[nid] = livePosts(d, nid, r[1]);
    try { const z = JSON.parse(localStorage.getItem('kp_live') || '{}'); z[nid] = {t: Date.now(), p: LIVE[nid]}; localStorage.setItem('kp_live', JSON.stringify(z)); } catch (e) {}
    cb && cb();
  }).catch(() => { LIVE[nid] = 'none'; cb && cb(); });
}
let prefetched = false;
function prefetchLive() { if (prefetched || !canNet()) return; prefetched = true; Object.keys(REAL).forEach((k, i) => setTimeout(() => loadLive(k), 400 + i * 250)); }

/* ---------- комментарии в своем канале ---------- */
const CMN = {f: ['Амина', 'Зарема', 'Патимат', 'Хадижат', 'Марьям', 'Сафия', 'Альфия', 'Лейла', 'Аиша', 'Мадина', 'Зульфия', 'Хава'], m: ['Ахмад', 'Ислам', 'Рустам', 'Магомед', 'Ильдар', 'Тимур', 'Шамиль', 'Адам', 'Юсуф', 'Карим', 'Салих', 'Мурад']};
const CMC = ['#e17076', '#7bc862', '#e5a64e', '#65aadd', '#a695e7', '#ee7aae', '#6ec9cb', '#faa774'];
const CM_GOOD = ['БаракаЛлаху фикум, очень полезно 🤍', 'Сохраню себе', 'Очень вовремя, как раз думаю об этом', 'Машаллах, прям про меня', 'Полезно, спасибо 🤍', '🔥🔥🔥', 'А можно подробнее про второй пункт?', 'Жду продолжения'];
const CM_Q = [['Сколько стоят ваши услуги?', 'price'], ['Вы берете клиентов из нашей ниши? У меня магазин', 'niche'], ['А можно с вами созвониться и обсудить мой канал?', 'call']];
const CM_TROLL = ['Опять реклама 🙄', 'Это все и так знают', 'А результаты где? Одни слова'];
const cmLabel = (pid, t) => { if (pid == null) { const n = 2 + hash(String(t || 'x')) % 40; return n + ' ' + plural(n, 'комментарий', 'комментария', 'комментариев'); } const n = ((S.chan && S.chan.cm && S.chan.cm[pid]) || []).length; return n ? n + ' ' + plural(n, 'комментарий', 'комментария', 'комментариев') : 'Прокомментировать'; };
const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d > 1 && d < 5 ? b : d === 1 ? a : c; };
function planComments(pid, prod) {
  const ch = S.chan; ch.cm = ch.cm || {}; ch.cm[pid] = ch.cm[pid] || [];
  const n = Math.min(6, 1 + Math.round(ch.subs / 120) + ri(0, 2));
  for (let i = 0; i < n; i++) {
    const r = Math.random(), kind = prod && i === 0 && ch.warm >= 3 ? 'q' : r < .16 + Math.min(.14, ch.warm * .01) ? 'q' : r < .24 ? 'troll' : 'good';
    schedule(S.min + ri(8, 90) + i * ri(15, 60), 'cmt', {pid, kind});
  }
}
EV.cmt = ({pid, kind}) => {
  if (!S.chan) return; const ch = S.chan, list = (ch.cm = ch.cm || {})[pid] = ch.cm[pid] || [];
  const nm = rnd(CMN[g() || 'f']), c = {n: nm, col: CMC[hash(String(nm)) % CMC.length], tm: now()};
  if (kind === 'q') { const q = rnd(CM_Q); c.t = q[0]; c.q = q[1]; } else if (kind === 'troll') { c.t = rnd(CM_TROLL); c.troll = 1; } else c.t = rnd(CM_GOOD);
  list.push(c); ch.cmNew = (ch.cmNew || 0) + 1;
  if (c.q || c.troll) { S.chats.mych.unread = (S.chats.mych.unread || 0) + 1; notify({id: 'mych', name: 'Комментарий в канале'}, {k: 'in', t: c.n + ': ' + c.t}); }
  if (open === 'mych') renderChat('mych'); if (cmOpen === pid) renderCm(); save(); renderList();
};
let cmOpen = null;
function openCm(pid) {
  cmOpen = +pid; const v = $('v-cm'); v.classList.remove('off'); $('v-chat').classList.add('under'); renderCm();
}
function closeCm() { cmOpen = null; $('v-cm').classList.add('off'); $('v-chat').classList.remove('under'); if (open === 'mych') renderChat('mych'); }
let cmSel = null;
function cmOpts(c) {
  const fk = g() === 'f' ? 'фики' : 'фика';
  if (c.troll) return [['Спасибо, что пишете честно 🤍 Здесь в основном польза, о своих услугах пишу редко', 3, 'Спокойный ответ без обиды. Остальные подписчики видят, что ты уверен' + (g() === 'f' ? 'а' : '') + ' в себе.'],
    ['Каждый имеет право на мнение', 2, 'Не грубо, но разговор повис. Лучше спокойно объяснить, что в канале в основном польза.'],
    ['Не нравится, можете отписаться', 1, 'Грубость в комментариях видят все. Так уходят не только критики, но и тихие читатели.']];
  if (c.q) return [[c.q === 'price' ? fill('Написал{pa} вам в личку 🤍 Там удобнее рассказать, что входит') : fill('Да, с радостью! Написал{pa} вам в личку, обсудим 🤍'), 3, 'Ты перевел' + (g() === 'f' ? 'а' : '') + ' в личку. Там можно спокойно узнать задачу и только потом назвать цену.'],
    [c.q === 'price' ? 'Зависит от задачи. Напишите в личку, расскажу' : 'Да, пишите в личку', 2, 'Неплохо, но человеку снова нужно делать шаг. Сильнее написать первым самому.'],
    [c.q === 'price' ? 'Цена от 20 000 ₽, пишите' : 'Да, берем всех. Пишите в лс', 1, c.q === 'price' ? 'Цена в комментариях без ценности пугает. Человек видит сумму и уходит молча.' : '«Берем всех» звучит как конвейер. Лучше пригласить в личку и узнать нишу.']];
  if (/подробнее|продолжени/i.test(c.t)) return [['Конечно! Ин ша Аллах завтра выйдет отдельный пост об этом 🤍 А что именно интересно?', 3, 'Ты пообещал' + (g() === 'f' ? 'а' : '') + ' продолжение и спросил' + (g() === 'f' ? 'а' : '') + ', что важно. Так рождаются темы для постов, которые ждут.'],
    ['Все есть в посте', 1, 'Человек проявил интерес, а получил отказ. В следующий раз он промолчит.'],
    ['Хорошо, напишу', 2, 'Нормально, но можно теплее и спросить, что именно интересно.']];
  return [[`БаракаЛлаху ${fk} 🤍 А что из этого вам ближе всего?`, 3, 'Вопрос в ответ продолжает разговор. Живые комментарии поднимают охват поста.'],
    ['Спасибо 🤍', 2, 'Вежливо, но разговор закончился. Задай вопрос, и человек ответит.'],
    ['👍', 1, 'Подписчик старался и написал, а получил значок. Ответь словами, тепло.']];
}
function cmReply(c, text, stars, fb, best) {
  const ch = S.chan; c.ans = text;
  if (c.troll && stars === 1) { const lost = ri(3, 8); ch.subs = Math.max(0, ch.subs - lost); S.trust = Math.max(0, S.trust - 3); toast(`−${lost} подписчиков`); }
  if (c.q && (stars === 3 || /личк|лс\b/i.test(text))) { schedule(S.min + ri(5, 30), 'sub'); toast('Человек ждет тебя в личке 🔥'); }
  if (stars === 3) S.trust = Math.min(100, S.trust + 1);
  say('mentor', [{k: 'fwd', s: stars, h: stars === 3 ? 'Сильный ответ' : stars === 1 ? 'Так подписчиков теряют' : 'Можно сильнее', ch: 'Комментарий в канале: «' + c.t.slice(0, 50) + '»', t: fb, b: stars === 3 ? '' : best}], {quiet: true});
  cmSel = null; advance(5); save(); renderCm(); renderList();
}
function renderCm() {
  const ch = S.chan, list = (ch.cm && ch.cm[cmOpen]) || [], p = S.chats.mych.msgs.find(m => m.pid === cmOpen);
  if (cmSel == null || !list[cmSel] || list[cmSel].ans) { cmSel = list.findIndex(c => !c.ans && (c.q || c.troll)); if (cmSel < 0) cmSel = list.findIndex(c => !c.ans); if (cmSel < 0) cmSel = null; }
  $('cmTitle').textContent = list.length ? list.length + ' ' + plural(list.length, 'комментарий', 'комментария', 'комментариев') : 'Комментарии';
  $('cmMsgs').innerHTML = (p ? bubble({...p, pid: null}, true) : '') + '<div class="sys">Начало обсуждения</div>' +
    (list.map((c, i) => `<div class="cmrow${i === cmSel ? ' sel' : ''}"><span class="cav" style="background:${c.col}">${esc(c.n[0])}</span><div class="msg in tl"><b class="cn" style="color:${c.col}">${esc(c.n)}</b>${esc(c.t)}<span class="tm">${c.tm}</span></div></div>` +
      (c.ans ? `<div class="msg out tl"><div class="rq" style="border-color:${c.col}"><b style="color:${c.col}">${esc(c.n)}</b>${esc(c.t.slice(0, 40))}</div>${esc(c.ans)}<span class="tm">${c.tm}</span></div>` : `<button class="cmans" data-r="${i}">${i === cmSel ? 'Отвечаешь' : 'Ответить'}</button>`)).join('') || '<div class="sys">Пока нет комментариев</div>');
  $('cmMsgs').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { cmSel = +b.dataset.r; renderCm(); });
  const c = cmSel != null ? list[cmSel] : null;
  if (c) {
    const o = shuffle(cmOpts(c)), best = cmOpts(c)[0][0];
    $('cmBot').innerHTML = `<div class="kb"><div class="lb">Ответ для ${esc(c.n)}. Выбери или напиши свой</div>${o.map((x, k) => `<button data-c="${k}">${esc(x[0])}</button>`).join('')}</div>
      <div class="ibar"><div class="fld pillb"><textarea id="cmTa" rows="1" placeholder="Свой ответ"></textarea></div><button class="mic go" id="cmSend">${SV.send}</button></div>`;
    $('cmBot').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const x = o[+b.dataset.c]; cmReply(c, x[0], x[1], x[2], best); });
    $('cmSend').onclick = () => { const v = $('cmTa').value.trim(); if (v.length < 2) return toast('Напиши ответ или выбери вариант'); cmReply(c, v, 2, 'Свой ответ засчитан 👍 Сравни с сильным вариантом и возьми из него то, чего не хватает.', best); };
  } else $('cmBot').innerHTML = `<div class="kb"><div class="lb">${list.length ? 'На все комментарии есть ответы. Новые появятся сами' : 'Комментарии появятся, когда подписчики прочитают пост'}</div></div>`;
  setTimeout(() => { $('cmMsgs').style.paddingBottom = ($('cmBot').offsetHeight + 14) + 'px'; $('cmMsgs').scrollTop = 1e6; }, 30);
}

/* ---------- подключить свой реальный канал ---------- */
const SIM_API = 'https://gihmmltajamjstqfcoin.supabase.co/functions/v1/sim-bot';
function putRealPosts(d, src) {
  const ch = S.chan, c = S.chats.mych;
  c.msgs = c.msgs.filter(m => !m.real && !m.realSys);
  ch.real = {...src, title: d.title}; c.name = d.title; if (d.avatar) c.ava = d.avatar; ch.askLink = false;
  const posts = livePosts(d, null, 1, true);
  say('mych', [{k: 'sys', realSys: 1, t: 'Подключен твой канал. Это черновик, в Телеграме ничего не меняется'}, ...posts.map(p => { if (p.k === 'post') { p.pid = ch.np = (ch.np || 0) + 1; p.real = 1; } else p.realSys = 1; return p; })], {quiet: true});
  posts.filter(p => p.pid).forEach(p => planComments(p.pid, false));
  $('cName').textContent = c.name; $('cAva').src = c.ava; $('cStatus').textContent = status(c); renderChat('mych'); dock(); save(); renderList();
}
function loadFromBot() {
  const init = TG && TG.initData;
  if (!init || !canNet()) return toast('Это работает, когда игра открыта в Телеграме');
  toast('Загружаю посты из бота…');
  fetch(SIM_API + '?posts=1', {headers: {'x-init-data': init}}).then(x => x.json()).then(d => {
    if (!d || d.error) return toast('Не получилось. Открой игру заново из бота');
    if (!d.posts || !d.posts.length) return toast('В боте пока нет постов. Перешли туда 3–5 постов из своего канала');
    putRealPosts(d, {bot: 1});
  }).catch(() => toast('Не получилось загрузить. Попробуй позже'));
}
function openSimBot() { try { TG && TG.openTelegramLink ? TG.openTelegramLink('https://t.me/simulator_prodazh_bot') : window.open('https://t.me/simulator_prodazh_bot'); } catch (e) {} }
function connectReal(v) {
  const u = v.trim().replace(/^@|^https?:\/\/t\.me\/(s\/)?/i, '').split(/[/?]/)[0];
  if (!/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(u)) return toast('Пришли ссылку вида t.me/имя_канала');
  if (!canNet()) return toast('Подключение работает в Телеграме');
  toast('Загружаю канал…');
  fetch(LIVE_API + '?c=' + u).then(x => x.json()).then(d => {
    if (!d || !d.posts) return toast('Канал не найден. Он должен быть открытым');
    const sb = parseViews(d.subs || '0'); if (sb) S.chan.subs = Math.max(S.chan.subs, Math.round(sb));
    putRealPosts(d, {u});
  }).catch(() => toast('Не получилось загрузить. Попробуй позже'));
}
function refreshReal() {
  const ch = S.chan; if (!ch || !ch.real || !ch.real.u || !canNet() || ch._rf) return; ch._rf = 1;
  fetch(LIVE_API + '?c=' + ch.real.u).then(x => x.json()).then(d => { const map = {}; (d.posts || []).forEach(p => map[p.id] = p.photos);
    S.chats.mych.msgs.forEach(m => { if (m.rid && map[m.rid]) { const ph = map[m.rid]; m.img = ph.length === 1 ? ph[0] : ''; m.alb = ph.length > 1 ? ph : null; } }); if (d.avatar) S.chats.mych.ava = d.avatar; if (open === 'mych') renderChat('mych'); }).catch(() => {});
}


/* ---------- ответ, меню по долгому нажатию, кнопка вниз ---------- */
let replyTo = null, downN = 0;
const canReply = () => { const c = open && S.chats[open]; return c && (c.type === 'client' || c.type === 'mentor'); };
function setReply(r) {
  replyTo = r; let bar = $('rbar');
  if (!r) { bar && bar.remove(); setTimeout(pad, 10); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'rbar'; bar.className = 'rbar'; $('bottom').prepend(bar); }
  bar.innerHTML = `<i></i><div><b>Ответ ${esc(r.n)}</b><span>${esc(r.t)}</span></div><button aria-label="Отменить">✕</button>`;
  bar.querySelector('button').onclick = () => setReply(null); setTimeout(pad, 10);
}
function replyFrom(el) {
  const c = S.chats[open], m = c && c.msgs[+el.dataset.mi]; if (!m) return;
  setReply({n: m.k === 'out' ? 'себе' : c.name, t: m.t.replace(/\s+/g, ' ').slice(0, 70)});
  if (!c.pend) toast('Ответить можно, когда клиент ждет твоего сообщения');
}
function ctxMenu(el, x, y) {
  const c = S.chats[open], m = c && c.msgs[+el.dataset.mi]; if (!m) return;
  document.querySelector('.cmenu')?.remove();
  const d = document.createElement('div'); d.className = 'cmenu';
  d.innerHTML = `<div class="cbg"></div><div class="cbox" style="top:${Math.min(y, innerHeight - 230)}px"><div class="crx">${(g() === 'f' ? ['👍', '❤️', '🔥', '🙏', '😁', '🤝'] : ['👍', '🔥', '🙏', '😁', '🤝', '💪']).map(e => `<button data-e="${e}">${e}</button>`).join('')}</div>
    <button data-a="r">↩️ Ответить</button><button data-a="c">📋 Копировать</button></div>`;
  $('app').appendChild(d); buzz(20);
  d.onclick = e => { const b = e.target.closest('button');
    if (b && b.dataset.e) { m.r = m.r === b.dataset.e ? '' : b.dataset.e; save(); renderChat(open); if (m.k === 'in' && b.dataset.e && c.type === 'client') { S.trust = Math.min(100, S.trust + 1); } }
    if (b && b.dataset.a === 'r') replyFrom(el);
    if (b && b.dataset.a === 'c') { try { navigator.clipboard.writeText(m.t); toast('Скопировано'); } catch (er) {} }
    d.remove(); };
}
function longPress() {
  const box = $('msgs'); let t = null, sx = 0, sy = 0;
  const start = (e, x, y) => { const el = e.target.closest('.msg.in, .msg.out'); if (!el || !canReply()) return; sx = x; sy = y; t = setTimeout(() => { t = null; ctxMenu(el, x, y); }, 480); };
  const stop = () => { clearTimeout(t); t = null; };
  box.addEventListener('touchstart', e => start(e, e.touches[0].clientX, e.touches[0].clientY), {passive: true});
  box.addEventListener('touchmove', e => { if (t && (Math.abs(e.touches[0].clientX - sx) > 8 || Math.abs(e.touches[0].clientY - sy) > 8)) stop(); }, {passive: true});
  box.addEventListener('touchend', stop); box.addEventListener('mousedown', e => start(e, e.clientX, e.clientY)); box.addEventListener('mouseup', stop);
  box.addEventListener('contextmenu', e => { const el = e.target.closest('.msg.in, .msg.out'); if (el && canReply()) { e.preventDefault(); ctxMenu(el, e.clientX, e.clientY); } });
  box.addEventListener('scroll', downUpd, {passive: true});
  const db = document.createElement('button'); db.id = 'downB'; db.className = 'downb'; db.setAttribute('aria-label', 'Вниз');
  db.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg><span></span>';
  db.onclick = () => { box.scrollTo({top: 1e6, behavior: 'smooth'}); downN = 0; downUpd(); };
  $('v-chat').appendChild(db);
}
function downUpd() {
  const box = $('msgs'), b = $('downB'); if (!b) return;
  const far = box.scrollHeight - box.scrollTop - box.clientHeight > 260;
  if (!far) downN = 0;
  b.classList.toggle('on', far); b.querySelector('span').textContent = downN ? downN : '';
  b.style.bottom = (($('bottom').offsetHeight || 60) + 12) + 'px';
}

/* ---------- уведомления от бота, когда игра свернута ---------- */
function realTs(at) { return S.d0 + (at - (S.skew || 0)) * 60000; }
function notifySched(clear) {
  try {
    if (!S || !S.rt || !S.g || S.done || !TG || !TG.initData || !canNet()) return;
    let items = [];
    if (!clear) {
      const T = {ads: () => '📣 Новая заявка с рекламы. Ответь, пока человек горячий', ref: () => '🤝 Тебе написали по рекомендации', sub: () => '💬 Подписчик твоего канала написал тебе в личку',
        pity: () => '💬 Тебе написал знакомый', help: () => '💬 Наставник прислал сообщение', gm: () => '☀️ Новый день в симуляторе. Клиенты уже просыпаются',
        stage: a => S.chats[a.id] ? `💬 ${S.chats[a.id].name}: новое сообщение` : '', trouble: a => S.chats[a.id] ? `⚠️ ${S.chats[a.id].name} написал${g() === 'f' ? 'а' : ''} тебе, похоже, что-то случилось` : '',
        cons: a => S.chats[a.id] ? `💬 ${S.chats[a.id].name} снова написал${g() === 'f' ? 'а' : ''}` : '', cmt: a => a.kind === 'q' || a.kind === 'troll' ? '💭 Новый комментарий под твоим постом' : ''};
      S.q.forEach(e => { const f = T[e.fn]; const t = f && f(e.a || {}); if (t) items.push({at: realTs(e.at), t}); });
      Object.values(S.chats).forEach(c => { if (c.type === 'client' && c.pend && !c.pend.single) {
        items.push({at: Date.now() + 60 * 60000, t: `⏳ ${c.name} ждет твоего ответа`});
        items.push({at: realTs(c.pend.at + 200), t: `⚠️ ${c.name} скоро уйдет к другому специалисту, если не ответить`}); } });
      items.sort((a, b) => a.at - b.at);
      items = items.filter((x, i) => x.at > Date.now() && (!i || x.at - items[i - 1].at > 5 * 60000 || x.t !== items[i - 1].t)).slice(0, 15);
    }
    fetch(SIM_API + '?sched=1', {method: 'POST', keepalive: true, headers: {'content-type': 'text/plain'}, body: JSON.stringify({init: TG.initData, items})}).catch(() => {});
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => notifySched(!document.hidden));
addEventListener('pagehide', () => notifySched(false));

/* ---------- свой текст поста ---------- */
function myPost(text) {
  const ch = S.chan, d = day(); text = text.trim();
  if (text.length < 60) return toast('Пост слишком короткий. Напиши хотя бы пару предложений');
  if ((ch.pd[d] || 0) >= 2) return toast('Сегодня уже 2 поста. Новый можно завтра');
  if (S.energy < 12) return toast('Нет сил на пост. Отдохни до завтра 🙂');
  ch.pd[d] = (ch.pd[d] || 0) + 1; S.energy -= 10; ch.writing = false; ch.kbOpen = false;
  const ok = [], miss = [];
  (text.length >= 250 ? ok : miss).push(text.length >= 250 ? 'достаточно текста, чтобы раскрыть мысль' : 'пост короткий, раскрой мысль подробнее');
  (/\?/.test(text) ? ok : miss).push(/\?/.test(text) ? 'есть вопрос к читателю' : 'нет вопроса к читателю, задай его в начале или в конце');
  const cta = /пиши|напиши|в личк|в лс|комментар|ставьте|жду|запис|слово/i.test(text);
  (cta ? ok : miss).push(cta ? 'есть призыв к действию' : 'нет призыва. Скажи, что сделать: написать в личку, поставить реакцию, оставить слово в комментариях');
  const par = /\n\s*\n/.test(text) || text.split('\n').length > 2;
  (par ? ok : miss).push(par ? 'текст разбит на абзацы, легко читать' : 'сплошной текст тяжело читать, раздели на абзацы');
  const score = ok.length, stars = score >= 4 ? 3 : score >= 2 ? 2 : 1;
  const pv = Math.round(ch.subs * (.2 + score * .05)), pid = ch.np = (ch.np || 0) + 1;
  say('mych', [{k: 'post', pid, ch: S.chats.mych.name, t: text, v: pv, alb: [], re: fakeRe(text, pv)}]);
  const grow = Math.round(ri(3, 10) * (.5 + score * .3)); ch.subs += grow; ch.warm += score >= 3 ? 2 : 1; ch.own = (ch.own || 0) + 1;
  planComments(pid, false); if (Math.random() < score * .08) schedule(S.min + ri(60, 300), 'sub');
  setTimeout(() => say('mentor', [{k: 'fwd', s: stars, h: stars === 3 ? 'Сильный пост' : stars === 1 ? 'Пост пока слабый' : 'Хороший пост, можно сильнее', ch: 'Твой пост в канале', t: (ok.length ? '✅ ' + ok.join('\n✅ ') : '') + (miss.length ? '\n\n✍️ ' + miss.join('\n✍️ ') : ''), b: ''}], {quiet: true}), 1500);
  setTimeout(() => toast(`+${grow} подписчиков · разбор поста у наставника`), 900);
  save(); dock();
}

/* ---------- реклама: настройка как в Telegram Ads ---------- */
// аудитории: [название, ключ текста]. Тексты по правилам Telegram Ads: до 160 знаков, 1 эмодзи максимум, без «ты», без призывов «жми», без капса, гарантий и обещаний дохода
const AD = {
  pl: [['tg', 'Telegram Ads в каналах', 'Объявление показывается внизу постов в выбранных каналах'], ['seed', 'Посев у блогера', 'Пост в канале, где уже сидит нужная аудитория']],
  aud: {tg: [['Каналы исламских школ и курсов', 'edu'], ['Каналы магазинов хиджабов и абай', 'shop'], ['Каналы мусульманских экспертов и наставников', 'exp']],
        seed: [['Канал о бизнесе для мусульманок и мусульман', 'exp'], ['Канал для владельцев исламских школ', 'edu'], ['Канал селлеров исламской одежды', 'shop']]},
  cr: [
    ['edu', 'Набор в группы застрял после пробного урока? Причина часто в канале школы, а не в цене. Бесплатный разбор канала для исламских школ'],
    ['shop', 'Абаи и хиджабы лежат на складе, а в канале только лайки? Покупать мешает оформление. Бесплатный разбор канала для мусульманских магазинов'],
    ['exp', 'Полезные посты есть, а заявок в личке нет? Три ошибки в канале эксперта мешают продажам. Бесплатный разбор канала для мусульманских экспертов'],
    ['caps', '🔥ЗАРАБОТАЙТЕ 1 000 000 С ТЕЛЕГРАМОМ!!! ГАРАНТИЯ РЕЗУЛЬТАТА🔥'],
    ['imp', 'Жми на кнопку и подписывайся на мой канал! Там все про продвижение'],
    ['vague', 'SMM специалист. Веду каналы для всех ниш недорого']
  ],
  why: {
    caps: 'Модерация отклонила. Капс, два эмодзи, обещание дохода и слово «гарантия». В Telegram Ads такое не пропускают никогда.',
    imp: 'Модерация отклонила. Обращение на «ты» и призыв «жми, подписывайся» запрещены. Объявление должно звучать спокойно, как обычный текст.',
    vague: 'Такой текст не зацепит никого. Нет боли, непонятно для кого и что человек получит. «Для всех ниш» значит ни для кого.'
  },
  crs: [
    ['edu', 'Канал о том, как исламским школам набирать группы через Телеграм. Разборы каналов школ и рабочие связки рекламы'],
    ['shop', 'Как мусульманским магазинам одежды продавать в Телеграме без скидок и демпинга. Разборы каналов и примеры постов'],
    ['exp', 'Канал о продажах для мусульманских экспертов. Как вести канал, чтобы читатели становились клиентами'],
    ['caps', '🔥ПОДПИШИСЬ И УЗНАЙ СЕКРЕТ ПРОДАЖ!!! ТОЛЬКО СЕГОДНЯ🔥'],
    ['imp', 'Жми и подписывайся на мой канал, там все про продвижение!'],
    ['vague', 'Канал про маркетинг и продвижение. Много полезного']
  ],
  b: [5000, 10000, 20000]
};
const shuffleIdx = (n, a) => a.ord && a.ord.length === n ? a.ord : (a.ord = [...Array(n).keys()].sort(() => Math.random() - .5));
const adMent = t => say('ads', [{k: 'in', t: '🧑‍🏫 ' + t}]);
function adStep(k) { const r = adStep0(k); if (open === 'ads') dock(); return r; }
function adStep0(k) {
  if (S.ad && S.ad.st && !['tg', 'seed'].includes(S.ad.pl) && S.ad.st > 1) S.ad = {st: 0};
  const a = S.ad = S.ad || {st: 0}, out = t => ({k: 'out', t, read: true});
  if (k === 'start') { a.ord = null; a.goal = 'leads';
    if (S.money < AD.b[0]) return say('ads', [out('🚀 Создать рекламу'), {k: 'in', t: `Минимальный бюджет ${rub(AD.b[0])}. Сейчас на балансе ${rub(S.money)}.`}]);
    if (S.chan) { a.st = 9; return say('ads', [out('🚀 Создать рекламу'), {k: 'in', t: 'Какая цель рекламы?'}]); }
    a.st = 1; return say('ads', [out('🚀 Создать рекламу'), {k: 'in', t: 'Шаг 1 из 4. Где показывать рекламу?'}]); }
  if (a.st === 9) { a.goal = k === 'g1' ? 'subs' : 'leads'; a.st = 1; return say('ads', [out(a.goal === 'subs' ? 'Подписчики в мой канал' : 'Заявки на мои услуги'), {k: 'in', t: 'Шаг 1 из 4. Где показывать рекламу?'}]); }
  if (a.st === 1) { a.pl = AD.pl[+k][0]; a.st = 2; return say('ads', [out(AD.pl[+k][1]), {k: 'in', t: a.pl === 'seed' ? 'Шаг 2 из 4. В каком канале выйти?' : 'Шаг 2 из 4. В каких каналах показывать? Реклама работает там, где уже сидят твои клиенты.'}]); }
  if (a.st === 2) { a.aud = AD.aud[a.pl][+k]; a.st = a.pl === 'seed' ? 4 : 3; if (a.pl === 'seed') a.b = 6000;
    return say('ads', [out(a.aud[0]), {k: 'in', t: a.pl === 'seed' ? `Пост стоит ${rub(6000)}. Шаг 4 из 4. Какой текст отправить админу?` : 'Шаг 3 из 4. Какой бюджет?'}]); }
  if (a.st === 3) { const b = AD.b[+k]; if (S.money < b) return toast(`Не хватает денег. Баланс ${rub(S.money)}`); a.b = b; a.st = 4; return say('ads', [out(rub(b)), {k: 'in', t: 'Шаг 4 из 4. Выбери текст объявления. Картинки нет, работает только текст. До 160 знаков.'}]); }
  if (a.st === 4) {
    const CR = a.goal === 'subs' ? AD.crs : AD.cr, cr = CR[+k], key = cr[0];
    if (a.pl === 'seed' && S.money < a.b) return toast(`Не хватает денег. Нужно ${rub(a.b)}`);
    say('ads', [out(cr[1]), {k: 'in', t: a.pl === 'seed' ? 'Отправлено админу канала…' : 'Объявление на модерации ⏳'}]); a.st = 5;
    setTimeout(() => {
      const back = () => { a.st = 4; save(); setTimeout(() => open === 'ads' && dock(), 100); };
      if (key === 'caps' || key === 'imp') { say('ads', [{k: 'in', t: '❌ ' + (a.pl === 'seed' ? 'Админ канала отказался ставить такой текст. ' : '') + AD.why[key] + '\nДеньги не списаны. Выбери другой текст.'}]); return back(); }
      if (key === 'vague') { adMent(AD.why[key] + ' Я остановил запуск, чтобы ты не потратил' + (g() === 'f' ? 'а' : '') + ' деньги впустую. Выбери текст с болью конкретной аудитории.'); return back(); }
      if (key !== a.aud[1]) { const who = {edu: 'исламских школ', shop: 'магазинов одежды', exp: 'экспертов'}; adMent(`Текст хороший, но он для ${who[key]}, а показываться будет в «${a.aud[0]}». Там его прочитают и пролистают, это не их боль. Подбери текст под эту аудиторию.`); return back(); }
      if (a.goal === 'subs') { const seed = a.pl === 'seed', n = seed ? ri(45, 75) : Math.round(a.b / ri(70, 95)), weak = packGood() < 4 || Object.keys(S.chan.done || {}).length < 3;
        S.money -= a.b; (S.daily[day() - 1] || {}).m -= a.b; S.adSpent = (S.adSpent || 0) + a.b; S.chan.subs += n;
        if (weak) { const un = Math.round(n * .3); schedule(S.min + ri(300, 900), 'unsub', {n: un}); }
        say('ads', [{k: 'in', t: `✅ ${seed ? 'Пост вышел' : 'Объявление одобрено и запущено'}. Списано ${rub(a.b)}.\n\n📊 Итог\nНовых подписчиков ${n}\nЦена подписчика около ${rub(Math.round(a.b / n))}`}]);
        adMent(weak ? 'Подписчики пришли, но канал пока пустой или не оформлен. Часть из них отпишется в ближайшие часы. Сначала оформление и посты из золотой девятки, потом реклама.' : 'Подписчики пришли в оформленный канал с полезными постами, такие остаются. Теперь публикуй посты, и из них появятся заявки.');
        a.st = 0; a.goal = null; pinbar(); save(); if (open === 'ads') dock(); return; }
      const seed = a.pl === 'seed', imps = seed ? ri(2200, 2800) : Math.round(a.b / 380 * 1000), clicks = Math.round(imps * (seed ? .035 : .013));
      const leads = seed ? ri(2, 4) : Math.min(8, Math.round(a.b / 2600) + ri(0, 1));
      S.money -= a.b; S.adsOn = true; (S.daily[day() - 1] || {}).m -= a.b; S.adSpent = (S.adSpent || 0) + a.b;
      for (let i = 0; i < leads; i++) schedule(S.min + ri(30, 200) + i * ri(60, 240), 'ads');
      say('ads', [{k: 'in', t: `✅ ${seed ? 'Пост вышел' : 'Объявление одобрено и запущено'}. Списано ${rub(a.b)}.\n\n📊 Итог\nПоказы ${imps.toLocaleString('ru-RU')}\nПереходы в канал ${clicks}\nЗаявки в личку ${leads}`}]);
      adMent('Связка сработала. Текст говорит о боли именно этой аудитории, и показывается там, где эти люди читают. Заявки придут в течение дня, отвечай быстро.');
      a.st = 0; a.goal = null; pinbar(); save(); if (open === 'ads') dock();
    }, 1600);
  }
}
function openChannel(nid) {
  const n = niche(nid), id = 'ch_' + nid;
  if (!S.chats[id]) {
    const c = {id, type: 'channel', name: n.biz, ava: U(M.logo[nid]), niche: nid, msgs: [], unread: 0, last: S.min};
    const v = () => ri(300, 4800) + '';
    const all = M.post[nid] || [], fk = n.flawk, old = fk === 'old';
    const d1 = old ? '12 октября' : 'Вчера', d2 = old ? '28 октября' : 'Сегодня';
    const tail = fk === 'noprice' ? '\n\nЦены пишите в личку 💌' : fk === 'nocta' ? '' : '\n\nЗапись и заказ через администратора';
    c.msgs = [{k: 'sys', t: `Канал · ${n.thing}`}, {k: 'sys', t: d1},
      {k: 'post', ch: n.biz, t: n.p1 + tail, v: v(), tm: '10:02'},
      {k: 'post', ch: n.biz, t: fk === 'photos' ? '✨✨✨' : n.p2 + (fk === 'noprice' ? '\nСтоимость в лс' : ''), v: v(), tm: '14:37'}];
    if (fk === 'aboutus') c.msgs.push({k: 'post', ch: n.biz, t: 'Мы работаем уже 7 лет. Мы лучшие в городе. Мы ценим качество и наших сотрудников 💼', v: v(), tm: '16:20'});
    c.msgs.push({k: 'sys', t: d2});
    if (fk !== 'noreviews') c.msgs.push({k: 'post', ch: n.biz, t: 'Отзыв 💬\n«БаракаЛлаху фикум, все очень понравилось! Обязательно вернемся»', v: v(), tm: '18:15'});
    if (fk !== 'nocta') c.msgs.push({k: 'post', ch: n.biz, t: 'По всем вопросам пишите администратору 👇', v: v(), tm: '20:41'});
    S.chats[id] = c;
  }
  searching = false; $('lhead').classList.remove('s'); $('srch').value = '';
  open = id; const c = S.chats[id];
  c.msgs = c.msgs.filter(m => !(m.k === 'post' && m.alb && m.alb.length && !/^https?:/.test(m.alb[0]) && m.t.length < 4)); c.msgs.forEach(m => { if (m.alb && m.alb.length && !/^https?:/.test(m.alb[0])) m.alb = null; });
  $('cAva').src = c.ava; $('cAva').className = ''; $('cAva').style.cssText = 'width:46px;height:46px';
  $('cName').textContent = c.name; $('cStatus').textContent = status(c);
  $('pinbar').style.display = 'none'; $('msgs').classList.add('nopin');
  doodle(S.chats[id]); renderChat(id); dock();
  c._to = false; loadLive(nid, () => { if (open === id) renderChat(id); });
  if (REAL[nid] && !Array.isArray(LIVE[nid])) setTimeout(() => { c._to = true; if (open === id) renderChat(id); }, 4500);
  $('v-chat').classList.remove('off'); $('v-list').classList.add('under');
  try { TG && TG.BackButton && TG.BackButton.show(); } catch (e) {}
}
function writeAdmin(nid) {
  if (S.contacted[nid]) return openChat(S.contacted[nid]);
  const n = niche(nid), c = newClientChat('cold', {niche: nid});
  c.name = n.biz; c.ava = U(M.logo[nid]); S.names.pop();
  S.contacted[nid] = c.id; S.cold++;
  c.dlg = {path: 'cold', seq: n.seq.slice(), i: 0};
  const s = pickSit('open', 'cold');
  if (s.client_message) {
    c.pend = null; openChat(c.id);
    say(c.id, [{k: 'out', t: 'Ассаляму алейкум! Подскажите, с кем можно обсудить сотрудничество?', read: true}]);
    setTimeout(() => deliver(c.id, s), 900);
  } else { openChat(c.id); deliver(c.id, s); }
  advance(10);
}

/* ---------- итоги ---------- */
function showResult() {
  const kinds = {}, fears = {};
  S.picks.forEach(p => { kinds[p.kind] = (kinds[p.kind] || 0) + 1; if (p.fear) fears[p.fear] = (fears[p.fear] || 0) + 1; });
  const total = S.picks.length || 1;
  let type = 'confident';
  if ((kinds.confident || 0) / total < .6) { type = ['rescuer', 'shy', 'silent', 'offended', 'pushy'].sort((x, y) => (kinds[y] || 0) - (kinds[x] || 0))[0]; if (!kinds[type]) type = 'confident'; }
  const fk = Object.keys(fears).sort((x, y) => fears[y] - fears[x])[0], F = fk ? C.fears[fk] : null, T = C.types[type].slice();
  const FT = {rescuer: 'Спасательница', pushy: 'Уговорщица', silent: 'Молчунья', offended: 'Обиженная'};
  if (g() === 'f' && FT[type]) T[0] = FT[type]; if (g() === 'm' && type === 'shy') T[0] = 'Стеснительный';
  if (S.picks.length < 3) { T[0] = 'Пока мало ответов'; T[1] = 'Ответь хотя бы нескольким клиентам, и станет понятно, какой ты продавец.'; T[2] = 'Сначала найди клиентов через поиск каналов.'; }
  if (!S.ach.includes('evening') && S.done && day() >= DAYS) S.ach.push('evening');
  if (S.picks.length >= 5 && S.picks.every(p => p.best) && !S.ach.includes('all_best')) S.ach.push('all_best');
  if (S.burn === 0 && S.picks.some(p => p.energy <= -20) && !S.ach.includes('not_give_up')) S.ach.push('not_give_up');
  const stars = S.picks.reduce((a, p) => a + p.stars, 0);
  const v = $('v-res');
  v.innerHTML = `<div class="prof"><button class="ib" id="rBack" aria-label="Назад">${SV.back}</button><img src="${U(M.fin[g()][type])}" alt=""><h1>${esc(T[0])}</h1><p>${S.me ? esc(S.me.name) + ' · ' : ''}${S.money >= GOAL ? 'цель недели выполнена 🎉' : `цель недели ${rub(GOAL)}`}</p></div>
   <div class="ilist">
    <div class="it"><img src="${ic('coin')}" alt=""><div><b>${rub(S.money)}</b><small>заработано за ${Math.min(day(), DAYS)} ${Math.min(day(), DAYS) === 1 ? 'день' : Math.min(day(), DAYS) < 5 ? 'дня' : 'дней'}</small></div></div>
    <div class="it"><img src="${ic('star')}" alt=""><div><b>${stars} из ${total * 3}</b><small>звезд за ответы, сильных ответов ${kinds.confident || 0} из ${S.picks.length}</small></div></div>
    <div class="it"><img src="${ic('trophy')}" alt=""><div><b>${S.sales}</b><small>продаж, потеряно клиентов ${S.lost}</small></div></div>
    <div class="it"><img src="${ic(S.burn ? 'batt_empty' : 'batt_full')}" alt=""><div><b>${S.burn ? 'Выгорание ' + S.burn + ' раз' : 'Без выгорания'}</b><small>силы сейчас ${Math.max(0, S.energy)}%</small></div></div>
   </div>
   <div class="ilist"><h3>Какой ты продавец</h3><p>${esc(T[1])}</p><h3>Почему у тебя не покупают</h3><p>${esc(T[2])}</p>
    <h3>${F ? 'Главный страх. ' + esc(F[0]) : 'Страхов почти не видно'}</h3><p>${F ? esc(F[1]) + ' ' + esc(F[2]) : 'Ты спокойно говоришь о цене и держишь границы.'}</p></div>
   <div class="ilist"><h3>Награды</h3><div class="achs">${Object.entries(C.ach).map(([k, x]) => `<div class="${S.ach.includes(k) ? '' : 'off'}"><img src="${ic(x[1])}" alt="">${esc(fill(x[0]))}</div>`).join('')}</div></div>
   <div class="ilist"><h3>Разбор ответов</h3>${S.picks.map((p, i) => { const s = sit(p.sid), b = s.answers.find(a => a.is_best), q = fill(s.client_message || s.context, p.ex).split('||').filter(x => !x.startsWith('!')).pop() || '';
     return `<div class="rv"><div class="q">${i + 1}. ${esc(q.slice(0, 100))}${q.length > 100 ? '…' : ''}</div><div class="y ${p.best ? 'ok' : 'bad'}">${'★'.repeat(p.stars)} ${esc(p.own || p.text)}</div>${p.best ? '' : `<div class="b">${esc(fill(b.text, p.ex))}</div>`}</div>`; }).join('') || '<p>Ответов пока нет.</p>'}</div>
   <button class="rbtn" id="rAgain">Начать новую неделю</button><button class="rbtn g" id="rChats">Вернуться к чатам</button><div style="height:20px"></div>`;
  v.classList.remove('off'); v.scrollTop = 0; try { TG && TG.BackButton && TG.BackButton.show(); } catch (e) {}
  $('rBack').onclick = $('rChats').onclick = () => { v.classList.add('off'); try { if (!open) TG && TG.BackButton && TG.BackButton.hide(); } catch (e) {} };
  $('rAgain').onclick = () => { try { localStorage.removeItem(SAVE); } catch (e) {} fresh(); document.documentElement.classList.remove('m'); v.classList.add('off'); closeChat(); };
  save();
}

/* ---------- кнопки ---------- */
function toast(t) { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; $('app').appendChild(d); setTimeout(() => d.remove(), 2600); }
const EMO0 = ['🙂','😊','🤍','🙏','🤲','👍','🔥','✨','😔','🥹','😅','😌','💪','✅','📌','👇','🎁','💬','📞','⏰','🌙','☀️','❤️','🌸'];
const EMO_M = ['🤍','🥹','❤️','🌸'];
let emoTab = 0;
function emoPanel() {
  let p = $('emo'); if (p) { p.remove(); pad(); return; }
  const c = S.chats[open]; if (!c || c.type !== 'client') return toast('Стикеры и эмодзи можно отправлять клиентам');
  p = document.createElement('div'); p.className = 'emo'; p.id = 'emo';
  const draw = () => {
    p.innerHTML = `<div class="etabs"><button class="${emoTab ? '' : 'on'}" data-t="0">Эмодзи</button><button class="${emoTab ? 'on' : ''}" data-t="1">Стикеры</button></div>` + (emoTab
      ? `<div class="sgrid">${Object.keys(M.st[g()]).filter(k => g() === 'f' || k !== 'heart').map(k => `<button data-s="${k}"><img loading="lazy" src="${stSrc(k)}" alt=""></button>`).join('')}${DOODLE.filter(k => g() === 'f' || k !== 'lyublyu').map(k => `<button data-s="d:${k}"><img loading="lazy" src="${stSrc('d:' + k)}" alt=""></button>`).join('')}${OBJ.filter(k => g() === 'f' || k !== 'heart').map(k => `<button data-s="o:${k}"><img loading="lazy" src="${stSrc('o:' + k)}" alt=""></button>`).join('')}</div>`
      : `<div class="egrid">${EMO0.filter(e => g() === 'f' || !EMO_M.includes(e)).concat(g() === 'm' ? ['🤝'] : []).map(e => `<button data-e="1">${e}</button>`).join('')}</div>`);
  };
  draw();
  p.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { emoTab = +b.dataset.t; draw(); return; }
    if (b.dataset.s) { p.remove(); pad(); return sendSticker(b.dataset.s); }
    const ta = $('ta'); if (!ta || ta.readOnly) return toast('Эмодзи можно вставить, когда пишешь ответ клиенту'); ta.value += b.textContent; ta.dispatchEvent(new Event('input')); };
  $('bottom').querySelector('.ibar').before(p); pad();
}
function sendSticker(t) {
  const c = S.chats[open]; if (!c || c.type !== 'client') return;
  say(c.id, [{k: 'st', t, out: true}]); beep(560); c.stk = (c.stk || 0) + 1;
  if (!c.dlg || c.dlg.done === 'lost' || c.stk > 3) return;
  setTimeout(() => {
    if (c.pend && !c.pend.single) { S.trust = Math.max(0, S.trust - 3); say(c.id, [{k: 'in', t: rnd(['Ответьте, пожалуйста, на мой вопрос 🙂', 'Эм... а по делу?', 'Это вы к чему? 🤨'])}]); }
    else if (S.trust >= 40) { S.trust = Math.min(100, S.trust + 2); say(c.id, [{k: 'in', t: rnd(['😂😂', 'Хаха, точно 😄', '🤣 Классный стикер', 'Хахах, где такие взять?'])}]); }
    else say(c.id, [{k: 'in', t: '🙂'}]);
    if (open === c.id) pinbar(); save();
  }, 1400);
}
const ATT = {case: ['📊', 'Кейс', 'Кейс клиента.pdf'], price: ['💰', 'Прайс', 'Прайс.pdf'], rev: ['⭐', 'Отзыв', 'Отзыв клиента.jpg'], free: ['🎁', 'Чек-лист', 'Чек-лист «10 ошибок канала».pdf']};
function clipMenu() {
  const c = S.chats[open];
  if (!c || c.type !== 'client' || !c.dlg) return toast('Файлы можно отправлять клиентам в диалоге');
  document.querySelector('.menu')?.remove();
  const m = document.createElement('div'); m.className = 'menu clipm';
  m.innerHTML = '<div class="mh">Отправить файл</div>' + Object.entries(ATT).map(([k, a]) => `<button data-a="${k}"${c.att && c.att[k] ? ' disabled' : ''}>${a[0]} ${a[1]}</button>`).join('');
  m.onclick = e => { const b = e.target.closest('button'); m.remove(); if (b && !b.disabled) sendAtt(b.dataset.a); };
  document.body.appendChild(m); setTimeout(() => document.addEventListener('click', function f(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('click', f); } }), 0);
}
function sendAtt(k) {
  const c = S.chats[open], d = c.dlg, a = ATT[k]; c.att = c.att || {}; c.att[k] = 1;
  say(c.id, [{k: 'out', t: '📎 ' + a[2], read: true}]); beep(560);
  const slot = c.pend ? sit(c.pend.sid).slot : d.done ? 'after' : 'mid', early = d.i === 0 && slot === 'open';
  let dt = 0, r = '';
  if (k === 'case') { dt = ['doubt', 'trust'].includes(slot) ? 8 : 3; r = dt > 3 ? 'О, это убедительно 👍' : 'Интересно, посмотрю'; }
  if (k === 'price') { dt = early ? -6 : slot === 'price' ? 3 : 0; r = early ? 'Ого... Сразу прайс. Я подумаю' : 'Понятно, спасибо'; }
  if (k === 'rev') { dt = ['doubt', 'trust'].includes(slot) ? 6 : 2; r = 'Приятно, что вас советуют 🙂'; }
  if (k === 'free') { dt = 4; r = 'Спасибо, очень полезно! 🙏'; }
  if (d.done === 'lost') { dt = 0; r = ''; }
  setTimeout(() => { S.trust = Math.max(0, Math.min(100, S.trust + dt)); if (r) say(c.id, [{k: 'in', t: r}]);
    if (k === 'price' && early) say('mentor', [{k: 'in', t: 'Прайс в первом сообщении почти всегда пугает. Сначала узнай задачу и покажи пользу, а файлы отправляй, когда человек сомневается. Кейс и отзыв лучше всего работают на «а вы точно сможете?»'}]);
    if (open === c.id) pinbar(); save(); }, 1500);
}
function menu() {
  document.querySelector('.menu')?.remove();
  const c = S.chats[open] || {}, m = document.createElement('div'); m.className = 'menu';
  const items = c.type === 'channel' ? [['info', 'Информация о канале'], ['write', 'Написать администратору']] : c.type === 'client' ? [['info', 'Информация о клиенте'], ['tips', 'Подсказка наставника']] : [['stat', 'Мой прогресс'], ['res', 'Итоги']];
  m.innerHTML = items.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('');
  m.onclick = e => {
    const k = e.target.dataset.m; m.remove(); if (!k) return;
    if (k === 'info' && c.type === 'channel') { const n = niche(c.niche); toast(`${n.title}. ${subs(n)} подписчиков. Примерный бюджет на продвижение ${rub(n.budget)} в месяц.`); }
    else if (k === 'info') { const d = c.dlg; toast(`${c.name}. ${d ? ({cold: 'Нашли через поиск', referral: 'Пришел по рекомендации', ads: 'Пришел из рекламы', sub: 'Подписчик твоего канала'}[d.path] || '') + '. ' + ({sale: 'Оплатил', lost: 'Ушел', free: 'Работаете бесплатно'}[d.done] || 'Разговор идет') : 'Знакомый'}`); }
    else if (k === 'tips') toast(c.pend ? 'Сначала польза и вопрос, потом цена. Не оправдывайся и не дави' : 'Сейчас клиент ничего не ждет');
    else if (k === 'write') writeAdmin(c.niche);
    else if (k === 'stat') { closeChat(); openChat('mentor'); bot('stat'); }
    else if (k === 'res') showResult();
  };
  $('app').appendChild(m);
  setTimeout(() => document.addEventListener('click', function h(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', h); } }), 0);
}
function setProf(v) {
  S.prof = v.charAt(0).toLowerCase() === v.charAt(0) || /^[A-ZА-Я]{2,}/.test(v) ? v : v.charAt(0).toLowerCase() + v.slice(1); S.profAsk = false;
  say('mentor', [{k: 'out', t: v, read: true}]);
  intro();
}
function intro() {
    say('mentor', [
      {k: 'in', t: fill(`Отлично, направление «${S.prof}» 👍 Клиентов будешь искать среди бизнесов в Телеграме.\n\nЦена твоей работы зависит от бизнеса. Маленький магазин или мастер заплатит около 10 000 ₽, школа или эксперт 20 000 ₽ до 30 000 ₽, недвижимость и хадж туры до 50 000 ₽. Но чем крупнее бизнес, тем дольше и сложнее разговор.`)},
      {k: 'in', t: 'И у каждой ниши свои возражения 🙂 Школы думают сезонами, магазины считают наценку, фонды просят бесплатно, недвижимость решает неделями.'},
      {k: 'in', t: fill(`Задача на ${DAYS} дней: заработать ${rub(GOAL)} и не выгореть 💪\n\n1. Найди клиентов сам{pa}. Нажми поиск в списке чатов, открой каналы бизнесов, посмотри посты и напиши администратору.\n2. После первой продажи тебя начнут рекомендовать.\n3. Когда заработаешь ${rub(ADS_PRICE)}, сможешь запустить рекламу в боте «Реклама».\n\nВремя в игре идет как в жизни. Клиенты пишут в течение дня и ждут ответа несколько часов, ночью все спят. Если ждать не хочется, у меня есть кнопка «Перемотать».\n\nДеньги, доверие и силы видны в закрепе сверху. Я буду присылать разборы твоих ответов. Удачи, бисмиллях!`)}], {quiet: true});
    say('ads', [{k: 'in', t: `Здесь настраивается реклама в Телеграме. Выбираешь, где показывать, кому, бюджет и текст. Бюджет от ${rub(AD.b[0])}.`}], {quiet: true}); S.chats.ads.unread = 0;
    schedule(11 * 60 + 30, 'nudge'); schedule(1440 + 12 * 60 + 20, 'pity');
    setTimeout(() => { pinbar(); dock(); }, 300); save();
}
function setName(v) {
  S.me = {name: cap(v)};
  say('mentor', [{k: 'out', t: S.me.name, read: true}, {k: 'in', t: S.g ? `Приятно познакомиться, ${S.me.name}! 🤍 Продолжаем.` : `Приятно познакомиться, ${S.me.name}! 🤍 Ты сестра или брат?`}]);
  setTimeout(() => { if (open === 'mentor') dock(); }, 300);
}
const COLORS = ['#e17076', '#7bc862', '#e5ca77', '#65aadd', '#a695e7', '#ee7aae', '#6ec9cb', '#faa774'];
function meAva(size = 72) {
  const m = S.me || {name: '?'};
  if (m.photo) return `<img src="${esc(m.photo)}" alt="" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover">`;
  const ini = ((m.name || '?')[0] + ((m.last || '')[0] || '')).toUpperCase();
  return `<span style="width:${size}px;height:${size}px;border-radius:50%;display:grid;place-items:center;font-size:${size * .4}px;font-weight:500;color:#fff;background:linear-gradient(160deg,${COLORS[hash(m.name || '?') % 8]},${COLORS[(hash(m.name || '?') + 3) % 8]})">${esc(ini)}</span>`;
}
const DI = {
  mentor: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  ads: '<path d="M4 10v4h3l6 4V6L7 10H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  stat: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
  res: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
  photo: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M9 6l1.5-2h3L15 6"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>'
};
const dIc = k => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${DI[k]}</svg>`;
function drawer() {
  const d = document.createElement('div'); d.className = 'drawer';
  const full = S.me ? [S.me.name, S.me.last].filter(Boolean).join(' ') : 'Новый игрок';
  d.innerHTML = `<div class="sh"></div><div class="pn"><div class="hd"><button class="me" data-d="photo" aria-label="Поменять фото">${meAva(68)}</button><b>${esc(full)}</b><small>${!S.me || !S.g ? 'Познакомься с наставником, чтобы начать · ' : ''}${S.me && S.me.username ? '@' + esc(S.me.username) + ' · ' : ''}${rub(S.money)} из ${rub(GOAL)} · День ${Math.min(day(), DAYS)} из ${DAYS}</small></div>
    ${[['mentor', 'Наставник'], ['search', 'Найти каналы'], ['ads', 'Реклама'], ['stat', 'Мой прогресс'], ['res', 'Итоги'], ...(TGU ? [] : [['photo', 'Поставить фото профиля']]), ['reset', 'Начать заново']].map(([k, t]) => `<button class="it" data-d="${k}"><span>${dIc(k)}</span>${t}</button>`).join('')}</div>`;
  d.onclick = e => {
    const k = e.target.closest('[data-d]')?.dataset.d; if (!k && !e.target.classList.contains('sh')) return; d.remove();
    if (k === 'mentor' || k === 'ads') openChat(k);
    else if (k && k !== 'reset' && (!S.me || !S.g)) { openChat('mentor'); toast('Сначала познакомься с наставником'); }
    else if (k === 'search') $('fab').click();
    else if (k === 'stat') { openChat('mentor'); bot('stat'); }
    else if (k === 'res') showResult();
    else if (k === 'photo') pickPhoto();
    else if (k === 'reset') { openChat('mentor'); bot('reset'); }
  };
  $('app').appendChild(d);
}
function pickPhoto() {
  if (TGU && TGU.photo) return toast('Фото взято из твоего профиля');
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = () => {
    const f = inp.files[0]; if (!f) return;
    const img = new Image(); img.onload = () => {
      const cv = document.createElement('canvas'), s = 160, k = Math.min(img.width, img.height); cv.width = cv.height = s;
      cv.getContext('2d').drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, 0, 0, s, s);
      S.me.photo = cv.toDataURL('image/jpeg', .82); save(); toast('Фото профиля обновлено'); URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
  };
  inp.click();
}

/* ---------- обои и события ---------- */
function doodle(c) {
  const g = c && c.niche ? (niche(c.niche) || {}).grp : '';
  $('wall').dataset.k = g === 'edu' || g === 'sec' ? 'edu' : g === 'goods' || g === 'home' ? 'goods' : 'biz';
}
function bind() {
  $('list').onclick = e => { const r = e.target.closest('.row'); if (!r) return; if (r.dataset.ch) return openChannel(r.dataset.ch); openChat(r.dataset.id); };
  $('srchB').onclick = () => { prefetchLive(); searching = !searching; $('lhead').classList.toggle('s', searching); if (searching) $('srch').focus(); else $('srch').value = ''; renderList(); };
  $('fab').onclick = () => { if (!S.g) return openChat('mentor'); searching = true; $('lhead').classList.add('s'); $('srch').focus(); renderList(); };
  $('srch').oninput = () => { searching = true; renderList(); };
  $('srch').onfocus = () => { searching = true; prefetchLive(); renderList(); };
  $('msgs').addEventListener('click', e => { const b = e.target.closest('.cmb'); if (!b) return; if (b.dataset.pid) openCm(b.dataset.pid); else toast('Комментарии в чужих каналах только для чтения'); });
  $('cmBack').onclick = closeCm;
  $('srch').onblur = () => { if (!$('srch').value.trim()) { searching = false; setTimeout(renderList, 150); } };
  $('bbar').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.b;
    if (k === 'set') return drawer(); if (k === 'prof') return showResult();
    [...$('bbar').children].forEach(x => x.classList.toggle('on', x === b));
    if (k === 'find') return $('fab').click();
    searching = false; $('srch').value = ''; renderList(); };
  $('menuB').onclick = drawer;
  $('callB').onclick = () => toast('Звонки в симуляторе недоступны. Клиенты общаются в переписке 🙂');
  $('moreB').onclick = e => { e.stopPropagation(); menu(); };
  $('tabs').onclick = e => { const sp = e.target.closest('span'); if (!sp) return; tab = [...$('tabs').children].indexOf(sp); [...$('tabs').children].forEach((x, i) => x.classList.toggle('on', i === tab)); searching = false; $('lhead').classList.remove('s'); renderList(); };
  $('cBack').onclick = () => { if (busy && open && S.chats[open]?.type === 'client') return; closeChat(); };
  $('notif').onclick = () => { const id = $('notif').dataset.id; $('notif').classList.remove('on'); if (id && !busy) { if (open) closeChat(); openChat(id); } };
  $('msgs').addEventListener('click', e => { const q = e.target.closest('blockquote.cl'); if (q) q.classList.remove('cl'); });

}

if (location.hash === '#debug') window.__sim = {adv: m => advance(m), st: () => S, sit: id => sit(id), chan: () => unlockChan(), post: k => post(k), ev: n => EV[n](), track: () => track(), pick: (a, b, c) => pickSit(a, b, c).id, skip: () => skipTime(), ans: (id, f) => { const c = S.chats[id], x = sit(c.pend.sid).answers; return answer(id, f ? x.find(f) : x.find(y => y.is_best)); }};
const TG = window.Telegram && window.Telegram.WebApp;
const tu = TG && TG.initDataUnsafe && TG.initDataUnsafe.user;
const TGU = tu ? {name: tu.first_name || 'Друг', last: tu.last_name || '', username: tu.username || '', photo: tu.photo_url || '', id: tu.id} : null;
const fitTG = () => { try { const a = (TG.safeAreaInset && TG.safeAreaInset.top) || 0, b = (TG.contentSafeAreaInset && TG.contentSafeAreaInset.top) || 0; if (a || b) document.documentElement.style.setProperty('--sat', (a + b) + 'px'); } catch (e) {} };
if (TG) { try { TG.BackButton && TG.BackButton.onClick(() => { if (cmOpen != null) return closeCm(); const rv = $('v-res'); if (rv && !rv.classList.contains('off')) { rv.classList.add('off'); if (!open) TG.BackButton.hide(); return; } if (open) closeChat(); }); TG.enableClosingConfirmation && TG.enableClosingConfirmation(); TG.disableVerticalSwipes && TG.disableVerticalSwipes(); fitTG(); TG.onEvent && (TG.onEvent('safeAreaChanged', fitTG), TG.onEvent('contentSafeAreaChanged', fitTG), TG.onEvent('fullscreenChanged', fitTG)); } catch (e) {} }
if (TG) { try { TG.ready(); TG.expand(); TG.setHeaderColor && TG.setHeaderColor('bg_color'); document.documentElement.dataset.theme = TG.colorScheme === 'dark' ? 'dark' : 'light'; } catch (e) {} }
const pack = n => fetch('packs/' + n + '.json').then(r => r.json()).then(d => Object.assign(P, d)).catch(() => {});
Promise.all([fetch('content.json').then(r => r.json()), fetch('man.json').then(r => r.json()), ...['core1', 'core2', 'core3', 'core4', 'core5', 'core6', 'core7'].map(pack)]).then(([c, m]) => {
  C = c; M = m; ['post1', 'post2', 'post3'].forEach(pack);
  try { S = JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) { S = null; }
  if (!S || !S.chats) fresh();
  if (TGU && S.me && !S.me.photo && TGU.photo) S.me.photo = TGU.photo;
  if (TGU && !S.me) S.me = {...TGU};
  if (!S.me && !S.chats.mentor.msgs.some(m => /Как тебя зовут/.test(m.t || ''))) { S.chats.mentor.msgs.push({k: 'in', t: 'Как тебя зовут? Напиши свое имя внизу.', tm: now()}); S.chats.mentor.unread++; save(); }
  Object.values(S.chats).forEach(ch => { if (ch.type === 'client' && ch.pend == null && ch.dlg && !ch.dlg.done && !S.q.some(e => e.a && e.a.id === ch.id)) schedule(S.min + 20, 'stage', {id: ch.id}); });
  document.documentElement.classList.toggle('m', S.g === 'm');
  doodle(); bind(); swipeBack(); longPress(); renderList();
  if (!S.g) setTimeout(() => notify(S.chats.mentor, S.chats.mentor.msgs[0]), 900);
}).catch(() => { $('list').innerHTML = '<div class="hint">Не получилось загрузить симулятор. Обнови страницу.</div>'; });
}
