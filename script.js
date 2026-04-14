const DEFAULT_PRODUCTS = [
  { id: "9S", name: "9S", size: "8M", board_size: "8M", panel_size: "8M", plug: 0, switch_card: "8M", relay_card: "8M", detail: "9 SWITCH", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "6S1F", name: "6S1F", size: "8M", board_size: "8M", panel_size: "8M", plug: 0, switch_card: "8M", relay_card: "8M1F", detail: "6 SWITCH 1 FAN", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "3S2F", name: "3S2F", size: "8M", board_size: "8M", panel_size: "8M", plug: 0, switch_card: "8M", relay_card: "8M2F", detail: "3 SWITCH 2 FAN", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "7S1P", name: "7S1P", size: "8M", board_size: "8M", panel_size: "8M", plug: 1, switch_card: "6M", relay_card: "6M", detail: "7 SWITCH 1 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "5S1F1P", name: "5S1F1P", size: "8M", board_size: "8M", panel_size: "8M", plug: 1, switch_card: "6M", relay_card: "6M1F", detail: "5 SWITCH 1 FAN 1 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "5S2P", name: "5S2P", size: "8M", board_size: "8M", panel_size: "8M", plug: 2, switch_card: "4M", relay_card: "4M", detail: "5 SWITCH 2 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "7S", name: "7S", size: "6M", board_size: "6M", panel_size: "8M", plug: 0, switch_card: "6M", relay_card: "6M", detail: "7 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "5S1F", name: "5S1F", size: "6M", board_size: "6M", panel_size: "8M", plug: 0, switch_card: "6M", relay_card: "6M1F", detail: "5 SWITCH 1 FAN", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "3S1P", name: "3S1P", size: "6M", board_size: "6M", panel_size: "8M", plug: 1, switch_card: "4M", relay_card: "4M", detail: "3 SWITCH 1 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2S2P", name: "2S2P", size: "6M", board_size: "6M", panel_size: "8M", plug: 2, switch_card: "2M", relay_card: "2M", detail: "2 SWITCH 2 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "5S", name: "5S", size: "4M", board_size: "4M", panel_size: "8M", plug: 0, switch_card: "4M", relay_card: "4M", detail: "5 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2S1F", name: "2S1F", size: "4M", board_size: "4M", panel_size: "8M", plug: 0, switch_card: "4M", relay_card: "4M1F", detail: "2 SWITCH 1 FAN", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2S1P", name: "2S1P", size: "4M", board_size: "4M", panel_size: "8M", plug: 1, switch_card: "2M", relay_card: "2M", detail: "2 SWITCH 1 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2S", name: "2S", size: "2M", board_size: "2M", panel_size: "8M", plug: 0, switch_card: "2M", relay_card: "2M", detail: "2 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "1S", name: "1S", size: "2M", board_size: "2M", panel_size: "8M", plug: 0, switch_card: "2M", relay_card: "2M", detail: "1 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "1B", name: "1B", size: "2M", board_size: "2M", panel_size: "8M", plug: 0, switch_card: "2M", relay_card: "2M", detail: "1 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2C", name: "2C", size: "2M", board_size: "2M", panel_size: "8M", plug: 0, switch_card: "2M", relay_card: "2C", detail: "2 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] },
  { id: "2D", name: "2D", size: "2M", board_size: "2M", panel_size: "8M", plug: 0, switch_card: "2M", relay_card: "2D", detail: "2 SWITCH 0 PLUG", enabled: true, available_types: ["Glass", "Acrylic"] }
];

const STORAGE_KEYS = {
  history: "touchbeat-order-history-v2",
  products: "touchbeat-products-v2"
};

const state = { orderLines: [], history: [], products: [], loadedOrderId: null };
const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  state.history = readStorage(STORAGE_KEYS.history, []);
  state.products = readStorage(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
  seedInputs();
  bindEvents();
  renderAll();
});

function cacheElements() {
  [
    "orderNumber", "customerName", "salesPerson", "mobileNumber", "orderDate", "sizeSelect", "productSelect",
    "switchTypeSelect", "quantityInput", "sectionInput", "productDetails", "orderTableBody", "materialTotalsBody",
    "productBreakdownBody", "historyTableBody", "salesSummaryOutput", "productionSummaryOutput", "totalProducts", "totalSwitchCards",
    "totalRelayCards", "totalPlugs", "saveOrderBtn", "newOrderBtn", "copySummaryBtn", "whatsAppBtn",
    "addLineBtn", "clearOrderBtn", "downloadJsonBtn", "copySalesSummaryBtn", "copyProductionSummaryBtn", "settingsTableBody", "productMasterBody",
    "newProductName", "newProductSize", "newBoardSize", "newPanelSize", "newPlugQty", "newSwitchCard",
    "newRelayCard", "newDetail", "newTypeGlass", "newTypeAcrylic", "addProductBtn", "resetProductsBtn"
  ].forEach((id) => { elements[id] = document.getElementById(id); });
}

function seedInputs() {
  elements.orderNumber.value = newOrderNumber();
  elements.orderDate.value = formatDateTime(new Date());
  elements.quantityInput.value = 1;
  elements.sectionInput.value = "";
}

function bindEvents() {
  elements.sizeSelect.addEventListener("change", () => {
    renderProductOptions();
    renderSwitchTypeOptions();
    updateSelectedProductDetails();
  });
  elements.productSelect.addEventListener("change", () => {
    renderSwitchTypeOptions();
    updateSelectedProductDetails();
  });
  elements.switchTypeSelect.addEventListener("change", updateSelectedProductDetails);
  elements.addLineBtn.addEventListener("click", addOrderLine);
  elements.clearOrderBtn.addEventListener("click", clearOrder);
  elements.copySummaryBtn.addEventListener("click", copySalesSummary);
  elements.whatsAppBtn.addEventListener("click", shareWhatsApp);
  elements.saveOrderBtn.addEventListener("click", saveOrder);
  elements.newOrderBtn.addEventListener("click", resetForNewOrder);
  elements.downloadJsonBtn.addEventListener("click", downloadBackup);
  elements.copySalesSummaryBtn.addEventListener("click", copySalesSummary);
  elements.copyProductionSummaryBtn.addEventListener("click", copyProductionSummary);
  elements.addProductBtn.addEventListener("click", addProduct);
  elements.resetProductsBtn.addEventListener("click", resetProducts);

  document.querySelectorAll("[data-tab-target]").forEach((button) => {
    button.addEventListener("click", () => activateTab(button.dataset.tabTarget));
  });
}

function activateTab(targetId) {
  document.querySelectorAll(".tab-button").forEach((button) => button.classList.toggle("active", button.dataset.tabTarget === targetId));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.id === targetId));
}

function enabledProducts() {
  return state.products.filter((product) => product.enabled && product.available_types.length > 0);
}

function renderAll() {
  renderSizeOptions();
  renderProductOptions();
  renderSwitchTypeOptions();
  updateSelectedProductDetails();
  renderProductMaster();
  renderSettingsTable();
  renderOrderTable();
  renderHistory();
  renderSummary();
}

function renderSizeOptions() {
  const sizes = [...new Set(enabledProducts().map((product) => product.size))].sort(sizeSort);
  const current = elements.sizeSelect.value || "ALL";
  elements.sizeSelect.innerHTML = [`<option value="ALL">All Sizes</option>`, ...sizes.map((size) => `<option value="${size}">${size}</option>`)].join("");
  elements.sizeSelect.value = sizes.includes(current) || current === "ALL" ? current : "ALL";
}

function filteredProducts() {
  const size = elements.sizeSelect.value || "ALL";
  const list = enabledProducts();
  return size === "ALL" ? list : list.filter((product) => product.size === size);
}

function renderProductOptions() {
  const list = filteredProducts().sort((a, b) => a.name.localeCompare(b.name));
  const previous = elements.productSelect.value;
  if (!list.length) {
    elements.productSelect.innerHTML = `<option value="">No product available</option>`;
    return;
  }
  elements.productSelect.innerHTML = list.map((product) => `<option value="${product.id}">${product.name}</option>`).join("");
  elements.productSelect.value = list.some((product) => product.id === previous) ? previous : list[0].id;
}

function getSelectedProduct() {
  return state.products.find((product) => product.id === elements.productSelect.value) || null;
}

function renderSwitchTypeOptions() {
  const product = getSelectedProduct();
  if (!product) {
    elements.switchTypeSelect.innerHTML = `<option value="">No type</option>`;
    return;
  }
  const previous = elements.switchTypeSelect.value;
  elements.switchTypeSelect.innerHTML = product.available_types.map((type) => `<option value="${type}">${type}</option>`).join("");
  elements.switchTypeSelect.value = product.available_types.includes(previous) ? previous : product.available_types[0];
}

function updateSelectedProductDetails() {
  const product = getSelectedProduct();
  const selectedType = elements.switchTypeSelect.value || "-";
  if (!product) {
    elements.productDetails.textContent = "No enabled product available for the selected size.";
    return;
  }
  elements.productDetails.textContent = `Size: ${product.size} | Board: ${product.board_size} | Panel: ${product.panel_size} | Switch Type: ${selectedType} | Switch Card: ${product.switch_card} | Relay Card: ${product.relay_card} | Plug: ${product.plug} | ${product.detail}`;
}

function addOrderLine() {
  const product = getSelectedProduct();
  const qty = Number(elements.quantityInput.value);
  const switchType = elements.switchTypeSelect.value;
  if (!product) return window.alert("No product available for selected size.");
  if (!switchType) return window.alert("Please select switch type.");
  if (!Number.isInteger(qty) || qty <= 0) return window.alert("Please enter a valid quantity greater than 0.");

  state.orderLines.push({
    product_id: product.id,
    product: product.name,
    section: elements.sectionInput.value.trim() || "General",
    size: product.size,
    switch_type: switchType,
    qty,
    switch_card: product.switch_card,
    relay_card: product.relay_card,
    plug_each: Number(product.plug),
    detail: product.detail
  });
  elements.sectionInput.value = "";
  elements.quantityInput.value = 1;
  renderAll();
}

function clearOrder() {
  if (state.orderLines.length && window.confirm("Do you want to clear all current order lines?")) {
    state.orderLines = [];
    state.loadedOrderId = null;
    renderAll();
  }
}

function removeOrderLine(index) {
  state.orderLines.splice(index, 1);
  renderAll();
}

function renderOrderTable() {
  if (!state.orderLines.length) {
    elements.orderTableBody.innerHTML = `<tr><td colspan="11" class="empty-row">No order lines added</td></tr>`;
    return;
  }
  elements.orderTableBody.innerHTML = state.orderLines.map((line, index) => `
    <tr>
      <td>${line.section || "General"}</td><td>${line.size}</td><td>${line.product}</td><td>${line.switch_type}</td><td>${line.qty}</td>
      <td>${line.switch_card}</td><td>${line.relay_card}</td><td>${line.plug_each}</td><td>${line.plug_each * line.qty}</td>
      <td>${line.detail}</td><td class="row-actions"><button class="danger" data-remove-index="${index}">Remove</button></td>
    </tr>
  `).join("");
  elements.orderTableBody.querySelectorAll("[data-remove-index]").forEach((button) => {
    button.addEventListener("click", () => removeOrderLine(Number(button.dataset.removeIndex)));
  });
}

function calculateMaterials() {
  const switchCards = {};
  const relayCards = {};
  const sectionBreakdown = {};
  let totalProductQty = 0;
  let totalPlugs = 0;
  state.orderLines.forEach((line) => {
    totalProductQty += line.qty;
    totalPlugs += line.qty * line.plug_each;
    switchCards[line.switch_card] = (switchCards[line.switch_card] || 0) + line.qty;
    relayCards[line.relay_card] = (relayCards[line.relay_card] || 0) + line.qty;
    const key = `${line.section || "General"}__${line.product}__${line.switch_type}`;
    if (!sectionBreakdown[key]) sectionBreakdown[key] = { section: line.section || "General", product: line.product, switch_type: line.switch_type, qty: 0, plug_qty: 0 };
    sectionBreakdown[key].qty += line.qty;
    sectionBreakdown[key].plug_qty += line.qty * line.plug_each;
  });
  return { switchCards, relayCards, sectionBreakdown, totalProductQty, totalPlugs };
}

function renderSummary() {
  const { switchCards, relayCards, sectionBreakdown, totalProductQty, totalPlugs } = calculateMaterials();
  elements.totalProducts.textContent = totalProductQty;
  elements.totalSwitchCards.textContent = Object.values(switchCards).reduce((sum, qty) => sum + qty, 0);
  elements.totalRelayCards.textContent = Object.values(relayCards).reduce((sum, qty) => sum + qty, 0);
  elements.totalPlugs.textContent = totalPlugs;

  const materialRows = [];
  Object.entries(switchCards).sort().forEach(([item, qty]) => materialRows.push(["Switch Card", item, qty]));
  Object.entries(relayCards).sort().forEach(([item, qty]) => materialRows.push(["Relay Card", item, qty]));
  if (state.orderLines.length) materialRows.push(["Plug", "Plug Unit", totalPlugs]);
  elements.materialTotalsBody.innerHTML = materialRows.length ? materialRows.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("") : `<tr><td colspan="3" class="empty-row">No order lines added</td></tr>`;

  const breakdownRows = Object.values(sectionBreakdown).sort((a, b) => `${a.section}-${a.product}-${a.switch_type}`.localeCompare(`${b.section}-${b.product}-${b.switch_type}`));
  elements.productBreakdownBody.innerHTML = breakdownRows.length ? breakdownRows.map((item) => `<tr><td>${item.section}</td><td>${item.product}</td><td>${item.switch_type}</td><td>${item.qty}</td><td>${item.plug_qty}</td></tr>`).join("") : `<tr><td colspan="5" class="empty-row">No section summary available</td></tr>`;

  elements.salesSummaryOutput.value = buildSalesSummaryText(sectionBreakdown);
  elements.productionSummaryOutput.value = buildProductionSummaryText({ switchCards, relayCards, totalPlugs });
}

function baseSummaryHeader() {
  return [
    "TOUCHBEAT AUTOMATION",
    "========================================================",
    `Order No: ${elements.orderNumber.value.trim() || "-"}`,
    `Date: ${elements.orderDate.value.trim() || "-"}`,
    `Customer: ${elements.customerName.value.trim() || "-"}`,
    `Sales Person: ${elements.salesPerson.value.trim() || "-"}`,
    `Mobile: ${elements.mobileNumber.value.trim() || "-"}`,
    ""
  ];
}

function buildSalesSummaryText(sectionBreakdown) {
  const lines = [...baseSummaryHeader(), "SALES PERSON LIST", "========================================================"];
  if (!state.orderLines.length) {
    lines.push("No order lines added.");
    return lines.join("\n");
  }
  const grouped = {};
  Object.values(sectionBreakdown).forEach((item) => {
    if (!grouped[item.section]) grouped[item.section] = [];
    grouped[item.section].push(item);
  });
  Object.keys(grouped).sort().forEach((section) => {
    lines.push(`Section: ${section}`);
    lines.push("--------------------------------------------------------");
    grouped[section]
      .sort((a, b) => `${a.product}-${a.switch_type}`.localeCompare(`${b.product}-${b.switch_type}`))
      .forEach((item) => lines.push(`${item.product} | ${item.switch_type} | Qty ${item.qty} | Plug Qty ${item.plug_qty}`));
    lines.push("");
  });
  return lines.join("\n");
}

function buildProductionSummaryText({ switchCards, relayCards, totalPlugs }) {
  const lines = [
    ...baseSummaryHeader(),
    "PRODUCTION LIST",
    "========================================================"
  ];
  if (!state.orderLines.length) {
    lines.push("No order lines added.");
    return lines.join("\n");
  }
  lines.push("TOTAL SWITCH CARDS");
  lines.push("--------------------------------------------------------");
  Object.entries(switchCards).sort().forEach(([item, qty]) => lines.push(`  ${item}: ${qty}`));
  lines.push("", "TOTAL RELAY CARDS", "--------------------------------------------------------");
  Object.entries(relayCards).sort().forEach(([item, qty]) => lines.push(`  ${item}: ${qty}`));
  lines.push("", `TOTAL PLUG UNITS: ${totalPlugs}`);
  return lines.join("\n");
}

function saveOrder() {
  if (!state.orderLines.length) return window.alert("Please add at least one order line before saving.");
  if (!elements.orderNumber.value.trim()) return window.alert("Please enter an order number.");
  const orderId = state.loadedOrderId || String(Date.now());
  const savedOrder = {
    order_id: orderId,
    order_number: elements.orderNumber.value.trim(),
    order_date: elements.orderDate.value.trim(),
    customer_name: elements.customerName.value.trim(),
    sales_person: elements.salesPerson.value.trim(),
    mobile: elements.mobileNumber.value.trim(),
    lines: [...state.orderLines],
    saved_at: new Date().toISOString(),
    sales_summary: elements.salesSummaryOutput.value,
    production_summary: elements.productionSummaryOutput.value
  };
  const existingIndex = state.history.findIndex((item) => item.order_id === orderId);
  if (existingIndex === -1) state.history.push(savedOrder); else state.history[existingIndex] = savedOrder;
  state.loadedOrderId = orderId;
  writeStorage(STORAGE_KEYS.history, state.history);
  renderHistory();
  window.alert("Order saved in this browser successfully.");
}

function renderHistory() {
  const sortedHistory = [...state.history].sort((a, b) => b.saved_at.localeCompare(a.saved_at));
  if (!sortedHistory.length) {
    elements.historyTableBody.innerHTML = `<tr><td colspan="7" class="empty-row">No saved orders yet</td></tr>`;
    return;
  }
  elements.historyTableBody.innerHTML = sortedHistory.map((order) => `<tr><td>${order.order_number}</td><td>${order.order_date}</td><td>${order.customer_name || "-"}</td><td>${order.sales_person || "-"}</td><td>${order.mobile || "-"}</td><td>${order.lines.reduce((sum, line) => sum + line.qty, 0)}</td><td class="row-actions"><button data-load-id="${order.order_id}">Load</button><button class="danger" data-delete-id="${order.order_id}">Delete</button></td></tr>`).join("");
  elements.historyTableBody.querySelectorAll("[data-load-id]").forEach((button) => button.addEventListener("click", () => loadOrder(button.dataset.loadId)));
  elements.historyTableBody.querySelectorAll("[data-delete-id]").forEach((button) => button.addEventListener("click", () => deleteOrder(button.dataset.deleteId)));
}

function loadOrder(orderId) {
  const order = state.history.find((item) => item.order_id === orderId);
  if (!order) return;
  state.loadedOrderId = order.order_id;
  state.orderLines = [...order.lines];
  elements.orderNumber.value = order.order_number;
  elements.orderDate.value = order.order_date;
  elements.customerName.value = order.customer_name || "";
  elements.salesPerson.value = order.sales_person || "";
  elements.mobileNumber.value = order.mobile || "";
  renderAll();
}

function deleteOrder(orderId) {
  if (!window.confirm("Delete this saved order?")) return;
  state.history = state.history.filter((item) => item.order_id !== orderId);
  if (state.loadedOrderId === orderId) state.loadedOrderId = null;
  writeStorage(STORAGE_KEYS.history, state.history);
  renderHistory();
}

function resetForNewOrder() {
  state.orderLines = [];
  state.loadedOrderId = null;
  elements.orderNumber.value = newOrderNumber();
  elements.orderDate.value = formatDateTime(new Date());
  elements.customerName.value = "";
  elements.salesPerson.value = "";
  elements.mobileNumber.value = "";
  elements.sectionInput.value = "";
  elements.quantityInput.value = 1;
  renderAll();
}

async function copySalesSummary() {
  const text = elements.salesSummaryOutput.value.trim();
  if (!text) return window.alert("No summary available.");
  try { await navigator.clipboard.writeText(text); }
  catch { elements.salesSummaryOutput.select(); document.execCommand("copy"); }
  window.alert("Sales list copied.");
}

async function copyProductionSummary() {
  const text = elements.productionSummaryOutput.value.trim();
  if (!text) return window.alert("No summary available.");
  try { await navigator.clipboard.writeText(text); }
  catch { elements.productionSummaryOutput.select(); document.execCommand("copy"); }
  window.alert("Production list copied.");
}

function shareWhatsApp() {
  const salesText = elements.salesSummaryOutput.value.trim();
  const productionText = elements.productionSummaryOutput.value.trim();
  const text = [salesText, productionText].filter(Boolean).join("\n\n");
  if (!text) return window.alert("No summary available.");
  const mobile = elements.mobileNumber.value.replace(/\D/g, "");
  const base = mobile ? `https://wa.me/${mobile}` : "https://wa.me/";
  window.open(`${base}?text=${encodeURIComponent(text)}`, "_blank");
}

function downloadBackup() {
  const payload = { exported_at: new Date().toISOString(), orders: state.history, products: state.products };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "touchbeat-backup.json";
  link.click();
  URL.revokeObjectURL(url);
}

function renderSettingsTable() {
  elements.settingsTableBody.innerHTML = state.products.sort((a, b) => sizeSort(a.size, b.size) || a.name.localeCompare(b.name)).map((product) => `
    <tr>
      <td><input type="checkbox" data-toggle-enabled="${product.id}" ${product.enabled ? "checked" : ""}></td>
      <td>${product.name}</td><td>${product.size}</td><td>${product.board_size}</td><td>${product.panel_size}</td><td>${product.plug}</td><td>${product.switch_card}</td><td>${product.relay_card}</td>
      <td><input type="checkbox" data-toggle-type="${product.id}" data-type-name="Glass" ${product.available_types.includes("Glass") ? "checked" : ""}></td>
      <td><input type="checkbox" data-toggle-type="${product.id}" data-type-name="Acrylic" ${product.available_types.includes("Acrylic") ? "checked" : ""}></td>
      <td><button class="danger" data-delete-product="${product.id}">Remove</button></td>
    </tr>
  `).join("");
  elements.settingsTableBody.querySelectorAll("[data-toggle-enabled]").forEach((input) => input.addEventListener("change", () => toggleProductEnabled(input.dataset.toggleEnabled, input.checked)));
  elements.settingsTableBody.querySelectorAll("[data-toggle-type]").forEach((input) => input.addEventListener("change", () => toggleProductType(input.dataset.toggleType, input.dataset.typeName, input.checked)));
  elements.settingsTableBody.querySelectorAll("[data-delete-product]").forEach((button) => button.addEventListener("click", () => removeProduct(button.dataset.deleteProduct)));
}

function renderProductMaster() {
  elements.productMasterBody.innerHTML = state.products.sort((a, b) => sizeSort(a.size, b.size) || a.name.localeCompare(b.name)).map((product) => `
    <tr>
      <td>${product.name}</td><td>${product.size}</td><td>${product.board_size}</td><td>${product.panel_size}</td><td>${product.plug}</td><td>${product.switch_card}</td><td>${product.relay_card}</td><td>${product.available_types.join(", ") || "-"}</td><td>${product.enabled ? "Enabled" : "Disabled"}</td><td>${product.detail}</td>
    </tr>
  `).join("");
}

function toggleProductEnabled(productId, enabled) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;
  product.enabled = enabled;
  persistProducts();
}

function toggleProductType(productId, typeName, checked) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;
  const set = new Set(product.available_types);
  if (checked) set.add(typeName); else set.delete(typeName);
  product.available_types = ["Glass", "Acrylic"].filter((type) => set.has(type));
  persistProducts();
}

function removeProduct(productId) {
  if (!window.confirm("Remove this product from the product list?")) return;
  state.products = state.products.filter((item) => item.id !== productId);
  state.orderLines = state.orderLines.filter((item) => item.product_id !== productId);
  persistProducts();
}

function addProduct() {
  const name = elements.newProductName.value.trim();
  const size = elements.newProductSize.value.trim().toUpperCase();
  const boardSize = elements.newBoardSize.value.trim().toUpperCase();
  const panelSize = elements.newPanelSize.value.trim().toUpperCase();
  const plugQty = Number(elements.newPlugQty.value);
  const switchCard = elements.newSwitchCard.value.trim().toUpperCase();
  const relayCard = elements.newRelayCard.value.trim().toUpperCase();
  const detail = elements.newDetail.value.trim();
  const availableTypes = [elements.newTypeGlass.checked ? "Glass" : null, elements.newTypeAcrylic.checked ? "Acrylic" : null].filter(Boolean);
  if (!name || !size || !boardSize || !panelSize || !switchCard || !relayCard || !detail) return window.alert("Please fill all new product fields.");
  if (!Number.isInteger(plugQty) || plugQty < 0) return window.alert("Plug quantity must be 0 or more.");
  if (!availableTypes.length) return window.alert("Select at least one switch type for the product.");
  const id = createProductId(name);
  if (state.products.some((product) => product.id === id)) return window.alert("Product name already exists.");

  state.products.push({ id, name, size, board_size: boardSize, panel_size: panelSize, plug: plugQty, switch_card: switchCard, relay_card: relayCard, detail, enabled: true, available_types: availableTypes });
  clearNewProductForm();
  persistProducts();
}

function clearNewProductForm() {
  elements.newProductName.value = "";
  elements.newProductSize.value = "";
  elements.newBoardSize.value = "";
  elements.newPanelSize.value = "";
  elements.newPlugQty.value = 0;
  elements.newSwitchCard.value = "";
  elements.newRelayCard.value = "";
  elements.newDetail.value = "";
  elements.newTypeGlass.checked = true;
  elements.newTypeAcrylic.checked = true;
}

function resetProducts() {
  if (!window.confirm("Reset full product list to default products?")) return;
  state.products = structuredClone(DEFAULT_PRODUCTS);
  persistProducts();
}

function persistProducts() {
  writeStorage(STORAGE_KEYS.products, state.products);
  renderAll();
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function newOrderNumber() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `TB-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}

function formatDateTime(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function createProductId(name) {
  return name.toUpperCase().replace(/[^A-Z0-9]+/g, "-");
}

function sizeSort(a, b) {
  const numA = Number.parseInt(String(a).replace(/\D/g, ""), 10) || 0;
  const numB = Number.parseInt(String(b).replace(/\D/g, ""), 10) || 0;
  return numB - numA;
}
