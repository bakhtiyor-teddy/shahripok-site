/* ИИ-ассистент «Шахри Пок». Подключение: тег script с src="/assistant.js", data-api="https://АДРЕС-СЕРВЕРА" и defer.
   Всё внутри Shadow DOM: стили сайта и окна не влияют друг на друга. Ответы вставляются только как текст. */
(() => {
  const me = document.currentScript;
  const API = (me?.dataset.api || "").replace(/\/$/, "");
  if (!API && !window.SP_ASSISTANT_ASK) return; // без адреса сервера кнопка не появляется
  const WA = "992556112222", PHONE = "+992 55 611 2222", MAX = 500, KEY = "sp-chat";

  const T = {
    ru: {
      open: "Спросить ИИ", title: "ИИ-ассистент", sub: "Отвечает о клининге «Шахри Пок»", close: "Закрыть чат", send: "Отправить", again: "Начать заново",
      hi: "Здравствуйте! Я ИИ-ассистент «Шахри Пок». Спросите об услугах, технике или о том, как начать работу. Я могу ошибиться, поэтому цену и условия подтверждает наша команда.",
      ph: "Ваш вопрос", wait: "Ассистент печатает", wa: "Написать команде в WhatsApp",
      priv: "Отвечает ИИ-сервис Anthropic. Не пишите здесь личные данные.",
      q: ["Какие объекты вы берёте?", "Сколько стоит клининг офиса?", "Как моете фасады?", "Как убрать запах гари?"],
      waHi: "Здравствуйте! Пишу с сайта shahripok.tj.", waQ: "Мой вопрос: ",
      long: `Вопрос слишком длинный. Сократите его, пожалуйста, до ${MAX} знаков.`,
      busy: "Сейчас много вопросов. Подождите минуту или напишите команде в WhatsApp.",
      limit: `На сегодня вопросов к ассистенту достаточно. Наша команда ответит в WhatsApp: ${PHONE}.`,
      error: `Не получилось ответить. Попробуйте ещё раз или напишите команде в WhatsApp: ${PHONE}.`,
    },
    tg: {
      open: "Аз ИИ пурсед", title: "Ёрдамчии ИИ", sub: "Дар бораи клининги «Шаҳри Пок» ҷавоб медиҳад", close: "Пӯшидани чат", send: "Фиристодан", again: "Аз нав сар кардан",
      hi: "Салом! Ман ёрдамчии зеҳни сунъии (ИИ) «Шаҳри Пок» ҳастам. Дар бораи хизматрасониҳо, техника ё оғози кор пурсед. Ман метавонам хато кунам, барои ҳамин нарх ва шартҳоро дастаи мо тасдиқ мекунад.",
      ph: "Саволи шумо", wait: "Ёрдамчӣ менависад", wa: "Ба дастаи мо дар WhatsApp нависед",
      priv: "Хизмати ИИ-и Anthropic ҷавоб медиҳад. Дар ин ҷо маълумоти шахсӣ нанависед.",
      q: ["Кадом объектҳоро мегиред?", "Клининги офис чанд пул аст?", "Фасадҳоро чӣ тавр мешӯед?", "Бӯи дудро чӣ тавр бартараф мекунед?"],
      waHi: "Салом! Аз сайти shahripok.tj менависам.", waQ: "Саволи ман: ",
      long: `Савол хеле дароз аст. Лутфан онро то ${MAX} аломат кӯтоҳ кунед.`,
      busy: "Ҳоло саволҳо зиёданд. Як дақиқа интизор шавед ё ба дастаи мо дар WhatsApp нависед.",
      limit: `Барои имрӯз саволҳо ба ёрдамчӣ тамом шуданд. Дастаи мо дар WhatsApp ҷавоб медиҳад: ${PHONE}.`,
      error: `Ҷавоб дода натавонистам. Бори дигар кӯшиш кунед ё ба дастаи мо дар WhatsApp нависед: ${PHONE}.`,
    },
    en: {
      open: "Ask our AI", title: "AI assistant", sub: "Answers about Shahri Pok cleaning", close: "Close chat", send: "Send", again: "Start over",
      hi: "Hello! I'm the AI assistant of Shahri Pok. Ask about our services, equipment or how to get started. I can make mistakes, so our team confirms prices and terms.",
      ph: "Your question", wait: "Assistant is typing", wa: "Message our team on WhatsApp",
      priv: "Answers come from Anthropic's AI service. Please don't share personal data here.",
      q: ["Which sites do you clean?", "How much is office cleaning?", "How do you wash facades?", "Can you remove a smoke smell?"],
      waHi: "Hello! I'm writing from shahripok.tj.", waQ: "My question: ",
      long: `That question is too long. Please keep it under ${MAX} characters.`,
      busy: "There are many questions right now. Please wait a minute or message our team on WhatsApp.",
      limit: `The assistant has reached today's limit. Our team will answer on WhatsApp: ${PHONE}.`,
      error: `I couldn't answer that. Please try again or message our team on WhatsApp: ${PHONE}.`,
    },
    uz: {
      open: "AIdan soʻrang", title: "AI yordamchi", sub: "Shahri Pok klining xizmati haqida javob beradi", close: "Chatni yopish", send: "Yuborish", again: "Qaytadan boshlash",
      hi: "Assalomu alaykum! Men Shahri Pok kompaniyasining sunʼiy intellekt (AI) yordamchisiman. Xizmatlar, texnika yoki ishni qanday boshlash haqida soʻrang. Men xato qilishim mumkin, shuning uchun narx va shartlarni jamoamiz tasdiqlaydi.",
      ph: "Savolingiz", wait: "Yordamchi yozmoqda", wa: "Jamoamizga WhatsApp orqali yozing",
      priv: "Anthropic AI xizmati javob beradi. Bu yerda shaxsiy maʼlumot yozmang.",
      q: ["Qanday obyektlarni olasiz?", "Ofis tozalash qancha turadi?", "Fasadlarni qanday yuvasiz?", "Tutun hidini ketkaza olasizmi?"],
      waHi: "Assalomu alaykum! shahripok.tj saytidan yozyapman.", waQ: "Savolim: ",
      long: `Savol juda uzun. Iltimos, uni ${MAX} belgigacha qisqartiring.`,
      busy: "Hozir savollar koʻp. Bir daqiqa kuting yoki jamoamizga WhatsApp orqali yozing.",
      limit: `Bugungi savollar chegarasi tugadi. Jamoamiz WhatsApp orqali javob beradi: ${PHONE}.`,
      error: `Javob bera olmadim. Yana urinib koʻring yoki jamoamizga WhatsApp orqali yozing: ${PHONE}.`,
    },
  };

  const css = `
:host{all:initial;color-scheme:inherit;position:fixed;z-index:4;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));font:16px/1.5 Inter,system-ui,sans-serif;
--bg:light-dark(#fff,#082236);--ink:light-dark(#10222f,#e8f1f4);--mut:light-dark(#4f6573,#9fb6c2);--ice:light-dark(#eaf6f8,#0f3350);--line:light-dark(#d5e4e9,#1d4967);--navy:#04233a;--teal:#13aebb;--lt:#6fe3ec}
:host(.o){z-index:20}
*{box-sizing:border-box;min-width:0}
button,a,textarea{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:3px solid var(--lt);outline-offset:2px}
[hidden]{display:none!important}
.fab{display:flex;align-items:center;gap:10px;height:56px;padding:0 22px 0 18px;border:2px solid #fff;border-radius:999px;background:var(--teal);color:var(--navy);font:700 16px Montserrat,Inter,sans-serif;box-shadow:0 8px 26px rgba(4,35,58,.35)}
.fab:hover{background:var(--lt)}
.fab svg{width:26px;height:26px;flex:none}
.box{position:absolute;right:0;bottom:0;width:390px;height:min(640px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border-radius:22px;overflow:hidden;box-shadow:0 18px 60px rgba(4,35,58,.45),0 0 0 1px var(--line)}
.top{display:flex;align-items:center;gap:12px;padding:14px 10px 14px 16px;background:var(--navy);color:#fff}
.top>svg{width:38px;height:38px;flex:none}
.top div{flex:1}
.top b{display:block;font:700 17px/1.25 Montserrat,Inter,sans-serif}
.top span{display:block;font-size:13px;line-height:1.35;color:#cfe0e8}
.ic{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:none;color:#fff;display:grid;place-items:center}
.ic:hover{background:rgba(255,255,255,.12)}
.ic svg{width:22px;height:22px}
.log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:10px}
.m{max-width:86%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:15px;line-height:1.5}
.a{align-self:flex-start;background:var(--ice);border-bottom-left-radius:6px}
.u{align-self:flex-end;background:var(--navy);color:#fff;border-bottom-right-radius:6px}
.u{box-shadow:0 0 0 1px light-dark(transparent,#1d4967)}
.qs{display:flex;flex-wrap:wrap;gap:8px}
.qs button{min-height:44px;padding:8px 14px;border:1.5px solid var(--teal);border-radius:22px;background:none;font-size:14px;line-height:1.3;text-align:start}
.qs button:hover{background:var(--ice)}
.dots{display:flex;gap:5px;padding:15px 16px}
.dots i{width:8px;height:8px;border-radius:50%;background:var(--teal);animation:b 1.2s infinite}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes b{0%,60%,100%{opacity:.3}30%{opacity:1}}
@media(prefers-reduced-motion:reduce){.dots i{animation:none}}
.bot{padding:10px 12px 12px;border-top:1px solid var(--line);display:grid;gap:9px}
form{display:flex;gap:8px;align-items:flex-end;margin:0}
textarea{flex:1;height:46px;max-height:120px;resize:none;padding:10px 14px;border:1.5px solid var(--line);border-radius:20px;background:var(--bg);font-size:16px;line-height:1.45}
textarea::placeholder{color:var(--mut)}
.go{flex:none;width:46px;height:46px;border:0;border-radius:50%;background:var(--teal);color:var(--navy);display:grid;place-items:center}
.go:hover{background:var(--lt)}.go:disabled{opacity:.45;cursor:default}
.go svg{width:22px;height:22px}
.wa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:46px;padding:6px 14px;border-radius:999px;background:#25d366;color:#04233a;font:700 15px/1.25 Montserrat,Inter,sans-serif;text-decoration:none;text-align:center}
.wa:hover{background:#4be083}
.wa svg{width:22px;height:22px;flex:none}
.pr{margin:0;font-size:12.5px;line-height:1.35;color:var(--mut);text-align:center}
@media(max-width:560px){
.fab{width:58px;height:58px;padding:0;justify-content:center}.fab span{display:none}
:host(.o){inset:0}
.box{position:fixed;inset:0;width:auto;height:var(--vh,100dvh);border-radius:0;box-shadow:none}
.top{padding-top:max(12px,env(safe-area-inset-top))}
.bot{padding-bottom:max(12px,env(safe-area-inset-bottom))}
.m{font-size:16px}}
@media print{:host{display:none}}`;

  const I = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" stroke-width="2.6"/></svg>',
    drop: '<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="19" fill="#0b3352"/><path d="M19 6c5 6.2 8.6 10.6 8.6 15.2a8.6 8.6 0 0 1-17.2 0C10.4 16.6 14 12.2 19 6z" fill="#13aebb"/><path d="M14.5 21.5a4.6 4.6 0 0 0 4.6 4.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    again: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.4-1.5-.7-2.7-2.3-.2-.4.2-.3.6-1.1.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.5 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  };

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${css}</style>
<button class="fab" type="button" aria-haspopup="dialog">${I.chat}<span></span></button>
<section class="box" role="dialog" hidden>
<div class="top">${I.drop}<div><b></b><span></span></div><button class="ic again" type="button">${I.again}</button><button class="ic x" type="button">${I.x}</button></div>
<div class="log" role="log" aria-live="polite" tabindex="0"></div>
<div class="bot"><form><textarea rows="1" maxlength="${MAX}"></textarea><button class="go" disabled>${I.go}</button></form>
<a class="wa" target="_blank" rel="noopener">${I.wa}<span></span></a><p class="pr"></p></div></section>`;
  const $ = (s) => root.querySelector(s);
  const fab = $(".fab"), box = $(".box"), log = $(".log"), ta = $("textarea"), go = $(".go"), wa = $(".wa");

  // Разговор живёт только в этой вкладке и пропадает, когда её закрывают.
  let st = { id: "", open: false, m: [] };
  try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (s && Array.isArray(s.m)) st = s; } catch {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  let busy = false, turn = 0;
  const lang = () => { const l = document.documentElement.lang; return T[l] ? l : "ru"; };
  const t = () => T[lang()];

  const bubble = (who, text) => { const d = document.createElement("div"); d.className = `m ${who}`; d.textContent = text; return d; };
  const down = () => { log.scrollTop = log.scrollHeight; };

  function draw() {
    const x = t();
    fab.setAttribute("aria-label", x.open);
    $(".fab span").textContent = x.open;
    $(".top b").textContent = x.title;
    $(".top span").textContent = x.sub;
    $(".x").setAttribute("aria-label", x.close);
    $(".again").setAttribute("aria-label", x.again);
    $(".again").title = x.again;
    $(".again").hidden = !st.m.length;
    box.setAttribute("aria-label", `${x.title}. ${x.sub}`);
    box.lang = lang();
    ta.placeholder = x.ph; ta.setAttribute("aria-label", x.ph);
    go.setAttribute("aria-label", x.send);
    $(".wa span").textContent = x.wa;
    $(".pr").textContent = x.priv;
    const lastQ = [...st.m].reverse().find((m) => m.w === "u");
    wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(x.waHi + (lastQ ? `\n${x.waQ}${lastQ.t}` : ""))}`;
    const nodes = [bubble("a", x.hi)];
    for (const m of st.m) nodes.push(bubble(m.w, m.k ? x[m.k] : m.t));
    if (!st.m.length) {
      const q = document.createElement("div"); q.className = "qs";
      for (const s of x.q) { const b = document.createElement("button"); b.type = "button"; b.textContent = s; b.onclick = () => ask(s); q.append(b); }
      nodes.push(q);
    }
    if (busy) { const d = document.createElement("div"); d.className = "m a dots"; d.setAttribute("role", "img"); d.setAttribute("aria-label", x.wait); d.innerHTML = "<i></i><i></i><i></i>"; nodes.push(d); }
    log.replaceChildren(...nodes);
    go.disabled = busy || !ta.value.trim();
  }

  async function viaServer(text, l) {
    const c = new AbortController(), timer = setTimeout(() => c.abort(), 65000);
    try {
      const r = await fetch(`${API}/chat`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, lang: l, session: st.id }), signal: c.signal });
      return await r.json();
    } finally { clearTimeout(timer); }
  }

  const STOP = { long: "long", busy: "busy", minute: "busy", day: "limit", session: "limit", budget: "limit" };
  async function ask(raw) {
    const text = raw.trim().slice(0, MAX);
    if (busy || !text) return;
    const my = ++turn;
    st.m.push({ w: "u", t: text });
    busy = true; ta.value = ""; grow(); draw(); down(); save();
    let r;
    try { r = await (window.SP_ASSISTANT_ASK || viaServer)(text, lang(), st.m); } catch { r = { stop: "error" }; }
    if (my !== turn) return; // за это время разговор начали заново
    if (r?.session) st.id = r.session;
    st.m.push(typeof r?.text === "string" && r.text ? { w: "a", t: r.text } : { w: "a", k: STOP[r?.stop] || "error" });
    st.m = st.m.slice(-60);
    busy = false; draw(); save();
    const last = log.lastElementChild; // длинный ответ показываем с начала
    log.scrollTop = Math.min(log.scrollHeight, last.offsetTop - log.offsetTop - 60);
    if (matchMedia("(min-width:561px)").matches) ta.focus();
  }

  function grow() { ta.style.height = "46px"; ta.style.height = `${Math.min(120, Math.max(46, ta.scrollHeight + 3))}px`; go.disabled = busy || !ta.value.trim(); }
  // На телефоне клавиатура не должна закрывать поле ввода.
  const vv = window.visualViewport;
  const fit = () => { if (vv && st.open) { box.style.setProperty("--vh", `${vv.height}px`); if (innerWidth <= 560) box.style.top = `${vv.offsetTop}px`; else box.style.top = ""; } };
  vv?.addEventListener("resize", fit); vv?.addEventListener("scroll", fit);

  let ovf = "";
  function show(o, focus) {
    st.open = o; box.hidden = !o; fab.hidden = o; host.classList.toggle("o", o);
    if (innerWidth <= 560 || !o) { if (o) { ovf = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden"; } else document.documentElement.style.overflow = ovf; }
    draw(); if (o) { fit(); down(); }
    if (focus) (o ? (innerWidth > 560 ? ta : $(".x")) : fab).focus();
    save();
  }

  fab.onclick = () => { show(true, true); try { window.gtag?.("event", "assistant_open"); } catch {} };
  $(".x").onclick = () => show(false, true);
  $(".again").onclick = () => { turn++; busy = false; st = { id: "", open: true, m: [] }; draw(); save(); ta.focus(); };
  wa.addEventListener("click", () => { try { window.gtag?.("event", "assistant_whatsapp"); } catch {} });
  $("form").onsubmit = (e) => { e.preventDefault(); ask(ta.value); };
  ta.addEventListener("input", grow);
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(ta.value); } });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && st.open) { e.stopPropagation(); show(false, true); } });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  const start = () => { document.body.append(host); show(st.open && innerWidth > 560, false); };
  document.body ? start() : addEventListener("DOMContentLoaded", start);
})();
