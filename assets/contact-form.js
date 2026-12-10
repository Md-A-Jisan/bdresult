// Contact form: posts to /api/contact (Cloudflare Worker -> D1). Works without JS too (normal POST + redirect).
(function () {
  var f = document.getElementById('contactForm'); if (!f) return;
  var msg = document.getElementById('contactMsg');
  if (/[?&]sent=1/.test(location.search)) { msg.textContent = 'ধন্যবাদ! আপনার বার্তা পৌঁছেছে। শিগগিরই উত্তর দেওয়া হবে।'; msg.style.color = '#166534'; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
    msg.style.color = '#475569'; msg.textContent = 'পাঠানো হচ্ছে...';
    var data = {}; new FormData(f).forEach(function (v, k) { data[k] = v; });
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (x.ok) { f.reset(); msg.style.color = '#166534'; msg.textContent = 'ধন্যবাদ! আপনার বার্তা পৌঁছেছে। শিগগিরই উত্তর দেওয়া হবে।'; }
        else { msg.style.color = '#b91c1c'; msg.textContent = (x.j && x.j.error) || 'বার্তা পাঠানো যায়নি। contact@bdresult.me ঠিকানায় ইমেইল করুন।'; }
      })
      .catch(function () { msg.style.color = '#b91c1c'; msg.textContent = 'নেটওয়ার্ক সমস্যা। contact@bdresult.me ঠিকানায় ইমেইল করুন।'; })
      .then(function () { btn.disabled = false; });
  });
})();
