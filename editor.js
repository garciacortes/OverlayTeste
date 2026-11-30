"use strict";

const GIFT_FILES = [
  "assets/presentes/Bola_de_Futebol.webp",
  "assets/presentes/Bone.webp",
  "assets/presentes/Capybara.webp",
  "assets/presentes/Chapeu_e_Bigode.webp",
  "assets/presentes/Chuva_de_meteoros.webp",
  "assets/presentes/Cisne.webp",
  "assets/presentes/Cogumelo_Cantor.webp",
  "assets/presentes/Colar_da_amizade.webp",
  "assets/presentes/Confete.webp",
  "assets/presentes/Controle_de_videogame.webp",
  "assets/presentes/Coracoes.webp",
  "assets/presentes/Corgi.webp",
  "assets/presentes/DJ_oculos.webp",
  "assets/presentes/Fogos_de_artificio_efeito_aranha.webp",
  "assets/presentes/Fogos_de_artificio.webp",
  "assets/presentes/Galaxia.webp",
  "assets/presentes/Grou_de_papel.webp",
  "assets/presentes/Heart_Me.webp",
  "assets/presentes/Incrivel.webp",
  "assets/presentes/Leon_o_gatinho.webp",
  "assets/presentes/Likes.webp",
  "assets/presentes/Luvas_de_boxe.webp",
  "assets/presentes/Maos_em_coracao.webp",
  "assets/presentes/Maos_fazendo_coracao.webp",
  "assets/presentes/Marca_do_Amor.webp",
  "assets/presentes/Mini_dino.webp",
  "assets/presentes/Muito_bem_.webp",
  "assets/presentes/oculos_do_Amor.webp",
  "assets/presentes/oculos_escuros.webp",
  "assets/presentes/Perfume.webp",
  "assets/presentes/Pistola_de_dinheiro.webp",
  "assets/presentes/Popular.webp",
  "assets/presentes/presente-04.png",
  "assets/presentes/Rosa_10.webp",
  "assets/presentes/Rosa.webp",
  "assets/presentes/Rosquinha.webp",
  "assets/presentes/Seguir.webp",
  "assets/presentes/Super_GG.webp",
  "assets/presentes/Urso_Misha.webp"
];
const ACTION_FILES = [
  "assets/acoes/Bone.png",
  "assets/acoes/Capybara.png",
  "assets/acoes/Chapeu_e_Bigode.png",
  "assets/acoes/Chuva_de_meteoros.png",
  "assets/acoes/Cisne.png",
  "assets/acoes/Cogumelo_Cantor.png",
  "assets/acoes/Colar_da_amizade.png",
  "assets/acoes/Confete.png",
  "assets/acoes/Controle_de_videogame.png",
  "assets/acoes/Coracoes.png",
  "assets/acoes/Corgi.png",
  "assets/acoes/DJ_oculos.png",
  "assets/acoes/Fogos_de_artificio_efeito_aranha.webp",
  "assets/acoes/Fogos_de_artificio.webp",
  "assets/acoes/Galaxia.webp",
  "assets/acoes/Grou_de_papel.webp",
  "assets/acoes/Incrivel.png",
  "assets/acoes/Leon_o_gatinho.webp",
  "assets/acoes/Likes.webp",
  "assets/acoes/Luvas_de_boxe.webp",
  "assets/acoes/Maos_em_coracao.webp",
  "assets/acoes/Maos_fazendo_coracao.webp",
  "assets/acoes/Marca_do_Amor.webp",
  "assets/acoes/Mini_dino.webp",
  "assets/acoes/Muito_bem_.webp",
  "assets/acoes/oculos_do_Amor.webp",
  "assets/acoes/oculos_escuros.webp",
  "assets/acoes/Perfume.webp",
  "assets/acoes/Pistola_de_dinheiro.webp",
  "assets/acoes/Popular.png",
  "assets/acoes/Rosa_10.webp",
  "assets/acoes/Rosa_acao.png",
  "assets/acoes/Rosquinha.webp",
  "assets/acoes/Seguir.webp",
  "assets/acoes/Super_GG.webp",
  "assets/acoes/Urso_Misha.webp"
];
const list = document.getElementById("cardsList");
const picker = document.getElementById("imagePicker");
const imageOptions = document.getElementById("imageOptions");
const imageSearch = document.getElementById("imageSearch");
const saveButton = document.getElementById("saveButton");
const saveHeading = document.getElementById("saveHeading");
const saveStatus = document.getElementById("saveStatus");
const statusIndicator = document.getElementById("statusIndicator");
const dashboardView = document.getElementById("dashboardView");
const editorView = document.getElementById("editorView");
const groupHomeView = document.getElementById("groupHomeView");
const groupDetailView = document.getElementById("groupDetailView");
const createDialog = document.getElementById("createOverlayDialog");
const discardDialog = document.getElementById("discardDialog");
let idCounter = 0;
let currentOverlayId = null;
let selectedGroupId = null;
let choosing = null;
let pendingAction = null;
let pendingDeletion = null;

function createId(prefix) {
  const uuid = globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : `${Date.now().toString(36)}-${(++idCounter).toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
  return `${prefix}-${uuid}`;
}

function clone(value) { return JSON.parse(JSON.stringify(value)); }

function normalizeStore(source, legacyItems) {
  const initial = source && Array.isArray(source.overlays)
    ? clone(source)
    : {
        version: 1,
        activeOverlayId: "overlay-principal",
        groups: [{ id: "group-hardcore", name: "Hardcore" }],
        overlays: [{
          id: "overlay-principal",
          name: "Overlay principal",
          groupId: "group-hardcore",
          cards: (Array.isArray(legacyItems) ? legacyItems : []).map((item, index) => ({
            id: `card-${String(index + 1).padStart(3, "0")}`,
            presente: item.presente,
            acao: item.acao,
            nome: item.nome
          }))
        }]
      };
  const rawGroups = Array.isArray(initial.groups) && initial.groups.length
    ? initial.groups
    : [{ id: "group-hardcore", name: "Hardcore" }];
  const usedGroupIds = new Set();
  const groups = rawGroups.map((group) => {
    let id = typeof group.id === "string" && group.id.trim() ? group.id : createId("group");
    while (usedGroupIds.has(id)) id = createId("group");
    usedGroupIds.add(id);
    return { id, name: typeof group.name === "string" ? group.name : "" };
  });
  const defaultGroupId = groups[0].id;
  const usedOverlayIds = new Set();
  const usedCardIds = new Set();
  const overlays = initial.overlays.map((overlay) => {
    let id = typeof overlay.id === "string" && overlay.id.trim() ? overlay.id : createId("overlay");
    while (usedOverlayIds.has(id)) id = createId("overlay");
    usedOverlayIds.add(id);
    const cards = (Array.isArray(overlay.cards) ? overlay.cards : []).map((card) => {
      let cardId = typeof card.id === "string" && card.id.trim() ? card.id : createId("card");
      while (usedCardIds.has(cardId)) cardId = createId("card");
      usedCardIds.add(cardId);
      return { id: cardId, presente: card.presente || "", acao: card.acao || "", nome: card.nome || "" };
    });
    const groupId = groups.some((group) => group.id === overlay.groupId) ? overlay.groupId : defaultGroupId;
    return { id, name: typeof overlay.name === "string" ? overlay.name : "", groupId, cards };
  });
  const activeOverlayId = overlays.some((overlay) => overlay.id === initial.activeOverlayId)
    ? initial.activeOverlayId
    : null;
  return { version: 1, activeOverlayId, groups, overlays };
}

let store = normalizeStore(typeof OVERLAY_DATA === "undefined" ? null : OVERLAY_DATA, PRESENTES);
let savedSnapshot = JSON.stringify(store);
let dirty = false;

function setStatus(kind, heading, message) {
  saveHeading.textContent = heading;
  saveStatus.textContent = message;
  statusIndicator.className = `status-indicator${kind ? ` is-${kind}` : ""}`;
}

function updateDirtyState() {
  dirty = JSON.stringify(store) !== savedSnapshot;
  if (dirty) setStatus("dirty", "Alterações não salvas", "Salve para atualizar o config.js usado pelo overlay.");
  else setStatus("", "Tudo em dia", "As configurações estão sincronizadas com config.js.");
}

function overlayById(id) { return store.overlays.find((overlay) => overlay.id === id) || null; }
function isActive(overlay) { return store.activeOverlayId === overlay.id; }
function imageName(path) { return path.split("/").pop(); }

function renderDashboard() {
  const container = document.getElementById("groupList");
  container.replaceChildren();
  document.getElementById("overlayCount").textContent = `${store.overlays.length} ${store.overlays.length === 1 ? "overlay" : "overlays"} · ${store.groups.length} ${store.groups.length === 1 ? "grupo" : "grupos"}`;

  store.groups.forEach((group) => {
    const groupOverlays = store.overlays.filter((overlay) => overlay.groupId === group.id);
    const activeCount = groupOverlays.filter(isActive).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "group-card";
    card.setAttribute("aria-label", `Abrir grupo ${group.name}, ${groupOverlays.length} overlays`);

    const icon = document.createElement("span");
    icon.className = "group-card-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M4 9h16M9 9v11"/></svg>';
    const copy = document.createElement("span");
    copy.className = "group-card-copy";
    const title = document.createElement("strong");
    title.textContent = group.name || "Grupo sem nome";
    const description = document.createElement("span");
    description.textContent = `${groupOverlays.length} ${groupOverlays.length === 1 ? "overlay" : "overlays"}${activeCount ? " · overlay ativo" : ""}`;
    copy.append(title, description);
    const arrow = document.createElement("span");
    arrow.className = "group-card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    card.append(icon, copy, arrow);
    card.addEventListener("click", () => openGroup(group.id));
    container.append(card);
  });

  if (selectedGroupId && store.groups.some((group) => group.id === selectedGroupId)) renderGroupDetail();
}

function renderGroupDetail() {
  const group = store.groups.find((item) => item.id === selectedGroupId);
  if (!group) return;
  const name = document.getElementById("selectedGroupName");
  if (document.activeElement !== name) name.value = group.name;
  document.getElementById("pageTitle").textContent = "Gerenciar overlays";
  document.getElementById("pageIntro").textContent = "Confira e edite os overlays organizados por grupo.";
  const overlays = store.overlays.filter((overlay) => overlay.groupId === group.id);
  document.getElementById("groupDetailDescription").textContent = `${overlays.length} ${overlays.length === 1 ? "overlay neste grupo" : "overlays neste grupo"}. Somente um overlay pode ficar ativo por vez.`;
  const list = document.getElementById("overlayList");
  list.replaceChildren();
  if (overlays.length) {
    overlays.forEach((overlay) => list.append(createOverlayCard(overlay)));
  } else {
    const empty = document.createElement("div");
    empty.className = "empty-state group-empty-state";
    empty.innerHTML = '<span class="empty-icon" aria-hidden="true">＋</span><strong>Este grupo ainda não tem overlays</strong><p>Crie um overlay para começar a organizar os cards desse modo.</p>';
    list.append(empty);
  }
}

function openGroup(id) {
  selectedGroupId = id;
  groupHomeView.hidden = true;
  groupDetailView.hidden = false;
  renderGroupDetail();
  window.scrollTo(0, 0);
}

function createOverlayCard(overlay) {
  const active = isActive(overlay);
  const card = document.createElement("article");
  card.className = `overlay-card${active ? " is-active" : ""}`;

  const icon = document.createElement("div");
  icon.className = "overlay-card-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M4 9h16M9 9v11"/></svg>';

  const meta = document.createElement("div");
  meta.className = "overlay-meta";
  const metaTop = document.createElement("div");
  metaTop.className = "overlay-meta-top";
  const name = document.createElement("input");
  name.className = "overlay-name-inline";
  name.type = "text";
  name.maxLength = 80;
  name.value = overlay.name;
  name.setAttribute("aria-label", `Nome do overlay ${overlay.name || "sem nome"}`);
  name.addEventListener("input", () => { overlay.name = name.value; name.setAttribute("aria-label", `Nome do overlay ${name.value || "sem nome"}`); updateDirtyState(); });
  name.addEventListener("click", (event) => event.stopPropagation());

  const badge = document.createElement("span");
  badge.className = `state-badge${active ? " is-active" : ""}`;
  badge.textContent = active ? "Ativo" : "Desativado";
  metaTop.append(name, badge);
  const subline = document.createElement("div");
  subline.className = "overlay-subline";
  subline.textContent = `${overlay.cards.length} ${overlay.cards.length === 1 ? "card" : "cards"} · ${active ? "Exibido no overlay" : "Não está sendo exibido"}`;

  const groupSelect = document.createElement("select");
  groupSelect.className = "overlay-group-select";
  groupSelect.setAttribute("aria-label", `Grupo do overlay ${overlay.name}`);
  store.groups.forEach((group) => {
    const option = document.createElement("option");
    option.value = group.id;
    option.textContent = group.name;
    groupSelect.append(option);
  });
  groupSelect.value = overlay.groupId;
  groupSelect.addEventListener("change", () => {
    overlay.groupId = groupSelect.value;
    renderDashboard();
    updateDirtyState();
  });
  meta.append(metaTop, subline, groupSelect);

  const actions = document.createElement("div");
  actions.className = "overlay-actions";
  const open = document.createElement("button");
  open.type = "button";
  open.className = "overlay-open";
  open.textContent = "Editar cards  →";
  open.setAttribute("aria-label", `Abrir editor de ${overlay.name || "overlay sem nome"}`);
  open.addEventListener("click", () => openEditor(overlay.id));
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = `overlay-toggle${active ? "" : " is-off"}`;
  toggle.textContent = active ? "Desativar" : "Ativar overlay";
  toggle.setAttribute("aria-pressed", String(active));
  toggle.addEventListener("click", () => toggleOverlay(overlay.id));
  const remove = makeDeleteButton("overlay", overlay.id, null, `Excluir overlay ${overlay.name || "sem nome"}`);
  actions.append(open, toggle, remove);
  card.append(icon, meta, actions);
  return card;
}

function toggleOverlay(id) {
  store.activeOverlayId = store.activeOverlayId === id ? null : id;
  renderDashboard();
  renderEditorHeader();
  updateDirtyState();
}

function openEditor(id) {
  currentOverlayId = id;
  dashboardView.hidden = true;
  editorView.hidden = false;
  document.getElementById("pageTitle").textContent = "Editar overlay";
  document.getElementById("pageIntro").textContent = "Personalize os cards e salve para atualizar a configuração usada pelo overlay.";
  renderEditor();
  window.scrollTo(0, 0);
}

function renderEditorHeader() {
  const overlay = overlayById(currentOverlayId);
  if (!overlay) return;
  const name = document.getElementById("overlayName");
  if (document.activeElement !== name) name.value = overlay.name;
  const active = isActive(overlay);
  const badge = document.getElementById("activeEditorBadge");
  badge.className = `state-badge${active ? " is-active" : ""}`;
  badge.textContent = active ? "Ativo no overlay" : "Desativado";
  const action = document.getElementById("editorActiveButton");
  action.className = `state-action${active ? " is-active" : ""}`;
  action.textContent = active ? "Desativar overlay" : "Ativar overlay";
}

function renderEditor() {
  const overlay = overlayById(currentOverlayId);
  if (!overlay) return;
  renderEditorHeader();
  list.replaceChildren();
  document.getElementById("noCards").hidden = overlay.cards.length > 0;
  document.getElementById("cardCount").textContent = `${overlay.cards.length} ${overlay.cards.length === 1 ? "card" : "cards"}`;
  overlay.cards.forEach((card, index) => {
    const row = makeCardRow(overlay, card, index);
    list.append(row);
  });
}

function makeCardRow(overlay, item, index) {
  const row = document.createElement("article");
  row.className = "row";
  const number = document.createElement("span");
  number.className = "number";
  number.textContent = String(index + 1).padStart(2, "0");

  const pair = document.createElement("div");
  pair.className = "pair";
  const giftImage = makeImageButton(item, "presente", "Escolher imagem do presente");
  giftImage.classList.add("gift-image");
  const actionImage = makeImageButton(item, "acao", "Escolher imagem da ação");
  actionImage.classList.add("action-image");
  pair.append(giftImage, actionImage);
  const name = document.createElement("input");
  name.className = "name-input";
  name.type = "text";
  name.maxLength = 80;
  name.value = item.nome;
  name.placeholder = "Nome do card";
  name.setAttribute("aria-label", `Nome do card ${index + 1}`);
  name.addEventListener("input", () => { item.nome = name.value; updateDirtyState(); });
  pair.append(name);

  const controls = document.createElement("div");
  controls.className = "move-controls";
  controls.append(makeMoveButton("↑", "Mover para cima", overlay, item, index, -1), makeMoveButton("↓", "Mover para baixo", overlay, item, index, 1));
  const remove = makeDeleteButton("card", overlay.id, item.id, `Excluir card ${item.nome || index + 1}`);
  row.append(number, pair, controls, remove);
  return row;
}

function makeImageButton(item, field, label) {
  const path = item[field];
  const button = document.createElement("button");
  button.type = "button";
  button.className = `image-button${path ? "" : " is-empty"}`;
  button.title = path ? `${label}: ${imageName(path)} — clique para trocar` : `${label}: não selecionada — clique para escolher`;
  button.setAttribute("aria-label", button.title);
  if (path) {
    const img = document.createElement("img");
    img.src = path;
    img.alt = "";
    img.onerror = () => { button.dataset.invalid = "true"; };
    button.append(img);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "image-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = "+";
    button.append(placeholder);
  }
  button.addEventListener("click", () => openImagePicker(field, path, (newPath) => {
    item[field] = newPath;
    renderEditor();
    updateDirtyState();
  }));
  return button;
}

function makeDeleteButton(type, overlayId, cardId, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = type === "overlay" ? "delete-button overlay-delete" : "delete-button card-delete";
  button.title = label;
  button.setAttribute("aria-label", label);
  button.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5.5h13M7.5 5.5V3.7h5v1.8m-7.2 0 .8 11h7.8l.8-11M8.2 8.2v5.8m3.6-5.8v5.8"/></svg>';
  button.addEventListener("click", () => requestDelete(type, overlayId, cardId));
  return button;
}

function requestDelete(type, overlayId, cardId) {
  const overlay = overlayById(overlayId);
  const card = overlay && cardId ? overlay.cards.find((item) => item.id === cardId) : null;
  if (!overlay) return;
  pendingDeletion = { type, overlayId, cardId };
  document.getElementById("deleteTitle").textContent = type === "overlay" ? "Excluir overlay?" : "Excluir card?";
  document.getElementById("deleteMessage").textContent = type === "overlay"
    ? `“${overlay.name}” e todos os cards serão removidos. A exclusão só será gravada quando você salvar.`
    : `“${card ? card.nome : "Este card"}” será removido deste overlay. A exclusão só será gravada quando você salvar.`;
  document.getElementById("deleteDialog").showModal();
}

function confirmDelete() {
  if (!pendingDeletion) return;
  const { type, overlayId, cardId } = pendingDeletion;
  const overlay = overlayById(overlayId);
  if (type === "overlay" && overlay) {
    store.overlays = store.overlays.filter((item) => item.id !== overlayId);
    if (store.activeOverlayId === overlayId) store.activeOverlayId = null;
    renderDashboard();
  } else if (type === "card" && overlay) {
    overlay.cards = overlay.cards.filter((item) => item.id !== cardId);
    renderEditor();
    renderDashboard();
  }
  pendingDeletion = null;
  document.getElementById("deleteDialog").close();
  updateDirtyState();
}

function makeMoveButton(symbol, label, overlay, item, index, delta) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "move-button";
  button.textContent = symbol;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.disabled = index + delta < 0 || index + delta >= overlay.cards.length;
  button.addEventListener("click", () => {
    const destination = index + delta;
    const currentIndex = overlay.cards.indexOf(item);
    if (currentIndex < 0 || currentIndex + delta < 0 || currentIndex + delta >= overlay.cards.length) return;
    [overlay.cards[currentIndex], overlay.cards[currentIndex + delta]] = [overlay.cards[currentIndex + delta], overlay.cards[currentIndex]];
    renderEditor();
    updateDirtyState();
  });
  return button;
}

function openImagePicker(field, currentPath, onChoose) {
  choosing = { field, currentPath, onChoose };
  const isGift = field === "presente";
  document.getElementById("pickerEyebrow").textContent = isGift ? "IMAGEM DO PRESENTE" : "IMAGEM DA AÇÃO";
  document.getElementById("pickerTitle").textContent = isGift ? "Escolha um presente" : "Escolha uma ação";
  imageSearch.value = "";
  renderImageOptions();
  picker.showModal();
  imageSearch.focus();
}

function renderImageOptions() {
  if (!choosing) return;
  const files = choosing.field === "presente" ? GIFT_FILES : ACTION_FILES;
  const query = imageSearch.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = files.filter((path) => imageName(path).toLocaleLowerCase("pt-BR").includes(query));
  imageOptions.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Nenhuma imagem encontrada.";
    imageOptions.append(empty);
    return;
  }
  filtered.forEach((path) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `option${path === choosing.currentPath ? " is-selected" : ""}`;
    button.title = imageName(path);
    button.setAttribute("aria-pressed", String(path === choosing.currentPath));
    const img = document.createElement("img");
    img.src = path;
    img.alt = "";
    const label = document.createElement("span");
    label.textContent = imageName(path);
    button.append(img, label);
    button.addEventListener("click", () => { choosing.onChoose(path); picker.close(); });
    imageOptions.append(button);
  });
}

function toggleActiveFromEditor() {
  if (!currentOverlayId) return;
  store.activeOverlayId = store.activeOverlayId === currentOverlayId ? null : currentOverlayId;
  renderDashboard();
  renderEditorHeader();
  updateDirtyState();
}

function makeOverlay(name, groupId) {
  return { id: createId("overlay"), name, groupId, cards: [] };
}

function startCreateOverlay(groupId = null) {
  const input = document.getElementById("newOverlayName");
  input.value = "Novo overlay";
  const groupSelect = document.getElementById("newOverlayGroup");
  groupSelect.replaceChildren();
  store.groups.forEach((group) => {
    const option = document.createElement("option");
    option.value = group.id;
    option.textContent = group.name;
    groupSelect.append(option);
  });
  const activeOverlay = overlayById(store.activeOverlayId);
  groupSelect.value = groupId || activeOverlay?.groupId || store.groups[0]?.id || "";
  createDialog.showModal();
  input.focus();
  input.select();
}

function startCreateGroup() {
  const input = document.getElementById("newGroupName");
  input.value = "Novo grupo";
  document.getElementById("createGroupDialog").showModal();
  input.focus();
  input.select();
}

function confirmCreateGroup() {
  const input = document.getElementById("newGroupName");
  const name = input.value.trim();
  if (!name) {
    setStatus("error", "Nome obrigatório", "Digite um nome para criar o grupo.");
    input.focus();
    return;
  }
  const normalizedName = name.toLocaleLowerCase("pt-BR");
  if (store.groups.some((group) => group.name.trim().toLocaleLowerCase("pt-BR") === normalizedName)) {
    setStatus("error", "Grupo já existe", "Escolha um nome diferente para o grupo.");
    input.focus();
    return;
  }
  store.groups.push({ id: createId("group"), name });
  document.getElementById("createGroupDialog").close();
  renderDashboard();
  updateDirtyState();
}

function confirmCreateOverlay() {
  const input = document.getElementById("newOverlayName");
  const name = input.value.trim();
  if (!name) {
    setStatus("error", "Nome obrigatório", "Digite um nome para criar o overlay.");
    input.focus();
    return;
  }
  const groupId = document.getElementById("newOverlayGroup").value;
  if (!store.groups.some((group) => group.id === groupId)) {
    setStatus("error", "Grupo inválido", "Selecione um grupo para este overlay.");
    return;
  }
  const overlay = makeOverlay(name, groupId);
  store.overlays.push(overlay);
  selectedGroupId = groupId;
  createDialog.close();
  renderDashboard();
  openEditor(overlay.id);
  updateDirtyState();
}

function addCard() {
  const overlay = overlayById(currentOverlayId);
  if (!overlay) return;
  if (!GIFT_FILES.length || !ACTION_FILES.length) {
    setStatus("error", "Imagens indisponíveis", "Não há imagens cadastradas nas pastas de presentes e ações.");
    return;
  }
  overlay.cards.push({ id: createId("card"), presente: "", acao: "", nome: "Nova ação" });
  renderEditor();
  updateDirtyState();
  const nameFields = list.querySelectorAll(".name-input");
  const lastName = nameFields[nameFields.length - 1];
  if (lastName) { lastName.focus(); lastName.select(); }
}

function validateStore() {
  const groupIds = new Set();
  const groupNames = new Set();
  const overlayIds = new Set();
  const cardIds = new Set();
  if (!store.groups.length) return "Crie pelo menos um grupo para organizar os overlays.";
  for (const group of store.groups) {
    if (!group.id || groupIds.has(group.id)) return "Há identificadores de grupo ausentes ou repetidos.";
    groupIds.add(group.id);
    if (!group.name.trim()) return "Todos os grupos precisam ter um nome.";
    const normalizedName = group.name.trim().toLocaleLowerCase("pt-BR");
    if (groupNames.has(normalizedName)) return `O nome de grupo “${group.name.trim()}” está repetido.`;
    groupNames.add(normalizedName);
  }
  for (const overlay of store.overlays) {
    if (!overlay.id || overlayIds.has(overlay.id)) return "Há identificadores de overlay ausentes ou repetidos.";
    overlayIds.add(overlay.id);
    if (!overlay.name.trim()) return "Todos os overlays precisam ter um nome.";
    if (!groupIds.has(overlay.groupId)) return `Selecione um grupo para o overlay “${overlay.name}”.`;
    for (const card of overlay.cards) {
      if (!card.id || cardIds.has(card.id)) return "Há identificadores de card ausentes ou repetidos.";
      cardIds.add(card.id);
      if (!card.presente) return `Selecione uma imagem de presente para o card “${card.nome || "sem nome"}”.`;
      if (!card.acao) return `Selecione uma imagem de ação para o card “${card.nome || "sem nome"}”.`;
      if (!GIFT_FILES.includes(card.presente)) return `A imagem de presente do card “${card.nome || "sem nome"}” não está na pasta de presentes.`;
      if (!ACTION_FILES.includes(card.acao)) return `A imagem de ação do card “${card.nome || "sem nome"}” não está na pasta de ações.`;
      if (!card.nome.trim()) return "Todos os cards precisam ter um nome.";
    }
  }
  if (store.activeOverlayId !== null && !overlayIds.has(store.activeOverlayId)) return "O overlay ativo não existe mais na lista.";
  return "";
}

function buildConfigFile() {
  const data = JSON.stringify(store, null, 2);
  return `/*\n  Configuração de overlays.\n  OVERLAY_DATA mantém os perfis e PRESENTES expõe os cards do perfil ativo\n  para o renderizador existente do overlay.\n*/\nconst OVERLAY_DATA = ${data};\n\nconst PRESENTES = (() => {\n  const activeOverlay = OVERLAY_DATA.overlays.find((overlay) => overlay.id === OVERLAY_DATA.activeOverlayId);\n  return activeOverlay ? activeOverlay.cards.map(({ presente, acao, nome }) => ({ presente, acao, nome })) : [];\n})();\n`;
}

function saveStore() {
  const validationError = validateStore();
  if (validationError) {
    setStatus("error", "Revise a configuração", validationError);
    return;
  }

  saveButton.disabled = true;
  setStatus("saving", "Preparando arquivo", "Gerando o config.js atualizado…");
  try {
    const blob = new Blob([buildConfigFile()], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "config.js";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    savedSnapshot = JSON.stringify(store);
    dirty = false;
    setStatus("", "Download concluído", "Substitua o config.js atual na pasta do projeto e recarregue o overlay.");
  } catch (error) {
    console.error("Falha ao gerar o arquivo config.js:", error);
    setStatus("error", "Falha no download", "Não foi possível gerar o config.js. Tente novamente.");
  } finally {
    saveButton.disabled = false;
  }
}
function requestBackToDashboard() {
  if (!dirty) { showDashboard(); return; }
  pendingAction = showDashboard;
  discardDialog.showModal();
}

function showDashboard() {
  if (discardDialog.open) discardDialog.close();
  currentOverlayId = null;
  editorView.hidden = true;
  dashboardView.hidden = false;
  const hasSelectedGroup = store.groups.some((group) => group.id === selectedGroupId);
  groupHomeView.hidden = hasSelectedGroup;
  groupDetailView.hidden = !hasSelectedGroup;
  if (!hasSelectedGroup) {
    selectedGroupId = null;
    document.getElementById("pageTitle").textContent = "Gerenciar overlays";
    document.getElementById("pageIntro").textContent = "Crie grupos para organizar os overlays por modo de jogo.";
  }
  renderDashboard();
  window.scrollTo(0, 0);
}

function showGroupHome() {
  selectedGroupId = null;
  groupHomeView.hidden = false;
  groupDetailView.hidden = true;
  document.getElementById("pageTitle").textContent = "Gerenciar overlays";
  document.getElementById("pageIntro").textContent = "Crie grupos para organizar os overlays por modo de jogo.";
  renderDashboard();
  window.scrollTo(0, 0);
}

function discardAndContinue() {
  store = JSON.parse(savedSnapshot);
  dirty = false;
  const action = pendingAction;
  pendingAction = null;
  if (discardDialog.open) discardDialog.close();
  if (action) action();
  updateDirtyState();
}

document.getElementById("overlayName").addEventListener("input", (event) => {
  const overlay = overlayById(currentOverlayId);
  if (overlay) { overlay.name = event.currentTarget.value; updateDirtyState(); }
});
document.getElementById("selectedGroupName").addEventListener("input", (event) => {
  const group = store.groups.find((item) => item.id === selectedGroupId);
  if (!group) return;
  group.name = event.currentTarget.value;
  updateDirtyState();
});
document.getElementById("selectedGroupName").addEventListener("change", renderDashboard);
document.getElementById("editorActiveButton").addEventListener("click", toggleActiveFromEditor);
document.getElementById("backButton").addEventListener("click", requestBackToDashboard);
document.getElementById("backToGroupsButton").addEventListener("click", showGroupHome);
document.getElementById("createOverlayButton").addEventListener("click", () => startCreateOverlay(selectedGroupId));
document.getElementById("createGroupButton").addEventListener("click", startCreateGroup);
document.getElementById("confirmCreateOverlay").addEventListener("click", confirmCreateOverlay);
document.getElementById("confirmCreateGroup").addEventListener("click", confirmCreateGroup);
document.getElementById("confirmDeleteButton").addEventListener("click", confirmDelete);
document.getElementById("cancelDeleteButton").addEventListener("click", () => { pendingDeletion = null; document.getElementById("deleteDialog").close(); });
document.getElementById("newOverlayName").addEventListener("keydown", (event) => { if (event.key === "Enter") confirmCreateOverlay(); });
document.getElementById("newGroupName").addEventListener("keydown", (event) => { if (event.key === "Enter") confirmCreateGroup(); });
document.getElementById("addCardButton").addEventListener("click", addCard);
document.getElementById("saveButton").addEventListener("click", saveStore);
document.getElementById("continueEditingButton").addEventListener("click", () => { pendingAction = null; discardDialog.close(); });
document.getElementById("discardChangesButton").addEventListener("click", discardAndContinue);
imageSearch.addEventListener("input", renderImageOptions);
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => document.getElementById(button.dataset.close).close()));
window.addEventListener("beforeunload", (event) => { if (dirty) { event.preventDefault(); event.returnValue = ""; } });

renderDashboard();


