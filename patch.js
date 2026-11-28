/* Ayam Mbawang — tema & branding SPV (animasi ada di HTML) */
(function () {
  var CSS = '#page-spv{background:linear-gradient(180deg,#fff7ed,#f6f1ea)!important}\n#page-spv>div:first-child{background:linear-gradient(185deg,#2a1a10,#120b07)!important;position:relative}\n#page-spv>div:first-child::after{content:"";position:absolute;inset:auto 0 0 0;height:160px;\n  background:radial-gradient(circle at 50% 120%,rgba(255,122,24,.35),transparent 70%);pointer-events:none}\n#page-spv>div:first-child>div:first-child{display:flex;align-items:center;gap:12px;border-color:rgba(255,255,255,.08)!important}\n.am-logo{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;\n  background:linear-gradient(135deg,#ff9a3c,#e8590c);box-shadow:0 8px 18px rgba(232,89,12,.45)}\n.am-sup-side{font-size:10px;text-align:center;color:#8c7b6c;margin-bottom:8px}\n#page-spv .bg-emerald-600{background:linear-gradient(90deg,#ff7a18,#e8590c)!important;box-shadow:0 6px 16px rgba(232,89,12,.35)}\n#page-spv>div:first-child button.text-gray-400:hover{background:rgba(255,255,255,.07);color:#fff}\n#page-spv .bg-gradient-to-r{background:linear-gradient(90deg,#16a34a,#0d9488)!important}\n#page-spv .bg-white.rounded-2xl{border:1px solid #f1e6d9!important;box-shadow:0 6px 22px rgba(120,60,10,.07)!important;transition:transform .15s,box-shadow .15s}\n#page-spv .grid>.bg-white.rounded-2xl:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(120,60,10,.14)!important}\n#page-spv .border-l-emerald-500{border-left-color:#ff7a18!important;background:linear-gradient(135deg,#fff,#fff1e3)!important}\n#page-spv .border-l-blue-500{border-left-color:#16a34a!important;background:linear-gradient(135deg,#fff,#e9f9ef)!important}\n#page-spv .border-l-purple-500{border-left-color:#8b5cf6!important;background:linear-gradient(135deg,#fff,#f1ecff)!important}\n#page-spv .bg-gray-50.border-b,#page-spv .px-5.py-3.border-b{background:linear-gradient(90deg,#fff3e6,#fff)!important}\n#page-spv h1{font-weight:900;color:#2a1a10}\n#page-spv #stat-omset,#page-spv #stat-profit,#page-spv #stat-count{font-size:28px;font-weight:900}\n#page-spv thead tr{background:#fff3e6!important}\n#page-spv tbody tr:hover{background:#fff8f0}\n#page-spv .bg-emerald-500{background:linear-gradient(90deg,#ff7a18,#e8590c)!important}\n#page-spv input:focus,#page-spv select:focus{border-color:#ff7a18!important;box-shadow:0 0 0 3px rgba(255,122,24,.15)}\n';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  document.title = 'Ayam Mbawang POS';

  function brand() {
    var hd = document.querySelector('#page-spv > div:first-child > div:first-child');
    if (hd) hd.innerHTML = '<div class="am-logo">🍗</div><div><h2 class="text-base font-bold">Ayam Mbawang</h2>' +
      '<p id="spv-nama" class="text-xs opacity-70 mt-0.5"></p></div>';
    var foot = document.querySelector('#page-spv > div:first-child > div:last-child');
    if (foot) foot.insertAdjacentHTML('afterbegin', '<p class="am-sup-side">Support by haza.rahmanu</p>');
    var d = document.querySelector('#spv-tab-dashboard h1');
    if (d) d.textContent = 'Dashboard Owner';
    var k = document.querySelector('#page-kasir h2');
    if (k) k.insertAdjacentHTML('afterend', '<p class="text-[9px] text-gray-400">Ayam Mbawang · support by haza.rahmanu</p>');
  }
  document.addEventListener('DOMContentLoaded', brand);
})();
