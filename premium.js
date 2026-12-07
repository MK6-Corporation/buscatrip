(function () {
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  var raiz = document.documentElement;
  var calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Abertura: troca de fotos
  var fotos = $$(".palco img"), pontos = $$(".pontos button"), atual = 0, timer;
  function mostrar(i) {
    if (i) document.querySelector(".palco").classList.remove("inicial");
    fotos.forEach(function (f, k) { f.classList.toggle("antes", k === atual && k !== i); f.classList.toggle("ativa", k === i); });
    pontos.forEach(function (p, k) { p.classList.remove("on"); if (k === i) { void p.offsetWidth; p.classList.add("on"); } });
    atual = i;
    clearTimeout(timer);
    if (!calmo) timer = setTimeout(function () { mostrar((atual + 1) % fotos.length); }, 5000);
  }
  pontos.forEach(function (p, i) { p.addEventListener("click", function () { mostrar(i); }); });
  fotos.forEach(function (f) { f.loading = "eager"; });
  mostrar(0);

  // Setas do carrossel de quartos
  var car = document.querySelector(".carrossel");
  $$(".setas button").forEach(function (b) {
    b.addEventListener("click", function () { car.scrollBy({ left: b.dataset.dir * 400, behavior: "smooth" }); });
  });

  // Ampliar foto
  var zoom = document.querySelector(".zoom"), grande = zoom.querySelector("img");
  document.addEventListener("click", function (e) {
    var alvo = e.target.closest(".foto, .fita img");
    if (!alvo || !zoom.showModal) return;
    var img = alvo.tagName === "IMG" ? alvo : alvo.querySelector("img");
    grande.src = img.src.replace(/w=\d+/, "w=1920"); grande.alt = img.alt || "";
    zoom.showModal();
  });
  zoom.addEventListener("click", function (e) { if (e.target !== grande) zoom.close(); });

  var barra = document.querySelector(".progresso");
  var gastro = document.querySelector(".gastro"), trilho = document.querySelector(".trilho");
  var pendentes = [];
  if (!calmo) {
    raiz.classList.add("anima");
    pendentes = $$(".sobe, .bento .foto, .paineis .foto");
    $$(".bento .foto, .paineis .foto").forEach(function (f) {
      f.style.setProperty("--d", Array.prototype.indexOf.call(f.parentNode.children, f) * 0.12 + "s");
    });
    addEventListener("pointermove", function (e) {
      raiz.style.setProperty("--mx", e.clientX + "px"); raiz.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });
  }

  function contar(ul) {
    ul.querySelectorAll("b").forEach(function (b) {
      var fim = +b.textContent, ini;
      requestAnimationFrame(function passo(t) {
        ini = ini || t;
        var p = Math.min((t - ini) / 1400, 1);
        b.textContent = Math.round(fim * p);
        if (p < 1) requestAnimationFrame(passo);
      });
    });
  }

  var agendado = false;
  function quadro() {
    agendado = false;
    var alt = innerHeight;
    pendentes = pendentes.filter(function (e) {
      if (e.getBoundingClientRect().top > alt * 0.92) return true;
      e.classList.add("visivel");
      if (e.classList.contains("numeros")) contar(e);
      return false;
    });
    barra.style.transform = "scaleX(" + scrollY / Math.max(raiz.scrollHeight - alt, 1) + ")";
    if (getComputedStyle(trilho).overflowX === "visible") {
      var r = gastro.getBoundingClientRect();
      var p = Math.min(Math.max(-r.top / (r.height - alt), 0), 1);
      trilho.style.transform = "translateX(" + -p * Math.max(trilho.scrollWidth - raiz.clientWidth, 0) + "px)";
    } else trilho.style.transform = "";
  }
  function pedir() { if (!agendado) { agendado = true; requestAnimationFrame(quadro); } }
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  quadro();
})();
