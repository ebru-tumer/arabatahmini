const TRIES = 3;

const $ = id => document.getElementById(id);
const norm = text => text.toLocaleLowerCase("tr").replace(/ı/g, "i")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const nameOf = car => `${car.brand} ${car.model}`;
// "Bu arabanın neresi?" modu: tahmin edilen şey araba değil, parçanın adı.
const partOf = id => PARTS.find(p => p.id === id);
const partName = id => { const p = partOf(id); return p ? `${p.tr} (${p.en})` : id; };
const isPart = () => mode === "part";
// Anahtar modu: sadece marka tahmin edilir (aynı anahtar bir markanın birçok modelinde kullanılır).
const isKey = () => mode === "key";
const BRANDS = [...new Set([...CARS, ...KEYS].map(c => c.brand))].sort((a, b) => a.localeCompare(b, "tr")).map(brand => ({ brand }));
// Anahtarları birbirine çok benzeyen markalar: aynı gruptan yanlış tahmine ipucu verilir.
const KEY_GROUPS = ["Volkswagen Audi Skoda Seat Cupra Porsche Lamborghini", "Peugeot Citroen Opel",
  "Fiat|Alfa Romeo|Jeep", "Hyundai Kia", "Toyota Lexus", "Renault Dacia Nissan", "Jaguar|Land Rover", "BMW Mini"]
  .map(g => g.split(g.includes("|") ? "|" : " "));
const sameGroup = (a, b) => KEY_GROUPS.some(g => g.includes(a) && g.includes(b));
const labelFor = item => (item.id ? partName(item.id) : item.model ? nameOf(item) : item.brand);
const keyOf = photo => (isPart() ? photo.part : isKey() ? photo.brand : nameOf(photo));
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

let mode, car, tries, over, streak, matches = [], active = 0;
let round; // yenilemede aynı yerden devam etmek için: fotoğraf, seri, tahminler

function enter(selected, count) {
  mode = selected;
  bag = [];
  queues = {};
  car = null;
  streak = count;
  $("menu").hidden = true;
  $("game").hidden = false;
  $("stats").hidden = false;
  $("guess").placeholder = isPart() ? "Parça adı (en az 3 harf, TR / EN)..." : isKey() ? "Marka yaz..." : "Marka veya model yaz...";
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
  enter(selected, load(`kaccaov-seri-${selected}`));
  next();
}

// Tetris torbası: torbada her model bir kez bulunur. Hepsi çıkmadan hiçbiri tekrar gelmez,
// torba bitince yeniden karılır. Bir modelin fotoğrafları da kendi içinde sırayla dolaşır.
let bag = [], queues = {};
function draw() {
  const pool = PHOTOS.filter(p => p.mode === mode);
  if (!bag.length) {
    bag = shuffle([...new Set(pool.map(keyOf))]);
    // Yeni torba, bir önceki torbanın son sorusuyla başlamasın.
    if (car && bag.length > 1 && bag.at(-1) === keyOf(car)) bag.unshift(bag.pop());
  }
  // Mümkünse art arda aynı marka gelmesin (parça modunda marka önemsiz).
  const i = isPart() || isKey() ? -1 : bag.findLastIndex(n => !car || !n.startsWith(car.brand + " "));
  const name = bag.splice(i < 0 ? bag.length - 1 : i, 1)[0];
  if (!queues[name]?.length) queues[name] = shuffle(pool.filter(p => keyOf(p) === name));
  return queues[name].pop();
}

// crop: [x, y, genişlik] — fotoğrafın yüzdesi olarak gösterilecek 4:3 alan.
// Parça modu: ilk hakta karenin yaklaşık yarısı görünür, her yanlışta uzaklaşır.
const PART_ZOOM = { 3: .55, 2: .75, 1: 1 };

function frame() {
  const img = $("photo");
  const w = img.naturalWidth, h = img.naturalHeight;
  if (!img.complete || !w) return;
  turn();
  let cw, x, y;
  if (car.crop && !over) {
    cw = car.crop[2] / 100 * w;
    x = car.crop[0] / 100 * w;
    y = car.crop[1] / 100 * h;
    if (isPart()) {
      const small = cw * PART_ZOOM[tries];
      const [fx, fy] = FOCUS[`${car.url}|${car.part}`] || [.5, .5];
      x += (cw - small) * fx;
      y += (cw - small) * 3 / 4 * fy;
      cw = small;
    }
  } else {
    cw = Math.max(w, h * 4 / 3);
    x = (w - cw) / 2;
    y = (h - cw * 3 / 4) / 2;
  }
  img.style.width = `${w / cw * 100}%`;
  img.style.left = `${-x / cw * 100}%`;
  img.style.top = `${-y / (cw * 3 / 4) * 100}%`;
  img.style.opacity = 1;
  cover(w, h, x, y, cw);
}

// Zor mod: cevap verilene kadar fotoğraf (yamalarıyla birlikte) dönük durur.
function turn() {
  $("view").style.transform = !over && round?.turn ? `rotate(${round.turn}deg)` : "";
}

// Anahtardaki logo ve yazılar cevap verilene kadar yamayla kapatılır.
// hide: [[x, y, genişlik, yükseklik]] — fotoğrafın yüzdesi.
function uncover() {
  document.querySelectorAll(".patch").forEach(p => p.remove());
}

function cover(w, h, x, y, cw) {
  uncover();
  if (over) return;
  const ch = cw * 3 / 4;
  for (const [hx, hy, hw, hh] of car.hide || []) {
    const patch = document.createElement("i");
    patch.className = "patch";
    patch.textContent = "?";
    patch.style.left = `${(hx / 100 * w - x) / cw * 100}%`;
    patch.style.top = `${(hy / 100 * h - y) / ch * 100}%`;
    patch.style.width = `${hw / 100 * w / cw * 100}%`;
    patch.style.height = `${hh / 100 * h / ch * 100}%`;
    $("photo").after(patch);
  }
}

function next(photo, angle) {
  car = photo?.url ? photo : draw();
  const spin = $("hard").checked ? 90 * (1 + Math.floor(Math.random() * 3)) : 0;
  round = { mode, url: car.url, streak, guesses: [], skipped: false, turn: photo?.url ? angle : spin };
  keep();
  tries = TRIES;
  over = false;
  uncover();
  $("photo").style.opacity = 0;
  // Parça modunda çok yaklaşıldığı için büyük küçük resim istenir; yoksa 960'lığa dönülür.
  $("photo").src = isPart() ? car.url.replace("/960px-", "/1920px-") : car.url;
  $("credit").textContent = car.license ? `Fotoğraf: ${car.author || "bilinmiyor"}, ${car.license} (kırpılmış olabilir)` : "";
  lights(TRIES);
  say(`${TRIES} tahmin hakkın var.`);
  $("history").replaceChildren();
  $("answer").hidden = false;
  $("genpick").hidden = true;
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
  next(photo, saved.turn);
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
  save(`kaccaov-seri-${mode}`, streak); // seri sekme kapansa da kalır, sadece yanlışta sıfırlanır
  if (streak > load(`kaccaov-${mode}`)) save(`kaccaov-${mode}`, streak);
  const gen = car.gen && gensOf(car) ? ` · ${labelOf(car, car.gen)}` : "";
  const answer = isPart() ? `${partName(car.part)}${car.brand ? ` · ${nameOf(car)}` : ""}`
    : isKey() ? `${car.brand}${car.model ? ` · ${car.model}` : ""}` : `${nameOf(car)}${gen}`;
  say(`${text} ${answer}`, won ? "win" : "lose");
  $("genpick").hidden = true;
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

// Nesil/versiyon sorusu: model doğruysa ve fotoğrafın nesli biliniyorsa seçenekler gösterilir.
const gensOf = photo => (photo.gen && GENS[nameOf(photo)]) || null;
const labelOf = (photo, id) => gensOf(photo)?.find(x => x.id === id)?.label || id;

function askGen() {
  const options = gensOf(car);
  $("answer").hidden = true;
  const box = $("genpick");
  box.replaceChildren(...options.map(o => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = o.label;
    b.dataset.id = o.id;
    b.addEventListener("click", () => pick(o.id));
    return b;
  }));
  box.hidden = false;
  say("Model doğru! Şimdi nesli seç.", "win");
}

function pick(id) {
  if (over || $("genpick").hidden) return;
  const right = id === car.gen;
  const item = document.createElement("li");
  item.textContent = `${right ? "✅" : "❌"} ${labelOf(car, id).split(" (")[0]}`;
  item.className = right ? "hit" : "miss";
  $("history").prepend(item);
  round.guesses.push({ gen: id });
  keep();
  if (right) return finish(true, "Doğru!");
  $("genpick").querySelector(`[data-id="${id}"]`).disabled = true;
  tries--;
  lights(tries);
  if (tries === 0) finish(false, "Bilemedin. Cevap:");
  else say(`Model doğru, nesil yanlış. ${tries} hakkın kaldı.`, "lose");
}

function submit(guess) {
  if (guess.gen) return pick(guess.gen);
  if (over) return;
  const part = isPart();
  const sameBrand = !part && guess.brand === car.brand;
  // Fiat Egea, yurt dışında Tipo adıyla satılır: ikisi de doğru sayılır.
  const same = model => (model === "Tipo" ? "Egea" : model);
  const correct = part ? guess.part === car.part : sameBrand && (isKey() || same(guess.model) === same(car.model));
  const group = isKey() && !correct && sameGroup(guess.brand, car.brand);
  const text = part ? partName(guess.part) : labelFor(guess);
  const item = document.createElement("li");
  item.textContent = `${correct ? "✅" : sameBrand || group ? "🟡" : "❌"} ${text}`;
  item.className = correct ? "hit" : sameBrand || group ? "near" : "miss";
  item.title = text;
  $("history").prepend(item);
  $("guess").value = "";
  close();
  round.guesses.push(part ? { part: guess.part } : { brand: guess.brand, model: guess.model });
  keep();
  if (correct) return !part && !isKey() && gensOf(car) ? askGen() : finish(true, "Doğru!");

  tries--;
  lights(tries);
  if (tries === 0) return finish(false, "Bilemedin. Cevap:");
  if (part) frame(); // biraz uzaklaş
  say(`${sameBrand ? "Marka doğru, model yanlış." : group ? "Aynı grup, başka marka." : "Yanlış."} ${tries} hakkın kaldı.`, "lose");
}

const choose = item => submit(item.id ? { part: item.id } : item);

function close() {
  matches = [];
  $("suggestions").hidden = true;
  $("guess").setAttribute("aria-expanded", "false");
}

function suggest() {
  const words = norm($("guess").value).split(" ").filter(Boolean);
  // Parça modunda listeye bakıp seçilmesin diye öneriler 3 harften sonra açılır.
  if (!words.length || (isPart() && words.join("").length < 3)) return close();
  // Yazılan her parça, marka veya model adındaki bir kelimenin başıyla eşleşmeli.
  const fits = name => {
    const parts = name.split(" ");
    return name.replace(/ /g, "").startsWith(words.join("")) || words.every(w => parts.some(p => p.startsWith(w)));
  };
  // Parça modunda Türkçe ad, İngilizce ad ve takma adların hepsi aranır.
  matches = isPart()
    ? PARTS.filter(p => [p.tr, p.en, ...p.alias].some(n => fits(norm(n))))
    : isKey()
    ? BRANDS.filter(b => fits(norm(b.brand)))
    : CARS.filter(car => fits(norm(nameOf(car))));
  active = 0;
  render();
}

function render() {
  const list = $("suggestions");
  list.replaceChildren(...matches.map((car, i) => {
    const li = document.createElement("li");
    li.role = "option";
    li.textContent = labelFor(car);
    li.setAttribute("aria-selected", i === active);
    li.addEventListener("click", () => choose(car));
    return li;
  }));
  if (!matches.length) {
    const li = document.createElement("li");
    li.textContent = isPart() ? "Eşleşen parça yok" : isKey() ? "Eşleşen marka yok" : "Eşleşen araba yok";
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
    choose(matches[active]);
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
$("photo").addEventListener("error", () => {
  if ($("photo").getAttribute("src") !== car.url) $("photo").src = car.url;
});
try { $("hard").checked = localStorage.getItem("kaccaov-zor") === "1"; } catch {}
$("hard").addEventListener("change", () => save("kaccaov-zor", $("hard").checked ? 1 : 0));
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

// Fotoğrafı sürükleyip tam halini görmeyi engelle.
for (const type of ["dragstart", "contextmenu"])
  document.querySelector(".frame").addEventListener(type, e => e.preventDefault());
