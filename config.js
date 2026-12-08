/* Google Apps Script сілтемесі (сауалнама мен тест үшін ортақ) */
window.GAJ_API_URL = "https://script.google.com/macros/s/AKfycbyfS2W1IdL6SEPLALrDcq3IcldDoWKvQRUAYII0gkDmZUlgtjVfIVly1dWxb_r6eKeVcw/exec";
/* Бет толық жүктелгенше «Тестті бастау» батырмасы басылмайды */
document.write('<style id="gaj-wait">#startbtn{pointer-events:none;opacity:.5}</style>');
document.addEventListener('DOMContentLoaded',function(){var s=document.getElementById('gaj-wait');if(s)s.remove()});
/* Сауалнама: 1–5 шкаласының мағынасы әр сұрақтың үстінде көрсетіледі */
document.write('<style>.lk:has(.sc)::before{content:"1 — өте төмен · 5 — өте жоғары";display:block;font-size:13px;color:var(--mut);margin:0 0 8px}</style>');
