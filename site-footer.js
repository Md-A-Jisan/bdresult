// ============================================================================
// site-footer.js — ONE footer for the whole site (build.js pages, static tool
// pages and worker-rendered pages). Self-contained CSS so it also works on pages
// that do not load /assets/style.css. Edit links / socials here only.
// ============================================================================
const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=61596747036588',
  telegram: 'https://t.me/+j1zTYEKVmuE2ZTg1',
  email: 'contact@bdresult.me'
};

const ICON = {
  facebook: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.09 24 12.07z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16-1.97 9.29c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.4c-.16.16-.3.3-.61.3l.21-3.05 5.56-5.02c.24-.21-.05-.33-.37-.12l-6.87 4.33-2.96-.92c-.64-.2-.66-.64.14-.95l11.57-4.46c.54-.2 1.01.13.84.9z"/></svg>',
  email: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5-8-5V6l8 5 8-5v2.24z"/></svg>'
};

// Social buttons (also used on About / Contact pages through the markdown HTML)
const socialLinks = (cls = 'sfo-soc') => `<div class="${cls}">
<a href="${SOCIAL.facebook}" target="_blank" rel="noopener me" aria-label="bdresult.me Facebook পেজ" title="Facebook">${ICON.facebook}<span>Facebook</span></a>
<a href="${SOCIAL.telegram}" target="_blank" rel="noopener" aria-label="bdresult.me Telegram চ্যানেল" title="Telegram">${ICON.telegram}<span>Telegram</span></a>
<a href="mailto:${SOCIAL.email}" aria-label="ইমেইল করুন" title="Email">${ICON.email}<span>Email</span></a>
</div>`;

const CSS = `<style>
.sfo{margin-top:36px;padding:0;background:#064e3b;color:#d1fae5;font:400 15px/1.75 "Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;text-align:left}
.sfo a{color:#fff;text-decoration:none}.sfo a:hover{color:#6ee7b7}
.sfo-in{max-width:1180px;margin:0 auto;padding:30px 18px 10px;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:26px}
.sfo h2{font-size:16px;color:#fff;margin:0 0 10px;font-weight:700}
.sfo ul{list-style:none;margin:0;padding:0}.sfo li{margin:3px 0}
.sfo-brand{font-size:20px;font-weight:700;color:#fff}.sfo-brand span{color:#6ee7b7}
.sfo p{margin:8px 0}
.sfo-soc{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.sfo-soc a{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);font-size:14px;color:#fff}
.sfo-soc a:hover{background:#fff;color:#064e3b}
.sfo-bot{border-top:1px solid rgba(255,255,255,.15);text-align:center;padding:12px 18px;font-size:13.5px;color:#a7f3d0}
@media(max-width:860px){.sfo-in{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.sfo-in{grid-template-columns:1fr;gap:18px}}
@media print{.sfo{display:none}}
</style>`;

const TOOLS = [
  ['বোর্ড রেজাল্ট', '/board-result/'], ['NU রেজাল্ট', '/nu-result/'], ['ভর্তি ক্যালেন্ডার', '/admission-calendar/'],
  ['SSC GPA ক্যালকুলেটর', '/ssc-gpa-calculator/'], ['শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি', '/institutions/'], ['বাংলা টাইপিং টেস্ট', '/bangla-typing-test/']
];
const PAGES = [
  ['আমাদের সম্পর্কে', '/about/'], ['যোগাযোগ', '/contact/'], ['সম্পাদকীয় ডেস্ক', '/author/editorial-desk/'],
  ['প্রাইভেসি পলিসি', '/privacy-policy/'], ['কুকি পলিসি', '/cookie-policy/'], ['শর্তাবলি', '/terms/'], ['ডিসক্লেইমার', '/disclaimer/']
];
const li = (a) => a.map((x) => `<li><a href="${x[1]}">${x[0]}</a></li>`).join('');

function siteFooter({ name = 'bdresult', cls = '' } = {}) {
  return `${CSS}<footer class="sfo${cls ? ' ' + cls : ''}">
<div class="sfo-in">
  <div>
    <div class="sfo-brand">${name}<span>.me</span></div>
    <p>SSC, HSC ও NU রেজাল্ট, বিশ্ববিদ্যালয় ভর্তি ক্যালেন্ডার, বৃত্তি ও শিক্ষাপ্রতিষ্ঠানের যাচাইকৃত তথ্য — অফিসিয়াল সূত্র মিলিয়ে, বাংলা ও ইংরেজিতে।</p>
    ${socialLinks()}
  </div>
  <div><h2>শিক্ষা টুলস</h2><ul>${li(TOOLS)}</ul></div>
  <div><h2>গুরুত্বপূর্ণ লিংক</h2><ul>${li(PAGES)}</ul></div>
  <div><h2>যোগাযোগ</h2><ul>
    <li><a href="mailto:${SOCIAL.email}">${SOCIAL.email}</a></li>
    <li><a href="${SOCIAL.facebook}" target="_blank" rel="noopener">Facebook পেজ</a></li>
    <li><a href="${SOCIAL.telegram}" target="_blank" rel="noopener">Telegram চ্যানেল</a></li>
    <li>পরিচালনা: মোঃ অ. জিসান, যশোর</li>
  </ul></div>
</div>
<div class="sfo-bot">© ${new Date().getFullYear()} ${name}.me — কোনো সরকারি প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট নয়। গুরুত্বপূর্ণ সিদ্ধান্তের আগে অফিসিয়াল নোটিশ দেখে নিন।</div>
</footer>`;
}

module.exports = siteFooter;
module.exports.siteFooter = siteFooter;
module.exports.socialLinks = socialLinks;
module.exports.SOCIAL = SOCIAL;
