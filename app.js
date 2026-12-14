const garments = [
  { id: "linen-shirt", name: "Camisa de lino", detail: "Lino · Marfil", category: "tops", color: "#e9e1d0", type: "shirt", fill: "#d8cdb8", stroke: "#b9ad98" },
  { id: "soft-knit", name: "Jersey suave", detail: "Punto · Verde salvia", category: "tops", color: "#e2e8de", type: "sweater", fill: "#9dad92", stroke: "#7c8e72" },
  { id: "classic-tee", name: "Camiseta clásica", detail: "Algodón · Azul cielo", category: "tops", color: "#e2e9ed", type: "tee", fill: "#91a9b5", stroke: "#728e9c" },
  { id: "long-coat", name: "Abrigo ligero", detail: "Mezcla · Camel", category: "outerwear", color: "#eee5dc", type: "coat", fill: "#b88e69", stroke: "#94704f" },
  { id: "denim-jacket", name: "Chaqueta denim", detail: "Denim · Índigo", category: "outerwear", color: "#e4e8ed", type: "jacket", fill: "#687f9b", stroke: "#506782" },
  { id: "wide-trousers", name: "Pantalón wide leg", detail: "Sarga · Terracota", category: "bottoms", color: "#f0e5df", type: "trousers", fill: "#aa7562", stroke: "#875845" },
  { id: "sleep-shirt", name: "Camisón clásico", detail: "Algodón opaco · Ciruela", category: "lingerie", color: "#eee6eb", type: "sleepShirt", fill: "#927486", stroke: "#74596a" },
  { id: "pajama-top", name: "Pijama clásico", detail: "Algodón opaco · Azul", category: "lingerie", color: "#e5e9ef", type: "pajama", fill: "#7485a0", stroke: "#586b88" },
  { id: "wrap-robe", name: "Bata cruzada", detail: "Satén opaco · Verde", category: "lingerie", color: "#e4ebe4", type: "robe", fill: "#829782", stroke: "#637763" },
];

const grid = document.querySelector("#garment-grid");
const input = document.querySelector("#photo-input");
const personPhoto = document.querySelector("#person-photo");
const overlay = document.querySelector("#garment-overlay");
const emptyState = document.querySelector("#empty-state");
const consent = document.querySelector("#consent");
const photoStatus = document.querySelector("#photo-status");
const photoGallery = document.querySelector("#photo-gallery");
const photos = [];
let selectedGarment = null;
let activePhotoId = null;
let nextPhotoId = 0;
let activeCategory = "all";

function garmentSvg(garment) {
  const fill = garment.fill;
  const stroke = garment.stroke;
  const common = `fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"`;
  const paths = {
    shirt: `<path ${common} d="M25 14 35 9l8 6 8-6 10 5 9 12-9 5-5-7v30H26V24l-5 7-9-5 12-12Z"/><path d="m35 9 8 6-4 7-4-7m0-6 4 6" fill="#f3eee5" stroke="${stroke}" stroke-width="1.2"/><path d="M40 23v27" stroke="${stroke}" stroke-width="1"/><circle cx="40" cy="30" r="1" fill="${stroke}"/><circle cx="40" cy="37" r="1" fill="${stroke}"/>`,
    sweater: `<path ${common} d="m25 14 10-5 5 6 5-6 10 5 10 11-8 7-5-7v30H28V25l-5 7-8-7 10-11Z"/><path d="M35 10q5 7 10 0" fill="none" stroke="${stroke}" stroke-width="1.5"/><path d="M29 49h22" stroke="${stroke}" stroke-width="1.4"/>`,
    tee: `<path ${common} d="m27 13 8-4q5 5 10 0l8 4 12 10-7 8-7-6v29H28V25l-7 6-7-8 13-10Z"/><path d="M35 10q5 7 10 0" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    coat: `<path ${common} d="m26 13 9-4 5 6 5-6 9 4 8 12-7 5-5-7v31H29V23l-5 7-7-5 9-12Z"/><path d="m35 10 5 5 5-5-4 13 4 25-5 6-5-6 4-25-4-13Z" fill="#d0a886" stroke="${stroke}" stroke-width="1.2"/><path d="m34 34-4 2m16-2 4 2" stroke="${stroke}" stroke-width="1.2"/>`,
    jacket: `<path ${common} d="m26 13 9-4 5 6 5-6 9 4 9 12-7 6-6-8v30H29V23l-6 8-7-6 10-12Z"/><path d="m35 10 5 5 5-5v42H35V10Z" fill="#8095ad" stroke="${stroke}" stroke-width="1.2"/><path d="M40 16v34m-3-24h2m2 8h2" stroke="${stroke}" stroke-width="1"/>`,
    trousers: `<path ${common} d="M29 11h22l2 15-3 31H39l-2-22-2 22H24l3-31 2-15Z"/><path d="M28 25h25m-16 1v8m5-8v8" fill="none" stroke="${stroke}" stroke-width="1.2"/>`,
    sleepShirt: `<path ${common} d="M28 12h24l7 10-5 5-5-6v35H31V21l-5 6-5-5 7-10Z"/><path d="M35 12q5 7 10 0M40 21v29m-3-21h2m2 8h2" fill="none" stroke="${stroke}" stroke-width="1.4"/>`,
    pajama: `<path ${common} d="m27 13 8-4 5 5 5-5 8 4 8 11-7 5-5-7v30H31V22l-5 7-7-5 8-11Z"/><path d="m35 10 5 4 5-4v42h-10V10Z" fill="#91a0b7" stroke="${stroke}" stroke-width="1.2"/><path d="M40 15v31m-3-22h2m2 7h2" stroke="${stroke}" stroke-width="1"/>`,
    robe: `<path ${common} d="m27 13 8-4 5 5 5-5 8 4 8 12-7 5-5-7v30H31V23l-5 7-7-5 8-12Z"/><path d="m35 10 5 4 5-4-4 13 8 30H31l8-30-4-13Z" fill="#9aaa99" stroke="${stroke}" stroke-width="1.2"/><path d="M33 35h14m-7-9v17" stroke="${stroke}" stroke-width="1.2"/>`,
  };
  return `<svg viewBox="0 0 80 70" role="img" aria-label="${garment.name}">${paths[garment.type]}</svg>`;
}

function renderGarments() {
  grid.innerHTML = "";
  garments.filter((garment) => activeCategory === "all" || garment.category === activeCategory).forEach((garment) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `garment-card${selectedGarment?.id === garment.id ? " selected" : ""}`;
    card.setAttribute("aria-pressed", String(selectedGarment?.id === garment.id));
    card.innerHTML = `<span class="garment-check" aria-hidden="true">✓</span><span class="garment-art" style="--swatch:${garment.color}">${garmentSvg(garment)}</span><span class="garment-info"><span class="garment-name">${garment.name}</span><span class="garment-detail">${garment.detail}</span></span>`;
    card.addEventListener("click", () => selectGarment(garment));
    grid.append(card);
  });
}

function renderPhotoGallery() {
  photoGallery.innerHTML = "";
  photoGallery.hidden = photos.length === 0;
  photos.forEach((photo, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "photo-thumb-wrap";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-thumb";
    button.setAttribute("aria-label", `Mostrar foto ${index + 1}`);
    button.setAttribute("aria-pressed", String(photo.id === activePhotoId));
    button.innerHTML = `<img src="${photo.url}" alt="">`;
    button.addEventListener("click", () => selectPhoto(photo.id));
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "photo-thumb-remove";
    removeButton.setAttribute("aria-label", `Quitar foto ${index + 1}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => removePhoto(photo.id));
    wrapper.append(button, removeButton);
    photoGallery.append(wrapper);
  });
}

function selectPhoto(id) {
  const photo = photos.find((item) => item.id === id);
  if (!photo) return;
  activePhotoId = id;
  personPhoto.src = photo.url;
  personPhoto.hidden = false;
  emptyState.hidden = true;
  document.querySelector("#change-photo").hidden = false;
  renderPhotoGallery();
}

function removePhoto(id) {
  const index = photos.findIndex((photo) => photo.id === id);
  if (index < 0) return;
  const [removed] = photos.splice(index, 1);
  URL.revokeObjectURL(removed.url);
  if (activePhotoId === id) {
    const nextPhoto = photos[Math.min(index, photos.length - 1)];
    if (nextPhoto) {
      selectPhoto(nextPhoto.id);
    } else {
      activePhotoId = null;
      personPhoto.removeAttribute("src");
      personPhoto.hidden = true;
      emptyState.hidden = false;
      document.querySelector("#change-photo").hidden = true;
      selectedGarment = null;
      overlay.hidden = true;
      overlay.innerHTML = "";
      document.querySelector("#remove-garment").hidden = true;
      document.querySelector("#photo-hint").hidden = true;
      renderGarments();
    }
  }
  renderPhotoGallery();
}

function selectGarment(garment) {
  if (!consent.checked) {
    showStatus("Confirma que tienes 18 años o más y permiso para usar la foto.");
    consent.focus();
    consent.parentElement.classList.add("consent-required");
    window.setTimeout(() => consent.parentElement.classList.remove("consent-required"), 1400);
    return;
  }
  if (personPhoto.hidden) {
    showStatus("Sube una foto para probarte esta prenda.");
    document.querySelector("#upload-button").focus();
    return;
  }
  showStatus("");
  selectedGarment = garment;
  overlay.className = `garment-overlay${garment.category === "bottoms" ? " bottoms" : ""}`;
  overlay.innerHTML = garmentSvg(garment);
  overlay.hidden = false;
  document.querySelector("#remove-garment").hidden = false;
  document.querySelector("#photo-hint").hidden = false;
  renderGarments();
}

function showStatus(message) {
  photoStatus.textContent = message;
}

function openPicker() {
  if (!consent.checked) {
    showStatus("Confirma que tienes 18 años o más y permiso para usar la foto.");
    consent.focus();
    consent.parentElement.classList.add("consent-required");
    window.setTimeout(() => consent.parentElement.classList.remove("consent-required"), 1400);
    return;
  }
  input.click();
}

document.querySelector("#upload-button").addEventListener("click", openPicker);
document.querySelector("#change-photo").addEventListener("click", openPicker);

input.addEventListener("change", async () => {
  const files = Array.from(input.files || []);
  input.value = "";
  if (!files.length) return;
  const candidates = files.filter((file) => file.type.startsWith("image/"));
  let unreadableCount = files.length - candidates.length;
  const loadedPhotos = await Promise.all(candidates.map((file) => new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve({ id: ++nextPhotoId, url });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      unreadableCount += 1;
      resolve(null);
    };
    image.src = url;
  })));
  const addedPhotos = loadedPhotos.filter(Boolean);
  photos.push(...addedPhotos);
  if (addedPhotos.length) selectPhoto(addedPhotos[addedPhotos.length - 1].id);
  showStatus(unreadableCount ? `Se omitieron ${unreadableCount} archivo(s) que no se pudieron abrir.` : "");
});

document.querySelectorAll(".category-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;
    document.querySelectorAll(".category-tab").forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    renderGarments();
  });
});

document.querySelector("#remove-garment").addEventListener("click", () => {
  selectedGarment = null;
  overlay.hidden = true;
  overlay.innerHTML = "";
  document.querySelector("#remove-garment").hidden = true;
  document.querySelector("#photo-hint").hidden = true;
  renderGarments();
});

renderGarments();
