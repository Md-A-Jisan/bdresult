// ============================================================================
// home-page.js — bdresult.me homepage (students.bd-style education hub)
// Called from build.js after the admission calendar is built (needs ADM.upcoming).
// Only real content is shown: empty sections are skipped, nothing says "coming soon".
// ============================================================================
module.exports = function ({ w, layout, esc, posts, activeCats, cat, U, S, ORG, ADM, fmt, sameAs }) {
  // the homepage shows only indexable posts (noindex = thin/expired posts that are being improved)
  posts = posts.filter((p) => !p.noindex);
  const TOOLS = [
    ['বোর্ড রেজাল্ট', '/board-result/', 'SSC, HSC, দাখিল ও আলিম রেজাল্ট এক পেজে'],
    ['SSC রেজাল্ট', '/ssc-result/', 'রোল ও রেজিস্ট্রেশন দিয়ে মার্কশিটসহ'],
    ['HSC রেজাল্ট', '/hsc-result/', 'সব বোর্ডের HSC ও সমমান ফলাফল'],
    ['NU রেজাল্ট', '/nu-result/', 'অনার্স ও ডিগ্রি বর্ষভিত্তিক ফলাফল'],
    ['ভর্তি ক্যালেন্ডার', '/admission-calendar/', 'বিশ্ববিদ্যালয় ভর্তি পরীক্ষার তারিখ ও আবেদন'],
    ['SSC GPA ক্যালকুলেটর', '/ssc-gpa-calculator/', '৪র্থ বিষয়সহ নির্ভুল GPA হিসাব'],
    ['শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি', '/institutions/', 'EIIN, ঠিকানা ও যাচাইকৃত তথ্য'],
    ['ফলাফল তুলনা', '/results/compare/', 'দুই প্রতিষ্ঠানের বোর্ড ফলাফল পাশাপাশি'],
    ['বাংলা টাইপিং টেস্ট', '/bangla-typing-test/', 'ইউনিকোড ও অভ্র ফোনেটিক মোড'],
    ['NU কভার পেজ', '/nu-assignment-cover-page/', 'অ্যাসাইনমেন্ট কভার পেজ PDF']
  ];
  const QUICK = TOOLS.filter((t) => ['/ssc-result/', '/hsc-result/', '/nu-result/', '/ssc-gpa-calculator/'].includes(t[1]));
  const TREND = [['বোর্ড রেজাল্ট', '/board-result/'], ['ভর্তি ক্যালেন্ডার', '/admission-calendar/'], ['NU রেজাল্ট', '/nu-result/'], ['SSC GPA', '/ssc-gpa-calculator/'], ['শিক্ষাপ্রতিষ্ঠান', '/institutions/']];
  const upcoming = (ADM && ADM.upcoming) || [];
  const latest = posts.slice(0, 12);
  // Filter tabs need posts of every category, not only the newest 12:
  // add up to 6 posts per category that are not in the newest 12 (hidden under "সব").
  const extra = [];
  activeCats.forEach((c) => {
    const inLatest = latest.filter((p) => p.category === c.slug).length;
    posts.filter((p) => p.category === c.slug && !latest.includes(p)).slice(0, Math.max(0, 6 - inLatest)).forEach((p) => extra.push(p));
  });
  const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

  const CSS = `<style>
.hm h2{font-size:21px;margin:0 0 4px}.hm .sub{color:#475569;margin:0 0 14px;font-size:15px}
.hm-sec{margin:34px 0}.hm-head{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.hm-head a.all{font-weight:600;font-size:14px;white-space:nowrap}
.hm-hero{background:linear-gradient(135deg,#064e3b 0%,#0e7a50 100%);color:#fff;border-radius:18px;padding:28px 22px;margin:10px 0 18px}
.hm-hero .pill{display:inline-block;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:3px 12px;font-size:13px}
.hm-hero h1{color:#fff;font-size:27px;line-height:1.45;margin:12px 0 8px}
.hm-hero p{color:#d1fae5;margin:0 0 14px;max-width:720px}
.hm-trend{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px}
.hm-trend span{color:#a7f3d0}.hm-trend a{color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);padding:4px 12px;border-radius:999px}
.hm-trend a:hover{background:rgba(255,255,255,.25)}
.hm-row{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:14px}
.hm-box{background:#fff;border:1px solid #d1fae5;border-radius:14px;padding:16px}
.hm-box h3{font-size:16px;margin:0 0 10px;color:#064e3b}
.hm-feat{display:block;background:#ecfdf5;border:1.5px solid #10b981;border-radius:14px;padding:16px;color:#064e3b}
.hm-feat strong{display:block;font-size:19px;margin-bottom:4px}.hm-feat em{font-style:normal;display:inline-block;margin-top:10px;background:#064e3b;color:#fff;padding:6px 14px;border-radius:8px;font-weight:600}
.hm-quick{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hm-quick a{display:block;border:1px solid #e2e8f0;border-radius:10px;padding:9px 10px;font-weight:600;font-size:14px;color:#064e3b;background:#f8fafc}
.hm-quick a small{display:block;font-weight:400;color:#64748b;font-size:12px}
.hm-tick{list-style:none;margin:0;padding:0}.hm-tick li{padding:7px 0;border-bottom:1px dashed #e2e8f0;font-size:14px}.hm-tick li:last-child{border:0}
.hm-tick time{display:block;color:#047857;font-size:12.5px;font-weight:600}
.hm-tabs{display:flex;gap:6px;overflow-x:auto;white-space:nowrap;padding-bottom:6px;margin-bottom:10px;scrollbar-width:none}
.hm-tabs::-webkit-scrollbar{display:none}
.hm-tabs button{flex:none;font:inherit;font-size:14px;font-weight:600;padding:4px 14px;border-radius:999px;border:1.5px solid var(--g);background:#fff;color:var(--g);cursor:pointer}
.hm-tabs button[aria-pressed=true]{background:var(--g);color:#fff}
.hm-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.hm-tools a{display:block;border:1px solid #d1fae5;border-radius:12px;padding:12px 14px;background:#fff;color:#0f172a}
.hm-tools a:hover{border-color:var(--g)}.hm-tools strong{display:block;color:#064e3b}.hm-tools span{font-size:13.5px;color:#475569}
.hm-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.hm-cats a{display:block;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:#f8fafc;color:#0f172a}
.hm-cats strong{color:#064e3b}.hm-cats b{float:right;background:#d1fae5;color:#064e3b;border-radius:999px;padding:0 9px;font-size:13px}
.hm-cats span{display:block;font-size:13.5px;color:#475569;margin-top:4px}
.hm-why{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.hm-why div{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:14px}.hm-why h3{font-size:16px;margin:0 0 6px;color:#064e3b}.hm-why p{margin:0;font-size:14.5px}
.hm-tags{display:flex;flex-wrap:wrap;gap:8px}.hm-tags a{border:1px solid #cbd5e1;border-radius:999px;padding:4px 12px;font-size:14px;background:#fff}
@media(max-width:900px){.hm-row{grid-template-columns:1fr}}
@media(max-width:600px){.hm-hero{padding:22px 16px;border-radius:14px}.hm-hero h1{font-size:22px}.hm h2{font-size:19px}}
</style>`;

  const tabs = activeCats.length > 1
    ? `<div class="hm-tabs" role="toolbar" aria-label="ক্যাটাগরি ফিল্টার"><button type="button" data-f="" aria-pressed="true">সব</button>${activeCats.map((c) => `<button type="button" data-f="${esc(c.slug)}" aria-pressed="false">${esc(c.name)}</button>`).join('')}</div>`
    : '';
  const cardHtml = (p, i, isExtra) => `<article class="card" data-cat="${esc(p.category)}"${p.lang === 'en' ? ' lang="en"' : ''}${isExtra ? ' data-extra="1" hidden' : ''}>${p.image ? `<a href="/${p.slug}/"><img src="${esc(p.image)}" alt="${esc(p.image_alt || p.title)}" ${i === 0 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'} width="400" height="225"></a>` : ''}<div><a class="tag" href="/category/${p.category}/">${esc(cat(p.category).name)}</a><h3><a href="/${p.slug}/">${esc(p.title)}</a></h3><time datetime="${p.date.toISOString()}">${fmt(p.date)}</time></div></article>`;

  const body = `${CSS}<div class="hm">
<section class="hm-hero">
  <span class="pill">শিক্ষা তথ্য, রেজাল্ট ও টুলস</span>
  <h1>বাংলাদেশের শিক্ষার্থীদের রেজাল্ট, ভর্তি ও শিক্ষা তথ্যের নির্ভরযোগ্য ঠিকানা</h1>
  <p>SSC, HSC ও জাতীয় বিশ্ববিদ্যালয়ের রেজাল্ট চেকার, বিশ্ববিদ্যালয় ভর্তি পরীক্ষার ক্যালেন্ডার, GPA ক্যালকুলেটর এবং যাচাইকৃত শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি — অফিসিয়াল সূত্র মিলিয়ে, বাংলা ও ইংরেজি দুই ভাষায়।</p>
  <div class="hm-trend"><span>ট্রেন্ডিং:</span>${TREND.map((t) => `<a href="${t[1]}">${esc(t[0])}</a>`).join('')}</div>
</section>

<div class="hm-row">
  <a class="hm-feat" href="/board-result/"><strong>SSC, HSC ও সমমান রেজাল্ট</strong>সব শিক্ষা বোর্ডের রেজাল্ট মার্কশিটসহ দেখার পেজ। রোল, রেজিস্ট্রেশন ও পরীক্ষার সাল দিন।<br><em>রেজাল্ট দেখুন →</em></a>
  <div class="hm-box"><h3>দ্রুত টুলস</h3><div class="hm-quick">${QUICK.map((t) => `<a href="${t[1]}">${esc(t[0])}<small>${esc(t[2])}</small></a>`).join('')}</div></div>
  ${upcoming.length ? `<div class="hm-box"><h3>আসন্ন ভর্তি পরীক্ষা</h3><ul class="hm-tick">${upcoming.slice(0, 5).map((e) => `<li><time>${esc(e.d)}</time><a href="${e.u}">${esc(e.n)}</a></li>`).join('')}</ul><p style="margin:8px 0 0;font-size:14px"><a href="/admission-calendar/">পূর্ণ ক্যালেন্ডার →</a></p></div>` : ''}
</div>

${latest.length ? `<section class="hm-sec"><div class="hm-head"><div><h2>সর্বশেষ আপডেট ও গাইড</h2><p class="sub">ভর্তি, রেজাল্ট, বৃত্তি ও পড়াশোনার সর্বশেষ লেখা — bdresult.me সম্পাদকীয় ডেস্ক</p></div></div>${tabs}<div class="cards" id="hm-list">${latest.map((p, i) => cardHtml(p, i, false)).join('')}${extra.map((p) => cardHtml(p, 9, true)).join('')}</div><p id="hm-more" style="margin:12px 0 0;font-weight:600"></p></section>` : ''}

<section class="hm-sec"><div class="hm-head"><div><h2>শিক্ষা টুলস ও রিসোর্স</h2><p class="sub">রেজাল্ট চেকার, ক্যালকুলেটর ও ডিরেক্টরি — সব বিনামূল্যে</p></div></div>
<div class="hm-tools">${TOOLS.map((t) => `<a href="${t[1]}"><strong>${esc(t[0])}</strong><span>${esc(t[2])}</span></a>`).join('')}</div></section>

${activeCats.length ? `<section class="hm-sec"><div class="hm-head"><div><h2>বিষয় অনুযায়ী পড়ুন</h2><p class="sub">প্রতিটি বিভাগে কতগুলো লেখা আছে তা পাশে দেখানো হয়েছে</p></div></div>
<div class="hm-cats">${activeCats.map((c) => `<a href="/category/${c.slug}/"><strong>${esc(c.name)}</strong><b>${bnNum(posts.filter((p) => p.category === c.slug).length)}</b><span>${esc(c.desc || '')}</span></a>`).join('')}</div></section>` : ''}

<section class="hm-sec"><h2>কেন bdresult.me</h2><p class="sub">আমরা কীভাবে কাজ করি তা <a href="/about/">আমাদের সম্পর্কে</a> পেজে বিস্তারিত লেখা আছে</p>
<div class="hm-why">
<div><h3>অফিসিয়াল সূত্র মিলিয়ে প্রকাশ</h3><p>প্রতিটি তারিখ, ফি ও নিয়ম শিক্ষা বোর্ড, বিশ্ববিদ্যালয় বা মন্ত্রণালয়ের নোটিশ দেখে লেখা হয় এবং লেখায় সূত্রের লিংক থাকে।</p></div>
<div><h3>সম্পাদকীয় ডেস্কের দায়িত্ব</h3><p>সব লেখা <a href="/author/editorial-desk/">bdresult.me সম্পাদকীয় ডেস্ক</a> প্রকাশ ও হালনাগাদ করে; নতুন নোটিশ এলে লেখা আপডেট হয়।</p></div>
<div><h3>ভুল পেলে সংশোধন</h3><p>কোনো তথ্য ভুল মনে হলে <a href="/contact/">যোগাযোগ পেজ</a> থেকে জানান — যাচাই করে দ্রুত সংশোধন করা হয়।</p></div>
</div></section>

<section class="hm-sec"><h2>জনপ্রিয় সার্চ</h2><div class="hm-tags">${[['SSC রেজাল্ট', '/ssc-result/'], ['HSC রেজাল্ট', '/hsc-result/'], ['দাখিল রেজাল্ট', '/dakhil-result/'], ['আলিম রেজাল্ট', '/alim-result/'], ['NU অনার্স রেজাল্ট', '/nu-result/'], ['ঢাবি ভর্তি পরীক্ষা', '/admission-calendar/'], ['GPA ক্যালকুলেটর', '/ssc-gpa-calculator/'], ...activeCats.map((c) => [c.name, `/category/${c.slug}/`])].map((t) => `<a href="${t[1]}">${esc(t[0])}</a>`).join('')}</div></section>
</div>
<script>(function(){var b=document.querySelectorAll('.hm-tabs button'),l=document.querySelectorAll('#hm-list .card');b.forEach(function(x){x.addEventListener('click',function(){var f=x.getAttribute('data-f');b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});l.forEach(function(c){var ok=f?c.getAttribute('data-cat')===f:!c.hasAttribute('data-extra');c.hidden=!ok;c.style.display=ok?'':'none'});var m=document.getElementById('hm-more');if(m)m.innerHTML=f?'<a href="/category/'+f+'/">'+x.textContent+' বিভাগের সব লেখা দেখুন →</a>':''})})})()</script>`;

  w('index.html', layout({
    title: `${S.name}.me — SSC, HSC, NU রেজাল্ট, ভর্তি ও শিক্ষা তথ্য`,
    desc: S.description,
    p: '/',
    body,
    schema: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: S.name, url: U + '/', inLanguage: 'bn-BD', publisher: ORG, potentialAction: { '@type': 'SearchAction', target: U + '/institutions/?q={q}', 'query-input': 'required name=q' } },
      { '@context': 'https://schema.org', ...ORG, ...(sameAs.length ? { sameAs } : {}), ...(S.email ? { email: S.email } : {}) },
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'সর্বশেষ আপডেট', itemListElement: latest.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${U}/${p.slug}/`, name: p.title })) }
    ]
  }));
};
