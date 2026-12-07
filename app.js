(function () {
  var c = window.LP_CONFIG || {};

  // Repassa UTMs e identificadores de anúncio (gclid, fbclid etc.) ao quiz
  function quizLink() {
    var u = new URL(c.quizUrl);
    new URLSearchParams(location.search).forEach(function (v, k) { u.searchParams.set(k, v); });
    return u.toString();
  }

  document.querySelectorAll("[data-cta]").forEach(function (a) {
    if (c.quizUrl) { a.href = quizLink(); a.target = "_blank"; a.rel = "noopener"; }
    a.addEventListener("click", function () {
      if (!c.quizUrl) return;
      var pos = a.dataset.cta;
      if (window.gtag) {
        gtag("event", "clique_quiz", { posicao: pos });
        if (c.adsId && c.adsCtaLabel) gtag("event", "conversion", { send_to: c.adsId + "/" + c.adsCtaLabel });
      }
      if (window.fbq) fbq("trackCustom", "CliqueQuiz", { posicao: pos });
    });
  });

  var contatos = [];
  var el = document.getElementById("contatos");
  function link(href, texto) { var a = document.createElement("a"); a.href = href; a.textContent = texto; return a; }
  if (c.whatsapp) contatos.push(link("https://wa.me/" + c.whatsapp, "WhatsApp"));
  if (c.email) contatos.push(link("mailto:" + c.email, c.email));
  if (c.dadosComerciais) contatos.push(document.createTextNode(c.dadosComerciais));
  if (el) contatos.forEach(function (n, i) { if (i) el.append(" · "); el.append(n); });

  function script(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function medir() {
    var gid = c.ga4Id || c.adsId;
    if (gid) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date());
      if (c.ga4Id) gtag("config", c.ga4Id);
      if (c.adsId) gtag("config", c.adsId);
      script("https://www.googletagmanager.com/gtag/js?id=" + gid);
    }
    if (c.metaPixelId) {
      var q = window.fbq = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); };
      q.queue = []; q.loaded = true; q.version = "2.0"; window._fbq = q;
      script("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", c.metaPixelId); fbq("track", "PageView");
    }
  }

  // LGPD: os pixels só carregam depois do aceite
  var box = document.getElementById("cookies");
  var temPixel = c.ga4Id || c.adsId || c.metaPixelId;
  var escolha = localStorage.getItem("lp_cookies");
  if (escolha === "1") medir();
  else if (box && temPixel && escolha === null) box.hidden = false;
  if (box) box.addEventListener("click", function (e) {
    var ok = e.target.dataset.ok;
    if (ok === undefined) return;
    localStorage.setItem("lp_cookies", ok);
    box.hidden = true;
    if (ok === "1") medir();
  });

  // Botão fixo some enquanto o hero ou o bloco final estão na tela
  var fixo = document.querySelector(".fixo");
  if (fixo && "IntersectionObserver" in window) {
    var vistos = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target); });
      fixo.classList.toggle("oculto", vistos.size > 0);
    });
    document.querySelectorAll(".hero, .final").forEach(function (s) { io.observe(s); });
  }
})();
