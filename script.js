const cores = ["#3d6ff8","#10b97a","#e84393","#f59e0b"];

function toggleTema() {
  const html = document.documentElement;
  const escuro = html.dataset.theme === "dark";
  html.dataset.theme = escuro ? "light" : "dark";
  document.querySelector("header button").textContent = escuro ? "🌙 Modo Escuro" : "☀️ Modo Claro";
}

function expandir(card) {
  const exp = card.classList.contains("exp");
  fechar();
  if (!exp) { card.classList.add("exp"); document.getElementById("overlay").classList.add("on"); }
}

function fechar() {
  document.querySelectorAll(".card.exp").forEach(c => c.classList.remove("exp"));
  document.getElementById("overlay").classList.remove("on");
}

function seguir(btn) {
  const on = btn.classList.toggle("on");
  btn.textContent = on ? "✓ Seguindo" : "➕ Seguir";
  const num = btn.closest(".card").querySelector(".num-seg");
  num.textContent = parseInt(num.textContent) + (on ? 1 : -1);
}

function mudarCor(btn) {
  const topo = btn.closest(".card").querySelector(".topo");
  const atual = getComputedStyle(topo).getPropertyValue("--cor").trim() || cores[0];
  const idx = (cores.indexOf(atual) + 1) % cores.length;
  topo.style.setProperty("--cor", cores[idx]);
  btn.closest(".card").querySelector(".cargo").style.color = cores[idx];
}

function trocarFoto(btn) {
  const url = prompt("URL da nova foto:");
  if (url) btn.closest(".avatar-wrap").querySelector("img").src = url;
}