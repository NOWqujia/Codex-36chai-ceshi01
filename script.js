const forms = [
  {
    id: "簪",
    name: "发簪",
    en: "HAIRPIN",
    desc: "单股直身，最古老也最日常的束发之器。由“笄”演变而来，可固定发髻，也可独立成景。",
    detail: ["单股", "固定发髻", "日常至礼服"],
  },
  {
    id: "钗",
    name: "发钗",
    en: "HAIR FORK",
    desc: "簪体分作双股，入发后更稳固。古人以“钗”寄情，折钗分赠，也成为长久相守的意象。",
    detail: ["双股", "稳固承重", "唐宋尤盛"],
  },
  {
    id: "摇",
    name: "步摇",
    en: "TREMBLING PIN",
    desc: "簪首垂珠缀玉，行走时随步轻摇。它让静止的首饰拥有节奏，是盛装造型中的点睛之笔。",
    detail: ["流苏", "动态光泽", "仪式盛装"],
  },
  {
    id: "笄",
    name: "发笄",
    en: "JI PIN",
    desc: "早期束发用具，形制简素而庄重。“及笄”亦指女子成年，是发间器物与人生礼俗的联结。",
    detail: ["古制", "简素", "成人礼俗"],
  },
];

const products = [
  { name: "丹凤衔珠 · 金色发钗", category: "发钗", price: 369, tag: "馆藏灵感", pos: "82% 48%" },
  { name: "凝露 · 白玉发簪", category: "发簪", price: 259, tag: "本周新作", pos: "72% 56%" },
  { name: "乌木莲心 · 木簪", category: "发簪", price: 129, tag: "匠人手作", pos: "92% 58%" },
  { name: "南珠流光 · 步摇", category: "步摇", price: 329, tag: "人气之选", pos: "60% 55%" },
  { name: "山茶绒花 · 边夹", category: "挂饰", price: 159, tag: "非遗绒花", pos: "57% 30%" },
  { name: "朱砂云锦 · 汉服披帛", category: "汉服", price: 499, tag: "限定织造", pos: "97% 82%" },
];

const categories = ["全部", "发簪", "发钗", "步摇", "汉服", "挂饰"];
let activeForm = 0;
let activeFilter = "全部";
let cartCount = 0;
let hair = "中长发";
let occasion = "日常通勤";
let toastTimer;

const byId = (id) => document.getElementById(id);

function renderForms() {
  byId("form-tabs").innerHTML = forms
    .map(
      (form, index) => `
        <button type="button" role="tab" aria-selected="${index === activeForm}" class="${index === activeForm ? "active" : ""}" data-index="${index}">
          <span>${form.id}</span>${form.name}<small>${form.en}</small>
        </button>`,
    )
    .join("");

  const form = forms[activeForm];
  byId("form-number").textContent = `0${activeForm + 1}`;
  byId("form-en").textContent = form.en;
  byId("form-name").textContent = form.name;
  byId("form-desc").textContent = form.desc;
  byId("form-details").innerHTML = form.detail.map((item) => `<li>${item}</li>`).join("");
  byId("artifact-mark").textContent = form.id;
  byId("artifact").className = `artifact artifact-${activeForm}`;
  byId("second-stick").hidden = activeForm !== 1 && activeForm !== 2;
  byId("tassel").hidden = activeForm !== 2;
}

function renderFilters() {
  byId("filters").innerHTML = categories
    .map(
      (category) =>
        `<button type="button" class="${category === activeFilter ? "active" : ""}" data-category="${category}">${category}</button>`,
    )
    .join("");
}

function renderProducts() {
  const visible = products.filter(
    (product) => activeFilter === "全部" || product.category === activeFilter,
  );
  byId("product-grid").innerHTML = visible
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image" style="background-position:${product.pos}">
            <span>${product.tag}</span>
            <button type="button" class="quick-add" data-product="${product.name}" aria-label="将${product.name}加入锦囊">＋</button>
          </div>
          <div class="product-info">
            <div><small>${product.category}</small><h3>${product.name}</h3></div>
            <b>¥${product.price}</b>
          </div>
        </article>`,
    )
    .join("");
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateRecommendation() {
  const hairText =
    hair === "短发"
      ? "小巧边簪或绒花发夹，不必盘髻也能稳稳佩戴。"
      : hair === "及腰长发"
        ? "承重力更好的双股发钗，可托住饱满发髻。"
        : "一支中长木簪或玉簪，简约盘发即可成型。";
  const occasionText =
    occasion === "婚礼宴会"
      ? " 宴会可叠加一支珍珠步摇，行走更有光泽。"
      : occasion === "汉服出游"
        ? " 搭配同色系流苏挂饰，镜头前更有层次。"
        : " 选择低垂坠、轻分量款式，久戴更舒适。";
  byId("recommendation-text").textContent = hairText + occasionText;
}

byId("form-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  activeForm = Number(button.dataset.index);
  renderForms();
});

byId("filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeFilter = button.dataset.category;
  renderFilters();
  renderProducts();
});

byId("product-grid").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-product]");
  if (!button) return;
  cartCount += 1;
  byId("cart-count").textContent = cartCount;
  showToast(`「${button.dataset.product}」已收入锦囊`);
});

document.querySelectorAll(".choice-row").forEach((row) => {
  row.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (!button) return;
    row.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (row.id === "hair-choices") hair = button.dataset.value;
    if (row.id === "occasion-choices") occasion = button.dataset.value;
    updateRecommendation();
  });
});

byId("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  byId("newsletter-form").hidden = true;
  byId("newsletter-success").hidden = false;
});

renderForms();
renderFilters();
renderProducts();
updateRecommendation();
