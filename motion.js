// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Step by step, on a toe, a turn, and then everybody does it
  const TPO = $("ml").innerHTML, ds = $("ds"); let made = "";
  for (let i = 0; i < 9; i++) made += `<g><g>${TPO.replaceAll("#ff7a1a", ["#ff5fa2", "#12b886", "#ffd23e"][i % 3])}</g><g>${TPO.replaceAll("#ff7a1a", ["#ff5fa2", "#12b886", "#ffd23e"][i % 3])}</g></g>`; ds.innerHTML = made;
  const pos = (e, x, y, r, s) => e.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  function scene(p) {
    const a = part(p, 0.05, 0.14), b = part(p, 0.18, 0.3), t = part(p, 0.5, 0.74), n = part(p, 0.76, 0.86), hit = p > 0.29 && p < 0.44, lift = (q) => 1 + Math.sin(q * Math.PI) * 0.18; const g = $("me"), an = t * 720;
    g.setAttribute("transform", `translate(${300} ${360}) rotate(${an}) translate(-300 -360)`);
    pos($("ml"), 200 + b * 22 + t * 30, 500 - a * 40 - b * 20 - t * 90, -4, lift(a) * (1 - n * 0.42)); pos($("mr"), 320 + b * 44 - t * 20, 510 - b * 226 + t * 80, 4 + b * 14 - t * 14, lift(b) * (1 - n * 0.42));
    const j = hit ? Math.sin(p * 400) * 6 : 0, k = part(p, 0.4, 0.5); pos($("ql"), 366 + j + k * 90, 226 - k * 60, 184, 0.86); pos($("qr"), 452 + k * 90, 214 - k * 60, 176, 0.86); $("pt").style.opacity = 1 - n; $("ch").style.opacity = 1 - t * 0.9; $("ow").style.opacity = hit ? 1 : 0; $("ow").setAttribute("transform", `translate(476 356) scale(${1 + Math.sin(p * 90) * 0.06})`);
    [...ds.children].forEach((e, i) => { const x = 100 + (i % 3) * 200, y = 110 + Math.floor(i / 3) * 190; e.style.opacity = i === 4 ? 0 : n; const w = Math.sin(p * 80); pos(e, x, y, w * 34, 0.8 * n + 0.01); pos(e.children[0], -34, w * 16, -8, 0.8); pos(e.children[1], 34, w * -16, 8, 0.8); }); if (n > 0) { const w = Math.sin(p * 80) * n; g.setAttribute("transform", `translate(300 ${360 - n * 60}) rotate(${an * (1 - n) + w * 34}) translate(-300 -360)`); pos($("ml"), 252 + n * 16, 390 - n * 30 + w * 16, -8, 1 - n * 0.36); pos($("mr"), 344 - n * 10, 364 - w * 16, 8 - 4 * (1 - n), 1 - n * 0.36); }
  }
  const AT = [0, 0.26, 0.52, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
