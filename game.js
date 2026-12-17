const TRIES = 3;

const $ = id => document.getElementById(id);
const norm = text => text.toLocaleLowerCase("tr").replace(/ı/g, "i")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const nameOf = car => `${car.brand} ${car.model}`;
const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Tarayıcı depolamayı engellerse oyun yine çalışsın, sadece rekor saklanmaz.
const load = key => { try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

let mode, deck = [], car, tries, over, streak, matches = [], active = 0;
let round; // yenilemede aynı yerden devam etmek için: fotoğraf, seri, tahminler

function enter(selected, count) {
  mode = selected;
  deck = [];
  car = null;
  streak = count;
  $("menu").hidden = true;
  $("game").hidden = false;
  $("stats").hidden = false;
}

// Mod seçilince kısa start ışığı gösterisi (tıklamayı engellemez).
function startLights() {
  const box = document.createElement("div");
  box.id = "startlights";
  box.innerHTML = "<i></i>".repeat(5);
  document.getElementById("startlights")?.remove();
  document.body.append(box);
  setTimeout(() => box.remove(), 1700);
}

// Start sesi tarayıcıda üretilir: her ışıkta bir bip, ışıklar sönünce uzun ve tiz "başla" sesi.
let audio;
function tone(freq, at, length, volume, type = "square") {
  const osc = audio.createOscillator(), gain = audio.createGain();
  const t = audio.currentTime + at;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + .01);
  gain.gain.setValueAtTime(volume, t + length - .05);
  gain.gain.linearRampToValueAtTime(0, t + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length);
}

function startSound() {
  try {
    audio ||= new AudioContext();
    audio.resume();
    for (let i = 0; i < 5; i++) tone(620, i * .2, .11, .09);
    tone(1240, 1.35, .7, .11);
    tone(620, 1.35, .7, .05, "sawtooth");
  } catch {} // Ses desteklenmiyorsa oyun sessiz devam eder.
}

function start(selected) {
  startSound();
  startLights();
  enter(selected, 0);
  next();
}

// Deste bitince yeniden karılır; oyun hiç bitmez.
function draw() {
  if (!deck.length) deck = shuffle(PHOTOS.filter(p => p.mode === mode));
  if (car && deck.length > 1 && nameOf(deck.at(-1)) === nameOf(car)) deck.unshift(deck.pop());
  return deck.pop();
}

// crop: [x, y, genişlik] — fotoğrafın yüzdesi olarak gösterilecek 4:3 alan.
function frame() {
  const img = $("photo");
  const w = img.naturalWidth, h = img.naturalHeight;
  let cw, x, y;
  if (car.crop && !over) {
    cw = car.crop[2] / 100 * w;
    x = car.crop[0] / 100 * w;
    y = car.crop[1] / 100 * h;
  } else {
    cw = Math.max(w, h * 4 / 3);
    x = (w - cw) / 2;
    y = (h - cw * 3 / 4) / 2;
  }
  img.style.width = `${w / cw * 100}%`;
  img.style.left = `${-x / cw * 100}%`;
  img.style.top = `${-y / (cw * 3 / 4) * 100}%`;
  img.style.opacity = 1;
}

function next(photo) {
  car = photo?.url ? photo : draw();
  round = { mode, url: car.url, streak, guesses: [], skipped: false };
  keep();
  tries = TRIES;
  over = false;
  $("photo").style.opacity = 0;
  $("photo").src = car.url;
  $("credit").textContent = car.license ? `Fotoğraf: ${car.author || "bilinmiyor"}, ${car.license} (kırpılmış olabilir)` : "";
  lights(TRIES);
  say(`${TRIES} tahmin hakkın var.`);
  $("history").replaceChildren();
  $("answer").hidden = false;
  $("next").hidden = true;
  $("guess").value = "";
  close();
  status();
}

// Sekme açık kaldığı sürece saklanır; F5 aynı ekrana döner.
function keep() {
  try { sessionStorage.setItem("sagkoltuk", JSON.stringify(round)); } catch {}
}

function resume() {
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem("sagkoltuk")); } catch {}
  const photo = saved && PHOTOS.find(p => p.url === saved.url && p.mode === saved.mode);
  if (!photo) return;
  enter(saved.mode, saved.streak);
  next(photo);
  saved.guesses.forEach(submit);
  if (saved.skipped) skip();
}

function say(text, kind = "") {
  $("message").textContent = text;
  $("message").className = kind;
}

// Vites ışıkları: kalan hak sayısı ("win" hepsini mor yakar).
function lights(state) {
  $("shift").dataset.state = state;
}

function status() {
  $("streak").textContent = streak;
  $("best").textContent = load(`kaccaov-${mode}`);
}

function finish(won, text) {
  over = true;
  lights(won ? "win" : 0);
  streak = won ? streak + 1 : 0;
  if (streak > load(`kaccaov-${mode}`)) save(`kaccaov-${mode}`, streak);
  say(`${text} ${nameOf(car)}`, won ? "win" : "lose");
  frame();
  if (car.page) {
    const link = document.createElement("a");
    link.href = car.page;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "kaynak";
    $("credit").append(" · ", link);
  }
  $("answer").hidden = true;
  $("next").hidden = false;
  close();
  status();
  $("next").focus();
}

function submit(guess) {
  if (over) return;
  const sameBrand = guess.brand === car.brand;
  // Fiat Egea, yurt dışında Tipo adıyla satılır: ikisi de doğru sayılır.
  const same = model => (model === "Tipo" ? "Egea" : model);
  const correct = sameBrand && same(guess.model) === same(car.model);
  const item = document.createElement("li");
  item.textContent = `${correct ? "✅" : sameBrand ? "🟡" : "❌"} ${nameOf(guess)}`;
  item.className = correct ? "hit" : sameBrand ? "near" : "miss";
  item.title = nameOf(guess);
  $("history").prepend(item);
  $("guess").value = "";
  close();
  tries--;
  lights(tries);
  round.guesses.push({ brand: guess.brand, model: guess.model });
  keep();

  if (correct) finish(true, "Doğru!");
  else if (tries === 0) finish(false, "Bilemedin. Cevap:");
  else say(`${sameBrand ? "Marka doğru, model yanlış." : "Yanlış."} ${tries} hakkın kaldı.`, "lose");
}

function close() {
  matches = [];
  $("suggestions").hidden = true;
  $("guess").setAttribute("aria-expanded", "false");
}

function suggest() {
  const words = norm($("guess").value).split(" ").filter(Boolean);
  if (!words.length) return close();
  // Yazılan her parça, marka veya model adındaki bir kelimenin başıyla eşleşmeli.
  matches = CARS.filter(car => {
    const name = norm(nameOf(car));
    const parts = name.split(" ");
    const joined = name.replace(/ /g, "");
    return joined.startsWith(words.join("")) || words.every(w => parts.some(p => p.startsWith(w)));
  });
  active = 0;
  render();
}

function render() {
  const list = $("suggestions");
  list.replaceChildren(...matches.map((car, i) => {
    const li = document.createElement("li");
    li.role = "option";
    li.textContent = nameOf(car);
    li.setAttribute("aria-selected", i === active);
    li.addEventListener("click", () => submit(car));
    return li;
  }));
  if (!matches.length) {
    const li = document.createElement("li");
    li.textContent = "Eşleşen araba yok";
    list.append(li);
  }
  list.hidden = false;
  // Altta yer varsa öneriler aşağı açılır ve fotoğrafı kapatmaz.
  const input = $("guess").getBoundingClientRect();
  const below = (window.visualViewport?.height ?? innerHeight) - input.bottom - 10;
  const down = below >= 130;
  list.classList.toggle("down", down);
  list.style.maxHeight = `${Math.min(230, down ? below : input.top - 10)}px`;
  $("guess").setAttribute("aria-expanded", "true");
  list.children[active]?.scrollIntoView({ block: "nearest" });
}

$("guess").addEventListener("input", suggest);
$("guess").addEventListener("keydown", e => {
  if (e.key === "Escape") return close();
  if (!matches.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    active = (active + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
    render();
  } else if (e.key === "Enter") {
    e.preventDefault();
    submit(matches[active]);
  }
});
document.addEventListener("click", e => { if (!e.target.closest(".box")) close(); });
function skip() {
  round.skipped = true;
  keep();
  finish(false, "Pas geçtin. Cevap:");
}
$("skip").addEventListener("click", skip);
$("next").addEventListener("click", next);
$("photo").addEventListener("load", frame);
document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => start(b.dataset.mode)));
$("home").addEventListener("click", () => {
  $("menu").hidden = false;
  $("game").hidden = true;
  $("stats").hidden = true;
  round = null;
  keep();
});

// Fotoğrafı olmayan mod henüz seçilemez.
document.querySelectorAll(".mode").forEach(b => {
  if (PHOTOS.some(p => p.mode === b.dataset.mode)) return;
  b.disabled = true;
  b.querySelector("span span").textContent = "Fotoğraflar hazırlanıyor, çok yakında.";
});

resume();
