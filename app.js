// Arma la página con los datos de config.js. No hace falta tocar este archivo.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const wa = msg => `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(msg)}`;
const precio = p => p ? "$ " + Number(p).toLocaleString("es-AR") : "Consultar precio";

document.title = `${TIENDA.nombre} · ${TIENDA.eslogan}`;
document.querySelectorAll("[data-t]").forEach(el => el.textContent = TIENDA[el.dataset.t]);
document.querySelectorAll("[data-anio]").forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = wa(`¡Hola ${TIENDA.nombre}! Quería hacer una consulta.`);
  a.target = "_blank"; a.rel = "noopener";
});
document.querySelectorAll("[data-ig]").forEach(a => {
  if (!TIENDA.instagram) return a.remove();
  a.href = "https://instagram.com/" + TIENDA.instagram;
  a.target = "_blank"; a.rel = "noopener";
});

const grilla = document.querySelector("#productos");
const filtros = document.querySelector("#filtros");

const tarjeta = p => `
  <article class="card">
    <div class="foto" style="--tono:${esc(p.tono || "#ddd0bb")}">
      ${p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">` : ""}
    </div>
    <div class="info">
      <span class="cat">${esc(p.categoria)}</span>
      <h3>${esc(p.nombre)}</h3>
      <p class="desc">${esc(p.descripcion)}</p>
      <p class="meta">${esc(p.medidas)}${p.colores ? " · " + esc(p.colores) : ""}</p>
      <div class="pie">
        <strong class="precio">${precio(p.precio)}</strong>
        <a class="pedir" target="_blank" rel="noopener"
           href="${esc(wa(`¡Hola! Me interesa: ${p.nombre}. ¿Me pasás precio y colores disponibles?`))}">Pedir por WhatsApp</a>
      </div>
    </div>
  </article>`;

function mostrar(cat) {
  grilla.innerHTML = PRODUCTOS.filter(p => cat === "Todo" || p.categoria === cat).map(tarjeta).join("");
  filtros.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.textContent === cat));
}

filtros.innerHTML = ["Todo", ...new Set(PRODUCTOS.map(p => p.categoria))]
  .map(c => `<button type="button">${esc(c)}</button>`).join("");
filtros.addEventListener("click", e => e.target.matches("button") && mostrar(e.target.textContent));
mostrar("Todo");
