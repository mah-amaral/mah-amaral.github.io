// Alterna entre tema claro e escuro e lembra a escolha neste navegador.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;

  function atual() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function rotular() {
    var escuro = atual() === "dark";
    btn.setAttribute("aria-pressed", String(escuro));
    btn.querySelector("[data-theme-label]").textContent = escuro ? "Escuro" : "Claro";
  }

  btn.addEventListener("click", function () {
    var novo = atual() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", novo);
    try { localStorage.setItem("tema", novo); } catch (e) {}
    rotular();
  });

  rotular();
})();
