// ============================================================================
// page-404.js — custom 404 page (dist/404.html). The worker serves it with a real
// 404 status. It shows the requested URL, suggests pages whose address looks
// similar (from /search.json), popular tools and the latest posts.
// ============================================================================
module.exports = function ({ w, layout, posts, esc }) {
  const latest = posts.filter((p) => !p.noindex).slice(0, 6);
  const TOOLS = [
    ['🎓', 'বোর্ড রেজাল্ট', '/board-result/'], ['📘', 'NU রেজাল্ট', '/nu-result/'], ['🗓️', 'ভর্তি ক্যালেন্ডার', '/admission-calendar/'],
    ['🧮', 'SSC GPA ক্যালকুলেটর', '/ssc-gpa-calculator/'], ['🏫', 'শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি', '/institutions/'], ['⌨️', 'বাংলা টাইপিং টেস্ট', '/bangla-typing-test/']
  ];
  const body = `<style>
.e404{text-align:center;padding:26px 10px 8px}
.e404 .big{font-size:88px;line-height:1;font-weight:800;margin:0 auto;background:linear-gradient(135deg,#064e3b,#10b981);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:4px}
.e404 h1{font-size:24px;margin:10px 0 6px}
.e404 p{color:#475569;margin:6px auto;max-width:560px}
.e404 code{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;padding:2px 8px;word-break:break-all;font-size:14px}
.e404-act{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:18px 0 6px}
.e404-act a{padding:9px 18px;border-radius:10px;font-weight:600;border:1.5px solid var(--g)}
.e404-act a.pri{background:var(--g);color:#fff}
.e404-box{max-width:860px;margin:26px auto 0}
.e404-box h2{font-size:18px;margin:0 0 10px}
.e404-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.e404-tools a{display:flex;gap:8px;align-items:center;border:1px solid #d1fae5;border-radius:12px;padding:10px 12px;background:#fff;font-weight:600}
.e404-tools a:hover{border-color:var(--g)}
.e404-list{list-style:none;padding:0;margin:0}.e404-list li{padding:8px 0;border-bottom:1px dashed #e2e8f0}
#e404-sug{display:none;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px 16px;text-align:left}
</style>
<section class="e404">
  <p class="big">৪০৪</p>
  <h1>দুঃখিত, পেজটি খুঁজে পাওয়া যায়নি</h1>
  <p>আপনি যে ঠিকানায় এসেছেন <code id="e404-path">—</code> সেটি হয়তো সরিয়ে নেওয়া হয়েছে, নাম বদলেছে, বা লিংকে টাইপের ভুল আছে।</p>
  <div class="e404-act"><a class="pri" href="/">🏠 হোমে যান</a><a href="/board-result/">রেজাল্ট দেখুন</a><a href="/contact/">ভাঙা লিংক জানান</a></div>
</section>
<div class="e404-box" id="e404-sug"><h2>আপনি সম্ভবত এগুলো খুঁজছেন</h2><ul class="e404-list" id="e404-sug-list"></ul></div>
<div class="e404-box"><h2>জনপ্রিয় টুলস</h2><div class="e404-tools">${TOOLS.map((t) => `<a href="${t[2]}"><span aria-hidden="true">${t[0]}</span>${esc(t[1])}</a>`).join('')}</div></div>
${latest.length ? `<div class="e404-box"><h2>সর্বশেষ লেখা</h2><ul class="e404-list">${latest.map((p) => `<li><a href="/${p.slug}/">${esc(p.title)}</a></li>`).join('')}</ul></div>` : ''}
<script>(function(){var p=location.pathname;var el=document.getElementById('e404-path');if(el)el.textContent=decodeURIComponent(p);
var words=p.toLowerCase().split(/[^a-z0-9\\u0980-\\u09ff]+/).filter(function(x){return x.length>2&&!/^(html|index|www)$/.test(x)});if(!words.length)return;
fetch('/search.json').then(function(r){return r.json()}).then(function(d){var s=d.map(function(x){var h=(x.u+' '+x.t).toLowerCase(),n=0;words.forEach(function(w){if(h.indexOf(w)>-1)n++});return{x:x,n:n}}).filter(function(o){return o.n>0}).sort(function(a,b){return b.n-a.n}).slice(0,5);
if(!s.length)return;var ul=document.getElementById('e404-sug-list');s.forEach(function(o){var li=document.createElement('li'),a=document.createElement('a');a.href=o.x.u;a.textContent=o.x.t;li.appendChild(a);ul.appendChild(li)});document.getElementById('e404-sug').style.display='block'}).catch(function(){})})();</script>`;
  w('404.html', layout({ title: 'পেজ পাওয়া যায়নি (৪০৪) | bdresult', desc: 'আপনি যে পেজটি খুঁজছেন সেটি পাওয়া যায়নি। হোম, রেজাল্ট টুলস বা সর্বশেষ লেখা থেকে খুঁজে নিন।', p: '/404.html', noindex: 1, body }));
};
