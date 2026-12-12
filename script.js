const panelData = {
  food: {
    kicker: "Sog'lom ovqat",
    title: "Bugun nimani tanlaysiz?",
    badge: "🥦",
    content: `
      <div class="option-grid">
        <button class="option-card" type="button" data-answer="Sabzavot kerak — a'lo!"><span class="emoji">🥕</span><strong>Sabzavotlar</strong><small>Quvvat va vitamin</small></button>
        <button class="option-card" type="button" data-answer="Meva tanlandi — mazali va foydali!"><span class="emoji">🍎</span><strong>Mevalar</strong><small>Tabiiy shirinlik</small></button>
        <button class="option-card" type="button" data-answer="Sut mahsulotlari tanlandi!"><span class="emoji">🥛</span><strong>Sutli taomlar</strong><small>Sog'lom suyaklar</small></button>
      </div>`
  },
  sport: {
    kicker: "Harakat va g'alaba",
    title: "Sport turini tanlang",
    badge: "🏆",
    content: `
      <div class="option-grid">
        <button class="option-card" type="button" data-answer="Boks bilan shug'ullandingiz — kuchli bo'ling!"><span class="emoji">🥊</span><strong>Boks</strong><small>Kuch va chaqqonlik</small></button>
        <button class="option-card" type="button" data-answer="Shaxmat tanlandi — miyani mashq qiling!"><span class="emoji">♟️</span><strong>Shaxmat</strong><small>Mantiq va diqqat</small></button>
        <button class="option-card" type="button" data-answer="Kurash tanlandi — jasoratli natija!"><span class="emoji">🤼</span><strong>Kurash</strong><small>Kuch va chidamlilik</small></button>
      </div>`
  },
  learn: {
    kicker: "Bilim sari",
    title: "Qahramonlardan o'rganing",
    badge: "📚",
    content: `
      <div class="option-grid">
        <button class="option-card" type="button" data-answer="Amir Temur haqida ajoyib!"><span class="emoji">🧔🏻</span><strong>Amir Temur</strong><small>Buyuk bobomiz</small></button>
        <button class="option-card" type="button" data-answer="Alisher Navoiy hikmatlari kashf qilindi!"><span class="emoji">👳🏻</span><strong>Alisher Navoiy</strong><small>Adabiyot va hikmat</small></button>
        <button class="option-card" type="button" data-answer="Zulfiya ijodi bilan tanishing!"><span class="emoji">👩🏻</span><strong>Zulfiya</strong><small>She'r va ilhom</small></button>
      </div>`
  },
  sleep: {
    kicker: "Dam olish vaqti",
    title: "Uyqudan oldin",
    badge: "🌙",
    content: `
      <div class="water-visual">
        <div class="water-glass"></div>
        <div class="water-copy">
          <strong>8:30 — O'rin tayyorlang</strong>
          <p>Tabiiy suv iching, telefonni quyida qoldiring va ertak tinglang.</p>
        </div>
      </div>
      <div class="option-grid" style="margin-top:12px">
        <button class="option-card" type="button" data-answer="Tabiiy suv ichdingiz — juda to'g'ri!"><span class="emoji">💧</span><strong>Tabiiy suv</strong><small>18+ zararsiz</small></button>
        <button class="option-card" type="button" data-answer="Ertakni tinglash vaqtida yurak tinchlandi."><span class="emoji">🦊</span><strong>Chiroyli ertak</strong><small>10 daqiqa</small></button>
        <button class="option-card" type="button" data-answer="Uyqu rejimi faol — erta yoting!"><span class="emoji">🌟</span><strong>O'z vaqtida dam olish</strong><small>Rivojlanish uchun</small></button>
      </div>`
  }
};

const overlay = document.getElementById("overlay");
const panelTitle = document.getElementById("panelTitle");
const panelKicker = document.getElementById("panelKicker");
const panelBadge = document.getElementById("panelBadge");
const panelContent = document.getElementById("panelContent");
const toast = document.getElementById("toast");

function openPanel(key) {
  const data = panelData[key];
  panelTitle.textContent = data.title;
  panelKicker.textContent = data.kicker;
  panelBadge.textContent = data.badge;
  panelContent.innerHTML = data.content;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function closePanel() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".menu-card").forEach(card => {
  card.addEventListener("click", () => openPanel(card.dataset.panel));
});

document.querySelector(".close-panel").addEventListener("click", closePanel);
overlay.addEventListener("click", event => {
  if (event.target === overlay) closePanel();
});

document.addEventListener("click", event => {
  const answer = event.target.closest("[data-answer]");
  if (!answer) return;
  showToast(answer.dataset.answer);
  answer.style.borderColor = "#59bf73";
  setTimeout(closePanel, 900);
});

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
    const labels = { home:"Bosh sahifa", tasks:"Kunlik rejalar ochildi", achievements:"Yutuqlar ko'rinmoqda" };
    showToast(labels[item.dataset.nav]);
  });
});

document.querySelector(".notification").addEventListener("click", () => showToast("Yangi xabar yo'q — hammasi joyida!"));
document.querySelector(".profile").addEventListener("click", () => showToast("Ali — 7 yosh"));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanel();
});
