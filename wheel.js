/* Колесо для раздела "Что делаем сегодня?".
   Варианты берутся из SECTIONS.games.random.list в script.js */
(() => {
  const $ = (id) => document.getElementById(id);
  const box = $("p-wheel"), cv = $("wheel"), ctx = cv.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0); // рисуем в координатах 300x300
  const COLORS = ["#ff8fab", "#ffc27a", "#e0aaff", "#9be0b0", "#6aa7ff", "#ff5d8f", "#ffd89a"];
  const TAU = Math.PI * 2;
  let list = [], rot = 0, spinning = false;

  function draw() {
    const n = list.length, seg = TAU / n, c = 150, r = 144;
    ctx.clearRect(0, 0, 300, 300);
    for (let i = 0; i < n; i++) {
      let color = COLORS[i % COLORS.length];
      if (i === n - 1 && n > 1 && color === COLORS[0]) color = COLORS[3];
      ctx.beginPath();
      ctx.moveTo(c, c);
      ctx.arc(c, c, r, rot + i * seg, rot + (i + 1) * seg);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#2a1850";
      ctx.stroke();

      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(rot + (i + 0.5) * seg);
      ctx.textAlign = "right";
      ctx.fillStyle = "#2a1450";
      let size = 15;
      ctx.font = `700 ${size}px Nunito, sans-serif`;
      while (ctx.measureText(list[i]).width > r - 50 && size > 8) {
        size--;
        ctx.font = `700 ${size}px Nunito, sans-serif`;
      }
      ctx.fillText(list[i], r - 12, size / 3);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(c, c, 22, 0, TAU);
    ctx.fillStyle = "#2a1850";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fff3e6";
    ctx.stroke();
    ctx.fillStyle = "#ff8fab";
    ctx.font = "22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("\u2665", c, c + 8);
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    $("p-result").textContent = "";
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = rot;
    const total = (5 + Math.random() * 3) * TAU + Math.random() * TAU;
    const dur = calm ? 800 : 4500;
    const t0 = performance.now();
    (function step(t) {
      const k = Math.min((t - t0) / dur, 1);
      rot = start + total * (1 - Math.pow(1 - k, 3));
      draw();
      if (k < 1) return requestAnimationFrame(step);
      spinning = false;
      // стрелка сверху: угол -90 градусов
      const rel = (((-Math.PI / 2 - rot) % TAU) + TAU) % TAU;
      $("p-result").textContent = "Выпало: " + list[Math.floor(rel / (TAU / list.length))];
    })(t0);
  }

  function setup(isGames) {
    box.hidden = !isGames;
    if (!isGames) return;
    list = SECTIONS.games.random.list;
    rot = 0;
    spinning = false;
    $("p-random").hidden = false;
    $("p-btn").textContent = "Крутить колесо";
    $("p-btn").onclick = spin;
    $("p-result").textContent = "";
    draw();
  }

  // срабатывает после обработчиков из script.js
  document.querySelectorAll(".obj").forEach((o) =>
    o.addEventListener("click", () => setup(o.dataset.id === "games"))
  );
  $("moon").addEventListener("click", () => setup(false));
})();
