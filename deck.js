/* Deck behaviour for "Score, Review, Spec".
   - initialises reveal.js (16:9, offline, speaker notes)
   - drives the Score · Review · Spec progress rail
   - small scripted moments: the moving bottleneck, the speeding loop, the queue counter */

const ORDER = ["score", "review", "spec"];

const deck = new Reveal({
  width: 1600,
  height: 900,
  margin: 0,
  hash: true,
  controls: false,
  progress: true,
  center: false,
  transition: "fade",
  transitionSpeed: "default",
  backgroundTransition: "none",
  autoAnimateDuration: 0.9,
  autoAnimateEasing: "cubic-bezier(.2,.7,.2,1)",
  pdfSeparateFragments: false,
  scrollActivationWidth: null,
  plugins: [RevealNotes],
});

/* ---------- progress rail ---------- */
function updateRail(slide) {
  const rail = document.getElementById("rail");
  if (!rail) return;
  const step = slide.dataset.rail;
  rail.classList.toggle("on", Boolean(step));
  if (!step) return;
  const at = ORDER.indexOf(step);
  rail.querySelectorAll(".stop").forEach((el) => {
    const i = ORDER.indexOf(el.dataset.step);
    el.classList.toggle("done", i < at);
    el.classList.toggle("now", i === at);
  });
  rail.querySelectorAll(".bar").forEach((el) => {
    el.classList.toggle("done", Number(el.dataset.bar) <= at);
  });
}

/* ---------- slide 6: move the bottleneck upstream ---------- */
function setNeck(slide, moved) {
  const neck = slide.querySelector("#neck");
  if (!neck) return;
  neck.style.transform = moved ? "translateX(-330px)" : "translateX(0)";
  const decide = slide.querySelector("#lab-decide");
  const code = slide.querySelector("#lab-code");
  if (decide) decide.setAttribute("fill", moved ? "#E08A00" : "#55565E");
  if (decide) decide.setAttribute("font-weight", moved ? "700" : "400");
  if (code) code.setAttribute("x", moved ? "640" : "645");
}

/* ---------- slide 5: speed up the loop, count the queue ---------- */
let counterTimer = null;
function runCounter(el) {
  clearInterval(counterTimer);
  const steps = (el.dataset.count || "").split(",").map(Number).filter(Boolean);
  if (steps.length === 0) return;
  let i = 0;
  el.textContent = String(steps[0]);
  counterTimer = setInterval(() => {
    i += 1;
    if (i >= steps.length) {
      clearInterval(counterTimer);
      return;
    }
    el.textContent = String(steps[i]);
  }, 700);
}

function onFragment(event, shown) {
  const frag = event.fragment;
  const slide = deck.getCurrentSlide();
  if (frag.dataset.neck === "move") setNeck(slide, shown);
  if (frag.hasAttribute("data-loopfast")) {
    const wrap = slide.querySelector(".loop-wrap");
    if (wrap) wrap.classList.toggle("fast", shown);
    const counter = frag.querySelector("[data-count]");
    if (counter && shown) runCounter(counter);
  }
}

deck.on("ready", (event) => updateRail(event.currentSlide));
deck.on("slidechanged", (event) => {
  updateRail(event.currentSlide);
  clearInterval(counterTimer);
});
deck.on("fragmentshown", (event) => onFragment(event, true));
deck.on("fragmenthidden", (event) => onFragment(event, false));

deck.initialize();
window.deck = deck;
