// nu-cover-page-page.js - NU assignment cover page generator (/nu-assignment-cover-page/)
// Built by build.js through the site's own layout(), so the shared header, footer, canonical/OG tags
// and AdSense head code are exactly the same as every other page. Nothing in layout()/site-header.js is changed.
// Tool markup: nu-cover-page-app.html | Tool CSS (scoped under #nucp): nu-cover-page.css | Tool JS: assets/nu-cover-page.js
const fs = require('fs');
module.exports = ({ w, layout, bc, U, S, ORG }) => {
  const URL_PATH = '/nu-assignment-cover-page/';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TITLE = `এনইউ অ্যাসাইনমেন্ট কভার পেজ জেনারেটর - ফ্রি PDF ডাউনলোড | ${S.name}`;
  const DESC = 'জাতীয় বিশ্ববিদ্যালয়ের অ্যাসাইনমেন্টের কভার পেজ ফ্রিতে বানান। কলেজ, কোর্স, শিক্ষার্থী ও শিক্ষকের তথ্য দিয়ে বাংলা বা ইংরেজিতে A4 PDF ডাউনলোড বা প্রিন্ট করুন।';
  const PUBLISHED = '2026-12-04';

  const FAQ = [
    ['এনইউ অ্যাসাইনমেন্টের কভার পেজ কীভাবে বানাব?', 'প্রথমে কভার পেজের ভাষা (বাংলা বা ইংরেজি) বেছে নিন। এরপর কলেজ ও কোর্সের তথ্য, শিক্ষার্থীর তথ্য, শিক্ষকের তথ্য ও জমা দেওয়ার তারিখ লিখুন। ডান পাশের প্রিভিউতে কভার পেজ সাথে সাথে বদলে যাবে। শেষে "Download A4 PDF" চাপলে PDF নামবে, অথবা প্রিন্ট করে নিতে পারবেন।'],
    ['কভার পেজ কি বাংলা ও ইংরেজি দুই ভাষাতেই বানানো যায়?', 'হ্যাঁ। টুলের শুরুতে ভাষা বেছে নিলে কভার পেজের লেবেলগুলো (যেমন নাম, রোল নম্বর, জমা দেওয়ার তারিখ) ওই ভাষায় আসে। আপনি ঘরে যা লিখবেন তা যেমন লিখবেন তেমনই থাকবে, তাই কলেজের নাম বা বিষয় নিজের পছন্দের ভাষায় লিখতে পারবেন।'],
    ['কলেজের লোগো যোগ করা যায় কি?', 'যায়। "লোগোসহ" বা "লোগো ছাড়া" - যেকোনো একটি ধরন বেছে নিতে পারবেন। লোগোসহ বেছে নিলে নিজের ডিভাইস থেকে কলেজের লোগোর ছবি আপলোড করে পুরোনো লোগো বদলে নিতে পারবেন। ছবিটি আপনার ব্রাউজারেই থাকে, কোনো সার্ভারে যায় না।'],
    ['টুলে আগে থেকে যে কলেজের নাম ও লোগো দেখাচ্ছে, সেটা কি বদলানো যাবে?', 'হ্যাঁ। শুরুতে দেখানো কলেজের নাম, অধিভুক্তি লাইন, বিভাগ ও লোগো শুধু নমুনা হিসেবে দেওয়া। আপনার নিজের কলেজ ও বিভাগের তথ্য লিখে দিলে কভার পেজে সেটাই আসবে, লোগো বদলে নিন বা বাদ দিন।'],
    ['একাধিক শিক্ষকের নাম দেওয়া যায় কি?', 'যায়। "Add another teacher" বাটনে চাপ দিয়ে আরেকজন শিক্ষকের নাম, পদবি ও বিভাগ যোগ করতে পারবেন। প্রয়োজন না হলে বাড়তি ঘরটি মুছে ফেলা যায়।'],
    ['PDF ডাউনলোড না হলে কী করব?', 'প্রথমে ইন্টারনেট সংযোগ দেখুন, কারণ PDF বানানোর অংশটি অনলাইন থেকে লোড হয়। তারপর আবার চেষ্টা করুন। কম্পিউটারে হলে "Print" বাটন চেপে প্রিন্টারের জায়গায় "Save as PDF" বেছে নিলেও একই কভার পেজ পাবেন। মোবাইলে সমস্যা হলে Chrome বা অন্য আপডেট করা ব্রাউজারে চেষ্টা করুন।'],
    ['আমার দেওয়া তথ্য কি আপনাদের সার্ভারে জমা হয়?', 'না। নাম, রোল, রেজিস্ট্রেশন নম্বরসহ আপনার লেখা সব তথ্য ও আপলোড করা লোগো শুধু আপনার ব্রাউজারে প্রসেস হয়, আমাদের সার্ভারে পাঠানো বা জমা রাখা হয় না। ব্রাউজার শুধু মনে রাখে আপনি কোন ভাষা বেছেছিলেন।'],
    ['এটি কি জাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল কভার পেজ ফরম্যাট?', 'না। এটি একটি সহায়ক টুল, জাতীয় বিশ্ববিদ্যালয় বা কোনো কলেজের অফিসিয়াল সেবা নয়। অনেক বিভাগ বা শিক্ষক কভার পেজের নিজস্ব নিয়ম দেন, তাই জমা দেওয়ার আগে আপনার বিভাগের নির্দেশনার সাথে মিলিয়ে নিন।'],
    ['কভার পেজ কোন সাইজে হয়?', 'কভার পেজ A4 সাইজে (পোর্ট্রেট) তৈরি হয়, তাই সরাসরি প্রিন্ট করা বা অ্যাসাইনমেন্টের প্রথম পাতা হিসেবে PDF-এ জুড়ে দেওয়া যায়।']
  ];

  const FIELDS = ['কলেজের নাম, অধিভুক্তি লাইন ও বিভাগ', 'কোর্স কোড ও কোর্সের শিরোনাম', 'অ্যাসাইনমেন্টের বিষয়', 'শিক্ষার্থীর নাম, রোল নম্বর, রেজিস্ট্রেশন নম্বর, সেশন, বর্ষ ও বিভাগ', 'শিক্ষকের নাম, পদবি ও বিভাগ (একাধিক শিক্ষক যোগ করা যায়)', 'জমা দেওয়ার তারিখ'];

  const CSS = fs.readFileSync('nu-cover-page.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '');
  const APP = fs.readFileSync('nu-cover-page-app.html', 'utf8');
  const FONT = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;700&family=Hind+Siliguri:wght@400;500;600&display=swap';
  const HEAD = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONT}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${FONT}"></noscript><style>${CSS}.nu-top h1{color:var(--g);line-height:1.45;font-size:26px;margin:6px 0 8px}.nu-top .lead{margin:0 0 14px}.nu-seo h2{color:var(--g);border-left:4px solid var(--g2);padding-left:10px;font-size:21px;line-height:1.5;margin:28px 0 8px}@media(max-width:480px){.nu-top h1{font-size:22px}}</style>`;

  const body = `<nav class="crumbs nu-top" aria-label="Breadcrumb" style="font-size:13.5px;color:#475569;margin:6px 0"><a href="/">হোম</a> › <span aria-current="page">এনইউ অ্যাসাইনমেন্ট কভার পেজ জেনারেটর</span></nav>
<div class="nu-top"><h1>এনইউ অ্যাসাইনমেন্ট কভার পেজ জেনারেটর - বাংলা ও ইংরেজি, ফ্রি PDF</h1>
<p class="lead">জাতীয় বিশ্ববিদ্যালয়ের (এনইউ) অধিভুক্ত কলেজের অ্যাসাইনমেন্টের জন্য কভার পেজ বানান কয়েক মিনিটে। ফর্ম পূরণ করলেই A4 কভার পেজ সাথে সাথে প্রিভিউতে দেখা যাবে; তারপর PDF ডাউনলোড বা প্রিন্ট করুন। কোনো রেজিস্ট্রেশন বা খরচ লাগে না।</p></div>
${APP}
<div class="nu-seo post">
<h2>কীভাবে কভার পেজ বানাবেন</h2>
<ol>
<li>কভার পেজ বাংলায় না ইংরেজিতে চান, সেটি বেছে নিন।</li>
<li>"লোগোসহ" বা "লোগো ছাড়া" ধরন ঠিক করুন; চাইলে নিজের কলেজের লোগো আপলোড করুন।</li>
<li>কলেজ ও কোর্সের তথ্য, শিক্ষার্থীর তথ্য ও শিক্ষকের তথ্য লিখুন।</li>
<li>জমা দেওয়ার তারিখ বেছে নিন এবং প্রিভিউতে নাম, রোল ও বানান ভালো করে দেখে নিন।</li>
<li>"Download A4 PDF" চাপুন, অথবা কম্পিউটারে "Print" চেপে সরাসরি প্রিন্ট করুন। মোবাইলে নিচের "Preview" ও "PDF" বাটন ব্যবহার করুন।</li>
</ol>
<h2>কভার পেজে যেসব তথ্য থাকে</h2>
<ul>${FIELDS.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<p>প্রতিটি তথ্য আপনি নিজে লিখবেন, তাই কভার পেজে ঠিক সেটাই আসবে যা আপনার বিভাগ চায়। শুরুতে দেখানো কলেজের নাম, বিভাগ ও লোগো শুধু নমুনা; সেগুলো বদলে নিজের তথ্য দিন।</p>
<h2>জমা দেওয়ার আগে যা দেখে নেবেন</h2>
<ul>
<li>নিজের নাম, রোল ও রেজিস্ট্রেশন নম্বরের বানান ও সংখ্যা মিলিয়ে নিন।</li>
<li>কোর্স কোড, কোর্সের শিরোনাম ও অ্যাসাইনমেন্টের বিষয় শিক্ষকের দেওয়া তথ্যের সাথে মিলছে কি না দেখুন।</li>
<li>শিক্ষকের নাম ও পদবি ঠিক আছে কি না এবং জমার তারিখ সঠিক কি না যাচাই করুন।</li>
<li>প্রিন্ট করলে সাদা A4 কাগজ নিন এবং প্রিন্টারের স্কেল "Actual size" বা "100%" রাখুন, যাতে কভার পেজ কাগজে ঠিকমতো বসে।</li>
</ul>
<h2>আপনার তথ্যের গোপনীয়তা</h2>
<p>এই টুলে লেখা সব তথ্য এবং আপলোড করা লোগো শুধু আপনার ব্রাউজারেই প্রসেস হয়; আমাদের সার্ভারে জমা হয় না। ব্রাউজারে কেবল আপনার বেছে নেওয়া ভাষাটি মনে রাখা হয়।</p>
<div class="warn"><strong>জেনে রাখুন:</strong> এটি জাতীয় বিশ্ববিদ্যালয়ের বা কোনো কলেজের অফিসিয়াল টুল নয়। কভার পেজের নিয়ম বিভাগভেদে আলাদা হতে পারে, তাই জমা দেওয়ার আগে আপনার বিভাগ বা শিক্ষকের নির্দেশনা দেখে নিন।</div>
<h2>সচরাচর জিজ্ঞাসা</h2>
<div class="faq">${FAQ.map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>
<p style="margin-top:18px">আরও দেখুন: <a href="/ssc-gpa-calculator/">এসএসসি জিপিএ ক্যালকুলেটর</a> · <a href="/bangla-typing-test/">বাংলা টাইপিং টেস্ট</a> · <a href="/admission-calendar/">ভর্তি ক্যালেন্ডার</a> · <a href="/institutions/">শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি</a></p>
</div>
<script src="/assets/nu-cover-page.js?v=20261204" defer></script>`;

  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'এনইউ অ্যাসাইনমেন্ট কভার পেজ জেনারেটর', url: U + URL_PATH, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: ['bn-BD', 'en'], isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BDT' }, description: DESC, featureList: ['বাংলা ও ইংরেজি কভার পেজ', 'লোগোসহ বা লোগো ছাড়া', 'একাধিক শিক্ষকের তথ্য', 'A4 PDF ডাউনলোড', 'সরাসরি প্রিন্ট'], publisher: ORG, datePublished: PUBLISHED, dateModified: PUBLISHED },
    bc([['হোম', '/'], ['এনইউ অ্যাসাইনমেন্ট কভার পেজ জেনারেটর', URL_PATH]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) }
  ];
  w(URL_PATH.slice(1) + 'index.html', layout({ title: TITLE, desc: DESC, p: URL_PATH, schema, head: HEAD, body }));
  return { path: URL_PATH };
};
