// Builds index.html (English), ar.html (Arabic), sitemap.xml and robots.txt.
// To change text or add a video: edit this file, then run:  node build.mjs
import { writeFileSync } from 'node:fs';

const BASE = (process.env.SITE_URL || 'https://ftq13.online/').replace(/\/?$/, '/');
const EMAIL = 'minatowa09@gmail.com';
const PHONE = '213778103734';
// Web3Forms access key (public by design). Empty: the form offers WhatsApp, Gmail and copy instead.
const FORM_KEY = 'c1a73bd8-2990-47f3-985d-1b3e5780bb3e';
const INSTAGRAM = 'https://www.instagram.com/ftq_.8/';

// The order here is the order on the timeline. cat: doc, vlog, game or ad.
const VIDEOS = [
  { cat: 'doc', yt: 'Jg-GHCeEFDU', img: 'img/t_warplanes.jpg', title: 'الطائرات الحربية | جميع الأجيال والفرق بينهم؟', by: 'د. أبو عايض' },
  { cat: 'doc', yt: 'IB7rr65-WoQ', img: 'img/t_sr71.jpg', title: 'أسرع طائرة بالتاريخ | كيف ما قدر عليها ولا صاروخ؟', by: 'د. أبو عايض' },
  { cat: 'vlog', yt: 'wMEyuAuYz-s', img: 'img/t_najran.jpg', title: 'ڤلوق ٩٠: نجران', by: 'محمد - مدير العالم' },
  { cat: 'vlog', yt: 'Bq_0sZUpGyM', img: 'img/t_baha.jpg', title: 'ڤلوق ٩١: الباحة', by: 'محمد - مدير العالم' },
  { cat: 'game', yt: 'oFMdOq4AvrA', img: 'img/t_roblox.jpg', title: 'روبلوكسيات #2 | Roblox', by: 'مدر علم' },
  { cat: 'ad', url: 'https://www.instagram.com/reel/DYVQ_CmoycY/', img: 'img/t_cookie_9x16.jpg', tall: true, title: { en: 'Cookie flavors ad', ar: 'إعلان نكهات الكوكيز' }, by: 'Au Péché Mignon' },
];
const CATS = ['doc', 'vlog', 'game', 'ad'];
const SECONDS_PER_CLIP = 5;

const TEXT = {
  en: {
    file: 'index.html', path: '', dir: 'ltr', other: { href: 'ar.html', lang: 'ar', label: 'العربية' }, home: './',
    title: 'ftq | Freelance video editor and motion designer',
    desc: 'ftq is a freelance video editor for YouTube documentaries, vlogs, gaming videos, reels and ads, with motion graphics, logos and post design. Watch the work and start a project.',
    skip: 'Skip to content',
    nav: { work: 'Work', services: 'Services', contact: 'Contact' },
    h1: 'Video editing and motion design that keeps people watching',
    second: 'Second editor for',
    lead: "I'm ftq, a freelance editor. I cut long-form YouTube documentaries, vlogs, gaming videos, reels and ads, and I design logos and social media posts for small brands.",
    open: 'Open for new projects',
    start: 'Start a project', wa: 'Message me on WhatsApp',
    cats: { doc: 'Documentary', vlog: 'Vlog', game: 'Gaming', ad: 'Ad' },
    watch: 'Watch video', play: 'Play timeline', pause: 'Pause timeline', scrub: 'Move along the timeline', timeline: 'Timeline of my work',
    close: 'Close video', onYt: 'Open on YouTube', onIg: 'Opens Instagram',
    workH: "Things I've worked on",
    servH: 'Services',
    services: [
      ['YouTube editing', 'Long-form cuts with pacing, punch-ins, B-roll, captions and sound design.'],
      ['Reels and shorts', 'Vertical videos for Instagram and TikTok with a strong hook in the first second.'],
      ['Motion graphics', 'Animated titles, name cards, timelines and documentary-style explainers.'],
      ['Brand and post design', 'Logos, menus and social media posts that match your videos.'],
    ],
    toolsH: 'Tools',
    tools: [['Pr', 'Premiere Pro', 'Editing, sound, color'], ['Ae', 'After Effects', 'Motion graphics, animation'], ['Ps', 'Photoshop', 'Thumbnails, cut-outs, design']],
    procH: 'How we work',
    process: [
      ['Brief', 'Send your footage, script or idea, and the style you want.'],
      ['First cut', 'I send a first version within a few days.'],
      ['Revisions', 'You tell me what to change, and I adjust it.'],
      ['Delivery', 'You get the final files, ready to post.'],
    ],
    ctH: 'Start a project',
    ctP: 'Send me your footage, your brand or your idea. I offer one-off edits and monthly packages for creators and businesses who post every week.',
    ig: 'Instagram', waShort: 'WhatsApp', em: 'Email',
    form: {
      type: 'What kind of video?', types: ['Documentary', 'Vlog', 'Gaming', 'Reel / Short', 'Ad', 'Other'],
      email: 'Your email', len: 'Video length', lenPh: '10 min', bud: 'Your budget (USD)', budPh: '200', cur: '$',
      msg: 'Anything else? (optional)', send: 'Send request',
    },
    js: {
      sending: 'Sending...', send: 'Send request', sent: "Sent. I'll reply to your email soon.",
      eType: 'Pick a type of video.', eEmail: 'Enter your email so I can reply.', eLen: 'Add the length and your budget.',
      ready: 'Your message is ready. Pick how to send it:',
      failed: "Your message may not have arrived. To be sure, send it another way:",
      gmail: 'Send with Gmail', wa: 'Send on WhatsApp', copy: 'Copy the message', copied: 'Copied',
      subject: 'New video project', labels: ['Email', 'Type', 'Length', 'Budget', 'Details'], money: '$%', play: 'Play timeline', pause: 'Pause timeline',
    },
    foot: 'ftq, video editing and motion design',
  },
  ar: {
    file: 'ar.html', path: 'ar.html', dir: 'rtl', other: { href: './', lang: 'en', label: 'English' }, home: 'ar.html',
    title: 'ftq | مونتير فيديو وموشن جرافيك مستقل',
    desc: 'ftq اديتور مستقل لوثائقيات يوتيوب والڤلوقات وفيديوهات الألعاب والريلز والإعلانات، مع موشن جرافيك وتصميم شعارات ومنشورات. شاهد الأعمال وابدأ مشروعك.',
    skip: 'انتقل إلى المحتوى',
    nav: { work: 'الأعمال', services: 'الخدمات', contact: 'تواصل' },
    h1: 'مونتاج وموشن جرافيك يشدّ المشاهد حتى آخر ثانية',
    second: 'الاديتور الثاني لـ',
    lead: 'أنا ftq، اديتور مستقل. أعمل على وثائقيات يوتيوب الطويلة والڤلوقات وفيديوهات الألعاب والريلز والإعلانات، وأصمّم شعارات ومنشورات سوشيال ميديا للمشاريع الصغيرة.',
    open: 'متاح لمشاريع جديدة',
    start: 'ابدأ مشروعاً', wa: 'راسلني على واتساب',
    cats: { doc: 'وثائقي', vlog: 'ڤلوق', game: 'ألعاب', ad: 'إعلان' },
    watch: 'شاهد الفيديو', play: 'تشغيل التايم لاين', pause: 'إيقاف التايم لاين', scrub: 'تحرّك على التايم لاين', timeline: 'تايم لاين أعمالي',
    close: 'إغلاق الفيديو', onYt: 'افتح في يوتيوب', onIg: 'يفتح إنستغرام',
    workH: 'أعمال اشتغلت عليها',
    servH: 'الخدمات',
    services: [
      ['مونتاج يوتيوب', 'مونتاج طويل بإيقاع مدروس، زووم، لقطات داعمة، ترجمة وتصميم صوتي.'],
      ['ريلز وشورتس', 'فيديوهات عمودية لإنستغرام وتيك توك بخطّاف قوي من أول ثانية.'],
      ['موشن جرافيك', 'عناوين متحركة، بطاقات أسماء، خطوط زمنية وشروحات بأسلوب وثائقي.'],
      ['تصميم الهوية والمنشورات', 'شعارات وقوائم ومنشورات سوشيال ميديا تتناسق مع فيديوهاتك.'],
    ],
    toolsH: 'الأدوات',
    tools: [['Pr', 'Premiere Pro', 'مونتاج، صوت، تلوين'], ['Ae', 'After Effects', 'موشن جرافيك، تحريك'], ['Ps', 'Photoshop', 'صور مصغّرة، قصّ، تصميم']],
    procH: 'طريقة العمل',
    process: [
      ['الفكرة', 'أرسل لقطاتك أو السكربت أو الفكرة، والأسلوب الذي تريده.'],
      ['النسخة الأولى', 'أرسل لك نسخة أولى خلال أيام قليلة.'],
      ['التعديلات', 'تخبرني بما تريد تغييره وأعدّله.'],
      ['التسليم', 'تستلم الملفات النهائية جاهزة للنشر.'],
    ],
    ctH: 'ابدأ مشروعاً',
    ctP: 'أرسل لي لقطاتك أو علامتك التجارية أو فكرتك. أقدّم مونتاجاً لفيديو واحد أو باقات شهرية لصنّاع المحتوى والمشاريع التي تنشر كل أسبوع.',
    ig: 'إنستغرام', waShort: 'واتساب', em: 'البريد',
    form: {
      type: 'ما نوع الفيديو؟', types: ['وثائقي', 'ڤلوق', 'ألعاب', 'ريل / شورت', 'إعلان', 'أخرى'],
      email: 'بريدك الإلكتروني', len: 'مدة الفيديو', lenPh: '10 دقائق', bud: 'الميزانية (ريال سعودي)', budPh: '750', cur: 'ر.س',
      msg: 'تفاصيل أخرى؟ (اختياري)', send: 'أرسل الطلب',
    },
    js: {
      sending: 'جارٍ الإرسال...', send: 'أرسل الطلب', sent: 'تم الإرسال. سأرد على بريدك قريباً.',
      eType: 'اختر نوع الفيديو.', eEmail: 'اكتب بريدك لأتمكن من الرد.', eLen: 'أضف المدة والميزانية.',
      ready: 'رسالتك جاهزة. اختر طريقة إرسالها:',
      failed: 'قد لا تكون رسالتك وصلت. للتأكد، أرسلها بطريقة أخرى:',
      gmail: 'أرسل عبر Gmail', wa: 'أرسل عبر واتساب', copy: 'انسخ الرسالة', copied: 'تم النسخ',
      subject: 'مشروع فيديو جديد', labels: ['البريد', 'النوع', 'المدة', 'الميزانية', 'التفاصيل'], money: '% ر.س', play: 'تشغيل التايم لاين', pause: 'إيقاف التايم لاين',
    },
    foot: 'ftq، مونتاج فيديو وموشن جرافيك',
  },
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

function page(l) {
  const t = TEXT[l];
  const vids = VIDEOS.map(v => ({ ...v, t: typeof v.title === 'string' ? v.title : v.title[l], href: v.yt ? `https://www.youtube.com/watch?v=${v.yt}` : v.url }));
  const total = vids.length * SECONDS_PER_CLIP;
  const first = vids[0];
  const url = BASE + t.path;
  const ld = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', url, inLanguage: l,
    mainEntity: { '@type': 'Person', name: 'ftq', alternateName: 'ftq_.8', jobTitle: l === 'ar' ? 'مونتير فيديو' : 'Video editor', description: t.desc, url: BASE, image: BASE + 'img/ftq.jpg', sameAs: [INSTAGRAM] },
  };

  const frames = vids.map((v, i) => `<img src="${v.img}" alt=""${v.tall ? ' class="tall"' : ''}${i ? ' loading="lazy"' : ' data-on'} width="${v.tall ? 360 : 800}" height="${v.tall ? 640 : 450}">`).join('');
  const lanes = CATS.map(c => `<div class="lane-name">${esc(t.cats[c])}</div><div class="lane">${vids.map((v, i) => v.cat !== c ? '' :
    `<button type="button" class="clip" data-i="${i}" aria-label="${esc(v.t)}" style="left:${(i / vids.length * 100).toFixed(4)}%;width:${(100 / vids.length).toFixed(4)}%;background-image:url(${v.img})"></button>`).join('')}</div>`).join('');
  const cards = vids.map((v, i) => `<li><a class="card" href="${v.href}" target="_blank" rel="noopener" data-i="${i}">
<span class="thumb${v.tall ? ' is-tall' : ''}"><img src="${v.img}" alt="" loading="lazy" width="${v.tall ? 360 : 800}" height="${v.tall ? 640 : 450}"></span>
<span class="kind">${esc(t.cats[v.cat])}</span>
<h3 dir="auto">${esc(v.t)}</h3>
<span class="by"><bdi>${esc(v.by)}</bdi></span></a></li>`).join('\n');

  return `<!DOCTYPE html>
<html lang="${l}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${BASE}">
<link rel="alternate" hreflang="ar" href="${BASE}ar.html">
<link rel="alternate" hreflang="x-default" href="${BASE}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}img/share.png">
<meta property="og:locale" content="${l === 'ar' ? 'ar_SA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#d8d3bd" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#24231f" media="(prefers-color-scheme: dark)">
<link rel="icon" type="image/jpeg" href="img/ftq.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@200..600&family=Share+Tech+Mono&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<nav class="nav" aria-label="ftq">
<a class="logo" href="${t.home}"><img src="img/ftq.jpg" alt="" width="36" height="36">ftq</a>
<a class="nav-link opt" href="#work">${esc(t.nav.work)}</a>
<a class="nav-link opt" href="#services">${esc(t.nav.services)}</a>
<a class="nav-link" href="#contact">${esc(t.nav.contact)}</a>
<a class="lang" href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a>
</nav>

<main id="main">
<section class="hero">
<h1>${esc(t.h1)}</h1>

<div class="stage">
<a class="monitor" id="monitor" href="${first.href}" target="_blank" rel="noopener" data-i="0" aria-label="${esc(t.watch + ': ' + first.t)}">
${frames}<span class="big-play" aria-hidden="true"></span></a>
<div class="now"><div><strong id="nowTitle" dir="auto">${esc(first.t)}</strong><span id="nowBy"><bdi>${esc(first.by)}</bdi></span></div>
<span class="tc" id="tc" dir="ltr" aria-hidden="true">00:00:00:00</span></div>
</div>

<div class="timeline" dir="ltr" role="group" aria-label="${esc(t.timeline)}">
<button type="button" class="toggle" id="toggle" aria-label="${esc(t.play)}"></button>
<div class="ruler"><input type="range" id="scrub" min="0" max="${total}" step="0.04" value="0" aria-label="${esc(t.scrub)}"></div>
${lanes}
<div class="head-box" aria-hidden="true"><i id="head"></i></div>
</div>

<div class="intro">
<p>${esc(t.lead)}</p>
<div class="facts"><a class="who" href="https://youtube.com/@m.al3alam" target="_blank" rel="noopener"><img src="img/m3alam.jpg" alt="" width="52" height="52"><span>${esc(t.second)}<b lang="ar" dir="rtl">مدير العالم</b></span></a><p class="open">${esc(t.open)}</p></div>
<div class="cta"><a class="btn fill" href="#contact">${esc(t.start)}</a><a class="btn" href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${esc(t.wa)}</a></div>
</div>
</section>

<section class="band alt" id="work">
<h2>${esc(t.workH)}</h2>
<ul class="cards">
${cards}
</ul>
</section>

<section class="band" id="services">
<h2>${esc(t.servH)}</h2>
<dl class="services">
${t.services.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('\n')}
</dl>
<h3 class="tools-h">${esc(t.toolsH)}</h3>
<ul class="tools">
${t.tools.map(([i, a, b]) => `<li><span class="ic" aria-hidden="true">${i}</span><span><b lang="en" dir="ltr">${a}</b>${esc(b)}</span></li>`).join('\n')}
</ul>
</section>

<section class="band inv" id="process">
<h2>${esc(t.procH)}</h2>
<ol class="steps">
${t.process.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('\n')}
</ol>
</section>

<section class="band contact" id="contact">
<div>
<h2>${esc(t.ctH)}</h2>
<p class="big">${esc(t.ctP)}</p>
<ul class="ways">
<li><a href="${INSTAGRAM}" target="_blank" rel="noopener">${esc(t.ig)}<span dir="ltr">@ftq_.8</span></a></li>
<li><a href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${esc(t.waShort)}<span dir="ltr">+213 778 10 37 34</span></a></li>
<li><a href="mailto:${EMAIL}">${esc(t.em)}<span dir="ltr">${EMAIL}</span></a></li>
</ul>
</div>
<form id="req" novalidate action="mailto:${EMAIL}" method="post" enctype="text/plain">
<fieldset><legend>${esc(t.form.type)}</legend>
<div class="chips">${t.form.types.map((x, i) => `<label><input type="radio" name="type" value="${esc(x)}"${i ? '' : ' aria-describedby="eType"'}><span>${esc(x)}</span></label>`).join('')}</div>
<p class="err" id="eType" role="alert"></p></fieldset>
<label for="fEmail">${esc(t.form.email)}</label>
<input id="fEmail" name="email" type="email" autocomplete="email" placeholder="name@gmail.com" dir="ltr" aria-describedby="eEmail">
<p class="err" id="eEmail" role="alert"></p>
<div class="two">
<div><label for="fLen">${esc(t.form.len)}</label><input id="fLen" name="length" placeholder="${esc(t.form.lenPh)}" aria-describedby="eLen"></div>
<div><label for="fBud">${esc(t.form.bud)}</label><div class="money"><span aria-hidden="true">${t.form.cur}</span><input id="fBud" name="budget" inputmode="decimal" placeholder="${t.form.budPh}" aria-describedby="eLen"></div></div>
</div>
<p class="err" id="eLen" role="alert"></p>
<label for="fMsg">${esc(t.form.msg)}</label>
<textarea id="fMsg" name="details" rows="4"></textarea>
<button class="btn fill" id="send">${esc(t.form.send)}</button>
<div id="result" role="status"></div>
</form>
</section>
</main>

<footer>${esc(t.foot)}</footer>

<dialog id="player" aria-labelledby="pTitle">
<div class="p-bar"><strong id="pTitle" dir="auto"></strong><button type="button" id="pClose" aria-label="${esc(t.close)}">&#215;</button></div>
<div class="p-frame" id="pFrame"></div>
<a id="pLink" target="_blank" rel="noopener">${esc(t.onYt)}</a>
</dialog>

<script type="application/json" id="data">${json({ lang: l, email: EMAIL, phone: PHONE, key: FORM_KEY, sec: SECONDS_PER_CLIP, watch: t.watch, js: t.js, videos: vids.map(v => ({ t: v.t, by: v.by, href: v.href, yt: v.yt || '' })) })}</script>
<script src="app.js" defer></script>
</body>
</html>
`;
}

for (const l of ['en', 'ar']) writeFileSync(new URL(TEXT[l].file, import.meta.url), page(l));
writeFileSync(new URL('robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'ar.html'].map(p => `<url><loc>${BASE}${p}</loc><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/><xhtml:link rel="alternate" hreflang="ar" href="${BASE}ar.html"/></url>`).join('\n')}
</urlset>
`);
console.log('Built for', BASE);
