"use strict";

/*
 * Overlay de presentes — versão otimizada
 * Edite a lista de presentes somente em config.js.
 */

const track = document.getElementById("track");

function createPair(item, index) {
  const card = document.createElement("article");
  card.className = "pair";
  card.setAttribute("aria-label", item.nome || `Par ${index + 1}`);

  const inner = document.createElement("div");
  inner.className = "inner";

  const number = document.createElement("span");
  number.className = "index";
  number.textContent = String(index + 1).padStart(2, "0");

  function createVisual(src, alt) {
    const visual = document.createElement("div");
    visual.className = "visual";

    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.width = 68;
    img.height = 61;
    img.loading = "eager";
    img.decoding = "async";
    img.draggable = false;
    img.onerror = () => console.warn("Não foi possível carregar:", src);

    visual.append(img);
    return visual;
  }

  const gift = createVisual(item.presente, "Presente");

  const arrow = document.createElement("div");
  arrow.className = "arrow";
  arrow.textContent = "›";
  arrow.setAttribute("aria-hidden", "true");

  const action = createVisual(item.acao, "Ação Minecraft");

  const name = document.createElement("div");
  name.className = "action-name";
  name.textContent = item.nome || "";

  inner.append(number, gift, arrow, action, name);
  card.append(inner);
  return card;
}

function makeGroup() {
  const group = document.createElement("div");
  group.className = "group";

  const fragment = document.createDocumentFragment();
  PRESENTES.forEach((item, index) => fragment.append(createPair(item, index)));
  group.append(fragment);
  return group;
}

if (!Array.isArray(PRESENTES) || PRESENTES.length === 0) {
  console.info("Nenhum overlay ativo ou nenhum card configurado em config.js.");
} else {
  const viewport = document.querySelector(".viewport");
  const firstGroup = makeGroup();
  let secondGroup = null;
  let imagesReady = false;
  let needsLoop = false;
  track.append(firstGroup);

  function updateCarousel() {
    const style = getComputedStyle(firstGroup);
    const trailingGap = Number.parseFloat(style.paddingRight) || 0;
    const cardsWidth = Math.max(0, firstGroup.scrollWidth - trailingGap);
    const viewportWidth = viewport.clientWidth || viewport.getBoundingClientRect().width;
    needsLoop = cardsWidth > viewportWidth + 1;

    if (needsLoop && !secondGroup) {
      secondGroup = firstGroup.cloneNode(true);
      secondGroup.setAttribute("aria-hidden", "true");
      track.append(secondGroup);
    } else if (!needsLoop && secondGroup) {
      secondGroup.remove();
      secondGroup = null;
    }

    if (needsLoop && imagesReady) track.classList.add("is-ready");
    else track.classList.remove("is-ready");
  }

  // A duplicação só entra quando a fileira ocupa mais espaço que a área visível.
  updateCarousel();
  if (typeof ResizeObserver === "function") {
    const resizeObserver = new ResizeObserver(updateCarousel);
    resizeObserver.observe(viewport);
  } else {
    window.addEventListener("resize", updateCarousel);
  }

  // Pré-carrega e decodifica as imagens originais antes de iniciar qualquer rolagem.
  const uniqueImages = new Map();
  firstGroup.querySelectorAll("img").forEach((img) => {
    uniqueImages.set(img.currentSrc || img.src, img);
  });

  function waitForImage(img) {
    const loaded = img.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });

    return loaded.then(async () => {
      if (img.naturalWidth && typeof img.decode === "function") {
        try {
          await img.decode();
        } catch (error) {
          console.warn("Não foi possível decodificar:", img.currentSrc || img.src);
        }
      }
    });
  }

  Promise.all([...uniqueImages.values()].map(waitForImage)).then(() => {
    imagesReady = true;
    updateCarousel();
  });
}

// A duração da rolagem permanece no CSS; o JS só decide se o loop é necessário.

