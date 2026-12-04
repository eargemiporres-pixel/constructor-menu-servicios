/* =========================================================================
   Muttto · Constructor de Menú de Servicios
   El estado vive solo en memoria durante la sesión: al recargar la página
   siempre se vuelve a partir de los valores por defecto (no hay backend ni
   guardado en el navegador).
   Ver README.md para cómo editar textos/estilos de base o desplegar cambios.
   ========================================================================= */

const RATES = [0.85, 0.95, 1.10];

/* Datos reales del "Cuadrante del Estilista de Muttto". Tiempos y precio
   mínimo (0,85€/min) según el documento; cuando el documento incluía además
   un precio "recomendado por valor de producto" ya pactado, se usa como
   precio manual de partida (editable, y siempre se puede volver al automático). */
const DEFAULT_SERVICES = [
  // 1. Servicios de corte · CUT&DESIGN
  { name: 'Corte de caballero', category: 'Cortes · Cut&Design', color: '#a9862e', active: true, tApp: 20, tExp: 0, tWash: 5, manualPrice: null },
  { name: 'Corte de señora - corto', category: 'Cortes · Cut&Design', color: '#a9862e', active: true, tApp: 35, tExp: 0, tWash: 10, manualPrice: null, desc: 'Corte, lavado y peinado incluidos. Tiempo de servicio: 45 min como máximo.' },
  { name: 'Corte de señora - medio/largo', category: 'Cortes · Cut&Design', color: '#a9862e', active: true, tApp: 40, tExp: 0, tWash: 10, manualPrice: null, desc: 'Corte, lavado y peinado incluidos. Tiempo de servicio: 50 min como máximo.' },

  // 2. Servicios de color
  { name: 'Coloración en Óleo NCC (Mousse Choice)', category: 'Color', color: '#8a2942', active: true, tApp: 15, tExp: 40, tWash: 20, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 40 min. Lavado: 20 min (incluye lavado previo a la coloración, acondicionador y un masaje de unos 3 min).' },
  { name: 'Color NCC + SuperBlend (Mousse Choice + Proteínas y Lípidos)', category: 'Color', color: '#8a2942', active: true, tApp: 15, tExp: 40, tWash: 20, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 40 min. Lavado: 20 min (lavado previo, aplicación del tratamiento SuperBlend con su exposición y aclarado).' },
  { name: 'Coloración en crema (Tsubaki Cream)', category: 'Color', color: '#8a2942', active: true, tApp: 15, tExp: 40, tWash: 10, manualPrice: 55.00, desc: 'Aplicación: 15 min. Exposición: 40 min. Lavado: 10 min (con un masaje de unos 3 min).' },
  { name: 'Coloración en crema Tsuyo + Kendy (Tsubaki Cream + Aceite de Kendy)', category: 'Color', color: '#8a2942', active: true, tApp: 20, tExp: 35, tWash: 20, manualPrice: 55.00, desc: 'Aplicación: 20 min. Exposición: 35 min (ya cuenta la aplicación del tratamiento Kendy mientras procesa el color). Lavado: 20 min (turbante caliente y aclarado).' },
  { name: 'Coloración en Gel Confort Color (Gelatine Butter)', category: 'Color', color: '#8a2942', active: true, tApp: 15, tExp: 40, tWash: 15, manualPrice: 59.00, desc: 'Aplicación: 15 min. Exposición: 40 min. Lavado: 15 min (lavado previo y posterior, acondicionador y masaje de unos 3 min).' },
  { name: 'Color Confort + SuperBlend (Gelatine Butter + Proteínas y Lípidos)', category: 'Color', color: '#8a2942', active: true, tApp: 20, tExp: 40, tWash: 15, manualPrice: 59.00, desc: 'Aplicación: 20 min. Exposición: 40 min. Lavado: 15 min (aplicación del tratamiento SuperBlend, gorro térmico y aclarado).' },
  { name: 'Coloración de Barros Yukiro (Mud Therapy Color)', category: 'Color', color: '#8a2942', active: true, tApp: 30, tExp: 30, tWash: 15, manualPrice: 80.00, desc: 'Aplicación: 30 min (con masaje de pindas). Exposición: 30 min aprox. Lavado: 15 min (con acondicionador).' },
  { name: 'Servicio de Color + Mechas (Raiz/Cremiento Tsuyo + Puntos de luz Cream Light)', category: 'Color', color: '#8a2942', active: true, tApp: 30, tExp: 30, tWash: 15, manualPrice: 90.00, desc: 'Coloración de raíz/crecimiento con puntos de luz (incluye matiz y tratamiento de protección). Aplicación: 30 min. Exposición: 30 min aprox. Lavado: 15 min (regulando la porosidad en el aclarado).' },
  { name: 'Color Alchemy Amber', category: 'Color', color: '#8a2942', active: true, tApp: 40, tExp: 40, tWash: 20, manualPrice: null },
  { name: 'Color Alchemy Quartz', category: 'Color', color: '#8a2942', active: true, tApp: 40, tExp: 40, tWash: 20, manualPrice: null },
  { name: 'Color Alchemy Alabaster', category: 'Color', color: '#8a2942', active: true, tApp: 40, tExp: 40, tWash: 20, manualPrice: null },
  { name: 'Color Alchemy Obsidian', category: 'Color', color: '#8a2942', active: true, tApp: 40, tExp: 40, tWash: 20, manualPrice: null },

  // 0. Matización
  { name: 'Matización + Tratamiento SuperBlend', category: 'Matización', color: '#c9a35c', active: true, tApp: 15, tExp: 15, tWash: 5, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 15 min. Lavado: 5 min (solo aclarado, sin tratamiento adicional).' },

  // 3. Servicio de Mechas
  { name: 'Retoques Puntos de luz (Care Blond Therapy) con Matiz y SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 60, tExp: 50, tWash: 10, manualPrice: null, desc: 'Montaje: 60 min. Exposición del matiz y SuperBlend: 50 min. Lavado regulando la porosidad en el aclarado: 10 min.' },
  { name: 'Servicio de Mechas (Care Blond Therapy) con Matiz y SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 150, tExp: 50, tWash: 10, manualPrice: null, desc: 'Montaje (lavado, regulación de porosidad y aplicación del matiz): 150 min. Exposición: 50 min. Aclarado final con SuperBlend y gorro térmico: 10 min.' },
  { name: 'Mechas medias: Servicio de Mechas (Care Blond Therapy) con Matiz y SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 180, tExp: 50, tWash: 10, manualPrice: null, desc: 'Montaje (lavado, regulación de porosidad y aplicación del matiz): 180 min. Exposición: 50 min. Aclarado final con SuperBlend y gorro térmico: 10 min.' },
  { name: 'Mechas largas: Servicio Airtouch LightCode con SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 210, tExp: 20, tWash: 10, manualPrice: 300.00, desc: 'Montaje con secador: 210 min. Exposición del matiz y SuperBlend: 20 min. Aclarado final con protector: 10 min.' },
  { name: 'Servicio Airtouch Reverse con SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 210, tExp: 20, tWash: 10, manualPrice: 300.00, desc: 'Montaje con secador: 210 min. Exposición del matiz y SuperBlend: 20 min. Aclarado final con protector: 10 min.' },
  { name: 'Servicio Airtouch Double con SuperBlend + Protector', category: 'Mechas', color: '#6b2c91', active: true, tApp: 210, tExp: 20, tWash: 10, manualPrice: 300.00, desc: 'Montaje con secador: 210 min. Exposición del matiz y SuperBlend: 20 min. Aclarado final con protector: 10 min.' },

  // 4. Servicios de Tratamientos
  { name: 'Superblend (proteinas y lípidos)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 5, tExp: 0, tWash: 0, manualPrice: 20.00, desc: 'Tras el lavado se retira el exceso de agua, se aplica con masaje (aplicación y masaje: unos 7 min) y se envuelve con gorro térmico, dejando actuar entre 5 y 10 min antes de aclarar.' },
  { name: 'Kendy (Aceite, siempre con Tsuyo)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 5, tExp: 0, tWash: 0, manualPrice: 25.00, desc: 'Aplicación: unos 3 min. Se aplica junto con la coloración, una vez terminado el tono de raíz/crecimiento, dejándolo actuar mientras procesa el color.' },
  { name: 'Servicio de Cuero Cabelludo con línea Teabase (Wellness Therapy Teabase)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 15, tExp: 15, tWash: 10, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 15 min. Aclarado con acondicionador: 10 min.' },
  { name: 'Hidratación con línea Hydracore (Wellness Therapy Hydracore)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 15, tExp: 15, tWash: 10, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 15 min. Aclarado con acondicionador: 10 min.' },
  { name: 'Nutrición con línea Spa (Wellness Therapy & Spa)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 15, tExp: 15, tWash: 10, manualPrice: null, desc: 'Aplicación: 15 min. Exposición: 15 min. Aclarado con acondicionador: 10 min.' },
  { name: 'Hidratación con Aceite de Kendy (Wellness Therapy Kendy Caliente)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 15, tExp: 15, tWash: 10, manualPrice: 42.00, desc: 'Aceite en cabello seco antes del champú, dejando actuar 10 min; después se lava con el tratamiento caliente y turbante 5 min antes del aclarado final.' },
  { name: 'Hidratación con Panacea (Wellness Therapy Panacea)', category: 'Tratamientos', color: '#2f6f5e', active: true, tApp: 15, tExp: 15, tWash: 10, manualPrice: 42.00, desc: 'Mismo proceso que el tratamiento con aceite de Kendy, sin turbante caliente.' },

  // 5. Servicio de Secado · DRY & STYLE
  { name: 'Dry Express', category: 'Secado · Dry & Style', color: '#b5651d', active: true, tApp: 10, tExp: 0, tWash: 10, manualPrice: null },
  { name: 'Dry & Style: corto', category: 'Secado · Dry & Style', color: '#b5651d', active: true, tApp: 20, tExp: 0, tWash: 10, manualPrice: null },
  { name: 'Dry & Style: medio', category: 'Secado · Dry & Style', color: '#b5651d', active: true, tApp: 20, tExp: 0, tWash: 10, manualPrice: null },
  { name: 'Dry & Style: largo', category: 'Secado · Dry & Style', color: '#b5651d', active: true, tApp: 30, tExp: 0, tWash: 10, manualPrice: null },
  { name: 'Dry & Style: XL', category: 'Secado · Dry & Style', color: '#b5651d', active: true, tApp: 45, tExp: 0, tWash: 10, manualPrice: null },

  // 6. Forma · SHAPE CONTROL (moldeado)
  { name: 'Shape corto', category: 'Forma · Shape Control', color: '#3d5a80', active: true, tApp: 30, tExp: 20, tWash: 10, manualPrice: null },
  { name: 'Shape medio', category: 'Forma · Shape Control', color: '#3d5a80', active: true, tApp: 40, tExp: 20, tWash: 10, manualPrice: null },
  { name: 'Shape largo', category: 'Forma · Shape Control', color: '#3d5a80', active: true, tApp: 45, tExp: 20, tWash: 10, manualPrice: null },

  // 7. SMOOTH RITUAL (alisados y laminados)
  { name: 'Smooth Straightening (Laminado)', category: 'Smooth Ritual · Alisados', color: '#4a1942', active: true, tApp: 80, tExp: 30, tWash: 10, manualPrice: null, desc: 'Ejecución: 80 min (lavado, secado del cabello y planchado). Exposición del producto: 30 min. Finalización: 10 min.' },
  { name: 'Alisado Biosfera', category: 'Smooth Ritual · Alisados', color: '#4a1942', active: true, tApp: 90, tExp: 105, tWash: 15, manualPrice: 250.00, desc: 'Ejecución: 90 min (lavado, secado y aplicación del producto). Planchado: entre 1h45 y 2h según el grosor y largo del cabello. Finalización: 15 min. Total aproximado en cabello medio: 3h30min.' },

  // 8. SERVICIOS VIBBRO
  { name: 'Teadhara Experience', category: 'Servicios Vibbro', color: '#d1495b', active: true, tApp: 30, tExp: 0, tWash: 10, manualPrice: 60.00 },
  { name: 'Cascada Hidratante', category: 'Servicios Vibbro', color: '#d1495b', active: true, tApp: 45, tExp: 0, tWash: 10, manualPrice: 67.00 },
  { name: 'Elixir Hair & Body', category: 'Servicios Vibbro', color: '#d1495b', active: true, tApp: 60, tExp: 0, tWash: 10, manualPrice: 80.00 },
  { name: 'Mud Experience Scalp & Face', category: 'Servicios Vibbro', color: '#d1495b', active: true, tApp: 60, tExp: 0, tWash: 10, manualPrice: 80.00 },
// Los servicios que ya traían un precio pactado en el documento guardan ese
// mismo valor como "recomendado", visible aunque luego se edite o se resetee.
// "desc" es el texto que explica qué incluye el servicio, dictado por el
// salón: solo se añadió donde hay información concreta, para no inventar
// contenido de cara al cliente.
].map(s => ({ ...s, recommendedPrice: s.manualPrice })).map(withId);

function withId(s) { return { id: uid(), ...s }; }
function uid() { return 'svc_' + Math.random().toString(36).slice(2, 10); }

function defaultState() {
  return {
    rate: 0.85,
    rateMode: 'preset', // 'preset' | 'custom'
    customRate: null,
    theme: 'premium',
    salonName: 'Muttto The Beauty Lab',
    salonSubtitle: 'Menú de Servicios',
    services: DEFAULT_SERVICES.map(s => ({ ...s, id: uid() })),
  };
}

let state = defaultState();

/* ------------------------------ Calculations ---------------------------- */

function duration(s) {
  return Math.max(0, (Number(s.tApp) || 0) + (Number(s.tExp) || 0) + (Number(s.tWash) || 0));
}

function round2(v) { return Math.round(v * 100) / 100; }

function autoPrice(s) { return round2(duration(s) * state.rate); }

function isManual(s) { return s.manualPrice !== null && s.manualPrice !== undefined && !Number.isNaN(s.manualPrice); }

function price(s) {
  return isManual(s) ? s.manualPrice : autoPrice(s);
}

function formatDuration(min) {
  if (min <= 0) return '—';
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

function formatPrice(v) {
  return v.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

function hasRecommended(s) { return s.recommendedPrice !== null && s.recommendedPrice !== undefined && !Number.isNaN(s.recommendedPrice); }

// Small caption under the price field for services that came from the
// reference document with an already-agreed "recomendado" price: shows a
// badge when the current price matches it, or a one-click button to apply it
// when the price has since changed (manual edit or reset to automatic).
function recommendedHint(s, currentPrice) {
  if (!hasRecommended(s)) return '';
  const matches = round2(currentPrice) === round2(s.recommendedPrice);
  if (matches) {
    return `<div class="recommended-hint is-active" title="Precio recomendado en el documento de referencia">★ Recomendado</div>`;
  }
  return `<button type="button" class="recommended-hint use-recommended-btn" data-price="${s.recommendedPrice}">Usar recomendado: ${formatPrice(s.recommendedPrice)}</button>`;
}

/* --------------------------------- DOM ---------------------------------- */

const el = {
  rateOptions: document.getElementById('rateOptions'),
  customRateCard: document.getElementById('customRateCard'),
  customRateInput: document.getElementById('customRateInput'),
  themeOptions: document.getElementById('themeOptions'),
  salonName: document.getElementById('salonName'),
  salonSubtitle: document.getElementById('salonSubtitle'),
  servicesBody: document.getElementById('servicesBody'),
  categoryList: document.getElementById('categoryList'),
  categoryManager: document.getElementById('categoryManager'),
  addServiceBtn: document.getElementById('addServiceBtn'),
  resetBtn: document.getElementById('resetBtn'),
  printTeamBtn: document.getElementById('printTeamBtn'),
  printClientBtn: document.getElementById('printClientBtn'),
  menuSheet: document.getElementById('menuSheet'),
  printSheetWrap: document.getElementById('printSheetWrap'),
};

/* ------------------------------ Rendering -------------------------------- */

function renderAll() {
  renderControls();
  renderTable();
  renderCategoryList();
  renderCategoryManager();
  renderMenuSheet(el.menuSheet);
}

function renderControls() {
  el.salonName.value = state.salonName;
  el.salonSubtitle.value = state.salonSubtitle;

  [...el.rateOptions.children].forEach(btn => {
    if (!btn.dataset.rate) return;
    btn.classList.toggle('active', state.rateMode === 'preset' && Number(btn.dataset.rate) === state.rate);
  });
  el.customRateCard.classList.toggle('active', state.rateMode === 'custom');
  // Don't fight the user's typing: only sync the value when the field isn't focused.
  if (document.activeElement !== el.customRateInput) {
    el.customRateInput.value = state.customRate != null ? state.customRate : '';
  }

  [...el.themeOptions.children].forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === state.theme);
  });
}

function renderCategoryList() {
  const cats = [...new Set(state.services.map(s => s.category).filter(Boolean))];
  el.categoryList.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}">`).join('');
}

function renderCategoryManager() {
  const groups = [];
  state.services.forEach(s => {
    const cat = s.category || '';
    let g = groups.find(x => x.cat === cat);
    if (!g) { g = { cat, label: cat || 'Sin categoría', count: 0, activeCount: 0 }; groups.push(g); }
    g.count++;
    if (s.active) g.activeCount++;
  });

  if (groups.length === 0) { el.categoryManager.innerHTML = ''; return; }

  el.categoryManager.innerHTML = groups.map(g => {
    const allActive = g.activeCount === g.count;
    const someActive = g.activeCount > 0 && !allActive;
    return `
    <div class="cat-chip">
      <span>${escapeHtml(g.label)} <em>(${g.activeCount}/${g.count})</em></span>
      <label class="cat-toggle" title="${allActive ? 'Apagar todo el grupo' : 'Encender todo el grupo'}">
        <input type="checkbox" class="cat-toggle-input" data-cat="${escapeAttr(g.cat)}" ${allActive ? 'checked' : ''} ${someActive ? 'data-indeterminate="1"' : ''}>
        <span class="cat-toggle-track"></span>
      </label>
    </div>`;
  }).join('');

  // Show the "mixed" state (some on, some off) as a dash on the switch.
  el.categoryManager.querySelectorAll('.cat-toggle-input[data-indeterminate]').forEach(input => {
    input.indeterminate = true;
  });
}

function renderTable() {
  el.servicesBody.innerHTML = state.services.map((s, i) => rowTemplate(s, i, state.services.length)).join('');
}

// Al escribir en aplicación/exposición/lavado hace falta refrescar duración y
// precio de esa misma fila, pero sin volver a crear los <input> (un
// renderTable() completo destruye y recrea el nodo con foco, y el cursor/
// selección salta al principio en cada pulsación).
function updateRowComputedCells(row, s) {
  const d = duration(s);
  const p = price(s);
  const manual = isManual(s);
  const totalCell = row.querySelector('.cell-total');
  if (totalCell) totalCell.textContent = formatDuration(d);
  const priceInput = row.querySelector('.row-price-input');
  if (priceInput && !manual && document.activeElement !== priceInput) {
    priceInput.value = p.toFixed(2);
  }
  const hintWrap = row.querySelector('.price-hint-wrap');
  if (hintWrap) hintWrap.innerHTML = recommendedHint(s, p);
}

function rowTemplate(s, index, total) {
  const d = duration(s);
  const p = price(s);
  const manual = isManual(s);
  return `
    <tr data-id="${s.id}" class="${s.active ? '' : 'is-inactive'}">
      <td class="col-check"><input type="checkbox" class="check-input" data-field="active" ${s.active ? 'checked' : ''}></td>
      <td class="col-color"><input type="color" class="row-color-input" data-field="color" value="${s.color || '#a9862e'}"></td>
      <td class="col-name"><input type="text" class="row-name-input" data-field="name" value="${escapeAttr(s.name)}" placeholder="Nombre del servicio"></td>
      <td class="col-cat" data-label="Categoría"><input type="text" class="row-cat-input" data-field="category" list="categoryList" value="${escapeAttr(s.category)}" placeholder="Categoría"></td>
      <td class="col-time" data-label="Aplic."><input type="number" min="0" step="5" class="row-time-input" data-field="tApp" value="${s.tApp}"></td>
      <td class="col-time" data-label="Expo."><input type="number" min="0" step="5" class="row-time-input" data-field="tExp" value="${s.tExp}"></td>
      <td class="col-time" data-label="Lavado"><input type="number" min="0" step="5" class="row-time-input" data-field="tWash" value="${s.tWash}"></td>
      <td class="cell-total" data-label="Duración">${formatDuration(d)}</td>
      <td class="cell-price" data-label="Precio">
        <div class="price-cell">
          <input type="number" min="0" step="0.01" class="row-price-input ${manual ? 'is-manual' : ''}" data-field="manualPrice" value="${p.toFixed(2)}" title="${manual ? 'Precio manual' : 'Precio automático (tarifa × duración)'}">
          ${manual ? '<button type="button" class="price-reset-btn" title="Volver al precio automático">↺</button>' : ''}
        </div>
        <div class="price-hint-wrap">${recommendedHint(s, p)}</div>
      </td>
      <td class="col-actions">
        <div class="row-actions">
          <span class="drag-handle" draggable="true" title="Arrastrar para reordenar">⠿</span>
          <button type="button" class="order-btn move-up-btn" title="Subir" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="order-btn move-down-btn" title="Bajar" ${index === total - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="del-btn" title="Eliminar servicio">✕</button>
        </div>
      </td>
    </tr>`;
}

function renderMenuSheet(target, opts = {}) {
  target.setAttribute('data-sheet-theme', state.theme);

  const active = state.services.filter(s => s.active);
  const logoSrc = 'assets/logo-muttto.png';

  if (active.length === 0) {
    target.innerHTML = `
      <div class="ms-header">
        <img class="ms-logo" src="${logoSrc}" alt="">
        <p class="ms-salon">${escapeHtml(state.salonName)}</p>
        <p class="ms-subtitle">${escapeHtml(state.salonSubtitle)}</p>
      </div>
      <div class="ms-empty">Selecciona al menos un servicio para ver el menú.</div>`;
    return;
  }

  const categories = [];
  active.forEach(s => {
    const cat = s.category || 'Servicios';
    let group = categories.find(g => g.name === cat);
    if (!group) { group = { name: cat, items: [] }; categories.push(group); }
    group.items.push(s);
  });

  const categoriesHtml = categories.map(g => `
    <div class="ms-category">
      <div class="ms-category-title">${escapeHtml(g.name)}</div>
      ${g.items.map(s => rowHtml(s, opts)).join('')}
    </div>`).join('');

  target.innerHTML = `
    <div class="ms-header">
      <img class="ms-logo" src="${logoSrc}" alt="">
      <p class="ms-salon">${escapeHtml(state.salonName)}</p>
      <p class="ms-subtitle">${escapeHtml(state.salonSubtitle)}</p>
    </div>
    <div class="ms-body">${categoriesHtml}</div>
    <div class="ms-footer">Muttto Lab · El viaje del estilista · ${new Date().toLocaleDateString('es-ES')}</div>
    ${opts.client ? '' : timesGuideHtml(categories)}`;
}

// opts.client = true: versión limpia para el cliente final, solo nombre y
// precio (sin duración ni descripción, que son información interna).
function rowHtml(s, opts = {}) {
  return `
    <div class="ms-row">
      <span class="ms-row-dot" style="background:${s.color || '#a9862e'}"></span>
      <span class="ms-row-text">
        <span class="ms-row-name">${escapeHtml(s.name || 'Servicio')}</span>${opts.client ? '' : ` <span class="ms-row-meta">${formatDuration(duration(s))}</span>`}
        ${(!opts.client && s.desc) ? `<span class="ms-row-desc">${escapeHtml(s.desc)}</span>` : ''}
      </span>
      <span class="ms-row-fill"></span>
      <span class="ms-row-price">${formatPrice(price(s))}</span>
    </div>`;
}

// Última página del PDF: guía interna de tiempos para el estilista (no es
// contenido de cara al cliente, por eso va aparte, tras la carta de precios).
function timesGuideHtml(categories) {
  const rowsHtml = categories.map(g => `
    <tr class="ms-times-cat-row"><td colspan="5">${escapeHtml(g.name)}</td></tr>
    ${g.items.map(s => `
      <tr>
        <td class="ms-times-name">${escapeHtml(s.name || 'Servicio')}</td>
        <td>${s.tApp || 0}</td>
        <td>${s.tExp || 0}</td>
        <td>${s.tWash || 0}</td>
        <td class="ms-times-total">${formatDuration(duration(s))}</td>
      </tr>`).join('')}`).join('');

  return `
    <div class="ms-times-page">
      <div class="ms-category-title">Guía de tiempos · Uso interno</div>
      <table class="ms-times-table">
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Aplic.<br><span>min</span></th>
            <th>Expo.<br><span>min</span></th>
            <th>Lavado<br><span>min</span></th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      ${compatTableHtml()}
    </div>`;
}

// Tabla de compatibilidad entre tratamientos y coloraciones (uso interno),
// justo debajo de la guía de tiempos. Para cada familia de color se
// muestran sus dos opciones: coloración + tratamiento (NCC + SuperBlend,
// Tsuyo + Kendy, Confort + SuperBlend) y coloración completa sola.
const COMPAT_ROWS = [
  { name: 'Tea Base', values: [false, false, false, false, false, false] },
  { name: 'Kendi', values: [false, false, true, false, true, false] },
  { name: 'Proteínas y lípidos', values: [true, true, true, true, true, true] },
  { name: 'Panacea Spa o Hydracore', values: [true, false, true, false, true, false] },
  { name: 'Agua de Barro', values: [true, true, true, true, true, true] },
];
const COMPAT_COLS = ['NCC + SuperBlend', 'NCC completo', 'Tsuyo + Kendy', 'Tsuyo completo', 'Confort + SuperBlend', 'Confort completo'];

function compatTableHtml() {
  const headHtml = COMPAT_COLS.map(c => `<th>${escapeHtml(c)}</th>`).join('');
  const rowsHtml = COMPAT_ROWS.map(r => `
    <tr>
      <td class="ms-compat-name">${escapeHtml(r.name)}</td>
      ${r.values.map(v => `<td><span class="ms-compat-mark ${v ? 'is-yes' : 'is-no'}"></span></td>`).join('')}
    </tr>`).join('');

  return `
    <div class="ms-compat">
      <div class="ms-category-title">Combinaciones de Tratamientos con Coloraciones</div>
      <table class="ms-compat-table">
        <thead><tr><th>Tratamiento</th>${headHtml}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <p class="ms-compat-legend">
        <span class="ms-compat-mark is-yes"></span> Se debe trabajar esta combinación
        <span class="ms-compat-mark is-no"></span> No se debe trabajar esta combinación
      </p>
    </div>`;
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function escapeAttr(str) { return escapeHtml(str); }

/* -------------------------------- Events --------------------------------- */

el.rateOptions.addEventListener('click', e => {
  const btn = e.target.closest('.rate-btn');
  if (!btn || !btn.dataset.rate) return;
  state.rateMode = 'preset';
  state.rate = Number(btn.dataset.rate);
  renderAll();
});

el.customRateInput.addEventListener('input', () => {
  const v = parseFloat(el.customRateInput.value);
  state.customRate = Number.isFinite(v) && v >= 0 ? v : null;
  state.rateMode = 'custom';
  state.rate = state.customRate != null ? state.customRate : state.rate;
  // Light update: keep focus/caret in the field, sync the rest live.
  renderTable();
  [...el.rateOptions.children].forEach(btn => btn.dataset.rate && btn.classList.remove('active'));
  el.customRateCard.classList.add('active');
  renderMenuSheet(el.menuSheet);
});

el.customRateInput.addEventListener('change', () => renderControls());

el.themeOptions.addEventListener('click', e => {
  const btn = e.target.closest('.theme-btn');
  if (!btn) return;
  state.theme = btn.dataset.theme;
  renderAll();
});

el.salonName.addEventListener('input', () => { state.salonName = el.salonName.value; renderMenuSheet(el.menuSheet); });
el.salonSubtitle.addEventListener('input', () => { state.salonSubtitle = el.salonSubtitle.value; renderMenuSheet(el.menuSheet); });

el.servicesBody.addEventListener('input', e => {
  const row = e.target.closest('tr');
  if (!row) return;
  const s = state.services.find(x => x.id === row.dataset.id);
  if (!s) return;
  const field = e.target.dataset.field;
  if (!field) return;

  if (field === 'active') s.active = e.target.checked;
  else if (['tApp', 'tExp', 'tWash'].includes(field)) s[field] = Math.max(0, Number(e.target.value) || 0);
  else if (field === 'manualPrice') {
    const v = parseFloat(e.target.value);
    s.manualPrice = Number.isFinite(v) && v >= 0 ? v : null;
  }
  else s[field] = e.target.value;

  // Avoid a full re-render on every keystroke for fields the person types
  // into directly — recrear el <input> le hace perder el foco y el cursor
  // salta al principio en cada pulsación. Solo se actualiza lo que de
  // verdad cambia en pantalla.
  if (field === 'name' || field === 'color' || field === 'manualPrice') {
    renderMenuSheet(el.menuSheet);
  } else if (field === 'tApp' || field === 'tExp' || field === 'tWash') {
    updateRowComputedCells(row, s);
    renderMenuSheet(el.menuSheet);
  } else if (field === 'category') {
    renderCategoryList();
    renderCategoryManager();
    renderMenuSheet(el.menuSheet);
  } else {
    renderTable();
    renderCategoryManager();
    renderMenuSheet(el.menuSheet);
  }
});

// On blur/enter (change), do a full row re-render so the "manual price" reset
// icon and styling reflect the latest value without disrupting typing.
el.servicesBody.addEventListener('change', e => {
  if (e.target.dataset.field === 'manualPrice') renderTable();
});

el.servicesBody.addEventListener('click', e => {
  const delBtn = e.target.closest('.del-btn');
  const upBtn = e.target.closest('.move-up-btn');
  const downBtn = e.target.closest('.move-down-btn');
  const resetBtn = e.target.closest('.price-reset-btn');
  const useRecBtn = e.target.closest('.use-recommended-btn');
  if (!delBtn && !upBtn && !downBtn && !resetBtn && !useRecBtn) return;

  const row = e.target.closest('tr');
  const id = row.dataset.id;
  const idx = state.services.findIndex(x => x.id === id);
  if (idx === -1) return;
  const s = state.services[idx];

  if (delBtn) {
    if (!confirm(`¿Eliminar "${s.name || 'este servicio'}" del menú? Si solo quieres quitarlo de la carta sin perder sus datos, desmarca su casilla en vez de eliminarlo.`)) return;
    state.services.splice(idx, 1);
  } else if (upBtn && idx > 0) {
    [state.services[idx - 1], state.services[idx]] = [state.services[idx], state.services[idx - 1]];
  } else if (downBtn && idx < state.services.length - 1) {
    [state.services[idx], state.services[idx + 1]] = [state.services[idx + 1], state.services[idx]];
  } else if (resetBtn) {
    s.manualPrice = null;
  } else if (useRecBtn) {
    s.manualPrice = Number(useRecBtn.dataset.price);
  } else {
    return;
  }
  renderAll();
});

/* Arrastrar y soltar para reordenar servicios (p.ej. subir un corte nuevo
   hasta el grupo de cortes). Se agarra por el asa "⠿"; el resto de la fila
   (inputs, botones) sigue funcionando con normalidad. */
let dragSrcId = null;

function clearDragMarkers() {
  el.servicesBody.querySelectorAll('.drag-over-above, .drag-over-below').forEach(r => {
    r.classList.remove('drag-over-above', 'drag-over-below');
  });
}

el.servicesBody.addEventListener('dragstart', e => {
  const handle = e.target.closest('.drag-handle');
  const row = e.target.closest('tr');
  if (!handle || !row) { e.preventDefault(); return; }
  dragSrcId = row.dataset.id;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', dragSrcId);
  // Muestra la fila entera como imagen de arrastre, no solo el asa.
  if (e.dataTransfer.setDragImage) e.dataTransfer.setDragImage(row, 16, 16);
  row.classList.add('is-dragging');
});

el.servicesBody.addEventListener('dragend', () => {
  el.servicesBody.querySelectorAll('.is-dragging').forEach(r => r.classList.remove('is-dragging'));
  clearDragMarkers();
  dragSrcId = null;
});

el.servicesBody.addEventListener('dragover', e => {
  if (!dragSrcId) return;
  const row = e.target.closest('tr');
  if (!row || row.dataset.id === dragSrcId) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const rect = row.getBoundingClientRect();
  const isBelow = (e.clientY - rect.top) > rect.height / 2;
  clearDragMarkers();
  row.classList.add(isBelow ? 'drag-over-below' : 'drag-over-above');
});

el.servicesBody.addEventListener('drop', e => {
  if (!dragSrcId) return;
  const row = e.target.closest('tr');
  if (!row) return;
  e.preventDefault();
  const targetId = row.dataset.id;
  if (targetId === dragSrcId) return;
  const rect = row.getBoundingClientRect();
  const isBelow = (e.clientY - rect.top) > rect.height / 2;

  const fromIdx = state.services.findIndex(s => s.id === dragSrcId);
  if (fromIdx === -1) return;
  const [moved] = state.services.splice(fromIdx, 1);
  let toIdx = state.services.findIndex(s => s.id === targetId);
  if (toIdx === -1) { state.services.splice(fromIdx, 0, moved); return; }
  state.services.splice(isBelow ? toIdx + 1 : toIdx, 0, moved);

  clearDragMarkers();
  dragSrcId = null;
  renderAll();
});

// Master switch per category: enciende/apaga de golpe todos los servicios de
// ese grupo (nunca los borra, así siempre se pueden volver a encender).
el.categoryManager.addEventListener('change', e => {
  const input = e.target.closest('.cat-toggle-input');
  if (!input) return;
  const cat = input.dataset.cat;
  const affected = state.services.filter(s => (s.category || '') === cat);
  if (affected.length === 0) return;
  const allWereActive = affected.every(s => s.active);
  const turnOn = !allWereActive; // si estaba todo encendido, apaga; si no, enciende todo
  affected.forEach(s => { s.active = turnOn; });
  renderAll();
});

el.addServiceBtn.addEventListener('click', () => {
  state.services.push({
    id: uid(), name: 'Nuevo servicio', category: 'Otros', color: '#a9862e',
    active: true, tApp: 15, tExp: 0, tWash: 0, manualPrice: null, recommendedPrice: null,
  });
  renderAll();
  const rows = el.servicesBody.querySelectorAll('tr');
  const last = rows[rows.length - 1];
  if (last) last.querySelector('.row-name-input').focus();
});

el.resetBtn.addEventListener('click', () => {
  if (!confirm('Esto restablecerá la lista de servicios, tarifa y colores a los valores por defecto. ¿Continuar?')) return;
  state = defaultState();
  renderAll();
});

function printMenu(opts) {
  const active = state.services.filter(s => s.active);
  if (active.length === 0) {
    alert('Selecciona al menos un servicio antes de imprimir el menú.');
    return;
  }
  const sheet = document.createElement('div');
  sheet.className = 'menu-sheet';
  el.printSheetWrap.innerHTML = '';
  el.printSheetWrap.appendChild(sheet);
  renderMenuSheet(sheet, opts);
  // El navegador usa el <title> del documento como encabezado/pie por
  // defecto al imprimir (si la persona no lo desactiva en el diálogo de
  // impresión). Lo cambiamos solo durante la impresión para que, si aparece,
  // muestre la marca del salón y no el nombre interno de esta herramienta.
  const originalTitle = document.title;
  document.title = 'Muttto Lab · El viaje del estilista';
  const restoreTitle = () => {
    document.title = originalTitle;
    window.removeEventListener('afterprint', restoreTitle);
  };
  window.addEventListener('afterprint', restoreTitle);
  // Wait for the web fonts to finish loading before printing: printing with a
  // fallback font mid-swap can render text wider than expected and misalign
  // the price column.
  const ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  ready.then(() => requestAnimationFrame(() => window.print()));
}

el.printTeamBtn.addEventListener('click', () => printMenu({ client: false }));
el.printClientBtn.addEventListener('click', () => printMenu({ client: true }));

/* --------------------------------- Init ----------------------------------- */

renderAll();
