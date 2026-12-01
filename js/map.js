/**
 * map.js
 * 
 * Logik for interaktiv kortvisning med pins, filtrering og popup.
 * Arbejder sammen med activities.js (data) og map.css (styling).
 */

// ===========================
// STATE MANAGEMENT
// ===========================

// Holder styr på hvilke kategorier der er aktivt filtreret
const activeFilters = {
  "Bold": true,
  "Dans & bevægelse": true,
  "Krea & kultur": true,
  "Kampsport": true,
  "Andet": true
};

// Holder styr på om "Kun gratis"-filteret er slået til
let showOnlyFree = false;

// Holder styr på valgte aldre i aldersfilteret (tom = alle aldre)
const selectedAges = new Set();

// Holder styr på aktuel åben popup
let currentPopup = null;

// ===========================
// HJÆLPEFUNKTIONER
// ===========================

/**
 * Konverterer et kategorinavn til en gyldig CSS-klasse.
 * Fjerner specialtegn som "&" og erstatter mellemrum med "-",
 * så f.eks. "Krea & kultur" bliver til "krea-kultur" (matcher CSS-klasserne).
 */
function categoryToClass(category) {
  return category
    .toLowerCase()
    .replace(/&/g, '')          // fjern "&"
    .replace(/\s+/g, '-')       // erstat mellemrum (også dobbelte) med "-"
    .replace(/-+/g, '-')        // undgå dobbelte bindestreger
    .replace(/^-|-$/g, '');     // fjern bindestreg i start/slut
}

/**
 * Formaterer kontaktfeltet: hvis det er et link (starter med http),
 * vises det som et klikbart link. Ellers vises det som almindelig tekst.
 */
function formatContact(contact) {
  const trimmed = contact.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    const safeUrl = escapeHtml(trimmed);
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="contact-link-inline">Se mere her ↗</a>`;
  }
  return escapeHtml(contact);
}

/**
 * Afgør om en aktivitet er gratis, ud fra dens price-felt.
 * Bruges både til pris-badgen og til "Kun gratis"-filteret.
 */
function isFreeActivity(price) {
  return !!(price && price.trim().toLowerCase().startsWith('gratis'));
}

/**
 * Renderer pris-badge (Gratis / Kræver betaling), hvis aktiviteten har et price-felt.
 * Aktiviteter uden price-felt viser ingen badge.
 */
function renderPriceBadge(price) {
  if (!price || !price.trim()) {
    return '';
  }
  const priceClass = isFreeActivity(price) ? 'price-free' : 'price-paid';
  return `<span class="price-badge ${priceClass}">${escapeHtml(price)}</span>`;
}

/**
 * Giver den tekst, der skal vises for en aktivitets alder.
 * Bruger "text" hvis den findes, ellers genereres den ud fra min/max:
 * "8-15 år" / "Fra 13 år" / "Op til 10 år".
 * Returnerer en tom streng, hvis der ikke er noget at vise.
 */
function getAgeText(age) {
  if (!age) {
    return '';
  }
  if (age.text && age.text.trim()) {
    return age.text.trim();
  }
  const hasMin = typeof age.min === 'number';
  const hasMax = typeof age.max === 'number';
  if (hasMin && hasMax) {
    return `${age.min}-${age.max} år`;
  }
  if (hasMin) {
    return `Fra ${age.min} år`;
  }
  if (hasMax) {
    return `Op til ${age.max} år`;
  }
  return '';
}

/**
 * Renderer alder-rækken i popup'en. Har aktiviteten ingen alder,
 * vises "For alle aldre".
 */
function renderAgeRow(age) {
  // Har aktiviteten ingen angivet alder, er den for alle aldre
  const text = getAgeText(age) || 'For alle aldre';
  return `
        <p class="popup-row">
          <strong>👥 Alder:</strong> ${escapeHtml(text)}
        </p>`;
}

/**
 * Laver teksten på alder-knappen ud fra de valgte aldre.
 * Efterfølgende aldre samles: 10, 11, 12 bliver til "Alder: 10-12 år".
 */
function formatSelectedAges() {
  const ages = Array.from(selectedAges).sort((a, b) => a - b);
  if (ages.length === 0) {
    return 'Alder: alle';
  }
  const parts = [];
  let start = ages[0];
  let prev = ages[0];
  for (let i = 1; i <= ages.length; i++) {
    const current = ages[i];
    if (current === prev + 1) {
      prev = current;
      continue;
    }
    parts.push(start === prev ? String(start) : `${start}-${prev}`);
    start = current;
    prev = current;
  }
  return `Alder: ${parts.join(', ')} år`;
}

/**
 * Tjekker om mindst én af de valgte aldre passer til en pin.
 * Ingen valgte aldre = alt passer. Mangler pin'en min/max, har den
 * ingen grænse på den side (og aktiviteter helt uden alder vises for alle).
 */
function passesAgeFilter(element) {
  if (selectedAges.size === 0) {
    return true;
  }
  const minAttr = element.getAttribute('data-age-min');
  const maxAttr = element.getAttribute('data-age-max');
  const min = minAttr === null ? null : Number(minAttr);
  const max = maxAttr === null ? null : Number(maxAttr);
  // Vis, hvis mindst én af de valgte aldre ligger inden for min/max
  for (const age of selectedAges) {
    if ((min === null || age >= min) && (max === null || age <= max)) {
      return true;
    }
  }
  return false;
}

// ===========================
// INITIALISERING
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  initializeMap();
  setupFilterButtons();
  setupFreeFilterButton();
  setupAgeFilter();
  setupCoordinateHelper();
});

/**
 * Initialiserer kortet ved at rendre alle pins
 */
function initializeMap() {
  const mapContainer = document.getElementById('map-container');
  
  if (!mapContainer) {
    console.error('map-container ikke fundet i HTML');
    return;
  }

  // Render pins for alle aktiviteter
  activities.forEach(activity => {
    renderPin(activity, mapContainer);
  });
}

/**
 * Renderer en enkelt pin på kortet
 */
function renderPin(activity, container) {
  // Opret pin-element
  const pin = document.createElement('div');
  pin.className = `map-pin ${categoryToClass(activity.category)}`;
  pin.style.left = activity.x + '%';
  pin.style.top = activity.y + '%';
  pin.setAttribute('data-activity-id', activity.id);
  pin.setAttribute('data-category', activity.category);
  pin.setAttribute('data-free', isFreeActivity(activity.price) ? 'true' : 'false');

  // Alder: sættes kun hvis den er defineret (bruges af aldersfilteret)
  if (activity.age) {
    if (typeof activity.age.min === 'number') {
      pin.setAttribute('data-age-min', activity.age.min);
    }
    if (typeof activity.age.max === 'number') {
      pin.setAttribute('data-age-max', activity.age.max);
    }
  }

  // Opret SVG cirkel ikon (lille prik)
  pin.innerHTML = `
    <svg viewBox="0 0 24 24" width="20" height="20" class="pin-icon">
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="white" stroke-width="2"/>
    </svg>
  `;

  // Tilføj click-listener
  pin.addEventListener('click', (e) => {
    e.stopPropagation();
    openPopup(activity);
  });

  container.appendChild(pin);
}

/**
 * Åbner popup med aktivitetsdetaljer
 */
function openPopup(activity) {
  // Luk eventuel åben popup
  if (currentPopup) {
    currentPopup.remove();
  }

  // Opret popup-element
  const popup = document.createElement('div');
  popup.className = 'activity-popup';
  popup.innerHTML = `
    <div class="popup-content">
      <button class="popup-close" aria-label="Luk popup">&times;</button>
      <div class="popup-header">
        <h3>${escapeHtml(activity.title)}</h3>
        <div class="popup-badges">
          <span class="popup-badge ${categoryToClass(activity.category)}">${escapeHtml(activity.category)}</span>
          ${renderPriceBadge(activity.price)}
        </div>
      </div>
      <div class="popup-body">
        <p class="popup-row">
          <strong>📍 Placering:</strong> ${escapeHtml(activity.location)}
        </p>
        <p class="popup-row">
          <strong>🕐 Tid:</strong> ${escapeHtml(activity.time)}
        </p>${renderAgeRow(activity.age)}
        <p class="popup-row">
          <strong>📝 Beskrivelse:</strong> ${escapeHtml(activity.description)}
        </p>
        <p class="popup-row">
          <strong>📞 Kontakt:</strong> ${formatContact(activity.contact)}
        </p>
      </div>
    </div>
  `;

  document.body.appendChild(popup);
  currentPopup = popup;

  // Luk popup ved klik på kryds
  popup.querySelector('.popup-close').addEventListener('click', () => {
    popup.remove();
    currentPopup = null;
  });

  // Luk popup ved klik udenfor
  document.addEventListener('click', (e) => {
    if (currentPopup && !popup.contains(e.target) && !e.target.closest('.map-pin')) {
      popup.remove();
      currentPopup = null;
    }
  });
}

/**
 * Sætter up filterknapper for hver kategori.
 * Klik på en knap isolerer den kategori (viser kun den).
 * Klik på den samme knap igen (når den allerede er ene aktive) nulstiller til at vise alle.
 */
function setupFilterButtons() {
  const filterContainer = document.getElementById('filter-buttons');
  
  if (!filterContainer) {
    console.error('filter-buttons container ikke fundet i HTML');
    return;
  }

  const categories = ["Bold", "Dans & bevægelse", "Krea & kultur", "Kampsport", "Andet"];
  const buttons = [];

  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = `filter-button active ${categoryToClass(category)}`;
    button.textContent = category;
    button.setAttribute('data-category', category);

    button.addEventListener('click', () => {
      // Tjek om den klikkede kategori allerede er den eneste aktive
      const isOnlyActive = activeFilters[category] &&
        categories.every(cat => cat === category ? activeFilters[cat] : !activeFilters[cat]);

      if (isOnlyActive) {
        // Nulstil: vis alle kategorier igen
        categories.forEach(cat => {
          activeFilters[cat] = true;
        });
      } else {
        // Isoler: vis kun den klikkede kategori
        categories.forEach(cat => {
          activeFilters[cat] = (cat === category);
        });
      }

      // Opdater alle knappers visuelle state
      buttons.forEach(btn => {
        const btnCategory = btn.getAttribute('data-category');
        btn.classList.toggle('active', activeFilters[btnCategory]);
      });

      // Opdater pins på kortet
      updatePinVisibility();
    });

    buttons.push(button);
    filterContainer.appendChild(button);
  });
}

/**
 * Sætter up "Kun gratis"-knappen. Fungerer uafhængigt af kategoriknapperne
 * (tænd/sluk-toggle, ikke "isoler") og kan kombineres frit med dem.
 */
function setupFreeFilterButton() {
  const filterContainer = document.getElementById('filter-buttons');

  if (!filterContainer) {
    return;
  }

  const button = document.createElement('button');
  button.className = 'filter-button free-filter-button';
  button.textContent = 'Kun gratis';
  button.setAttribute('aria-pressed', 'false');

  button.addEventListener('click', () => {
    showOnlyFree = !showOnlyFree;
    button.classList.toggle('active', showOnlyFree);
    button.setAttribute('aria-pressed', String(showOnlyFree));
    updatePinVisibility();
  });

  filterContainer.appendChild(button);
}

/**
 * Sætter aldersfilteret op: en dropdown med "Alle aldre" og 1-24 år.
 * Man kan vælge flere aldre på én gang (menuen bliver åben, mens man vælger).
 * Kan kombineres frit med de andre filtre.
 */
function setupAgeFilter() {
  const filterContainer = document.getElementById('filter-buttons');

  if (!filterContainer) {
    return;
  }

  // Omslag, så menuen kan placeres lige under knappen
  const wrapper = document.createElement('div');
  wrapper.className = 'age-filter-dropdown';

  // Selve dropdown-knappen (samme udseende som en almindelig pille-dropdown)
  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.className = 'age-filter-select';
  toggleButton.setAttribute('aria-haspopup', 'listbox');
  toggleButton.setAttribute('aria-expanded', 'false');
  toggleButton.setAttribute('aria-label', 'Filtrér efter alder (vælg en eller flere)');
  toggleButton.textContent = formatSelectedAges();

  // Menuen, hvor man kan vælge flere aldre
  const menu = document.createElement('div');
  menu.className = 'age-filter-menu';
  menu.setAttribute('role', 'listbox');
  menu.setAttribute('aria-multiselectable', 'true');
  menu.hidden = true;

  function createOption(label, extraClass) {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'age-option' + (extraClass ? ' ' + extraClass : '');
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');

    const check = document.createElement('span');
    check.className = 'age-option-check';
    check.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = label;

    option.appendChild(check);
    option.appendChild(text);
    return option;
  }

  // Første valg: "Alle aldre" (nulstiller)
  const allOption = createOption('Alle aldre', 'age-option-all');
  menu.appendChild(allOption);

  const ageOptions = [];
  for (let age = 1; age <= 24; age++) {
    const option = createOption(`${age} år`);
    option.setAttribute('data-age', String(age));
    option.addEventListener('click', () => {
      if (selectedAges.has(age)) {
        selectedAges.delete(age);
      } else {
        selectedAges.add(age);
      }
      refresh();
    });
    ageOptions.push(option);
    menu.appendChild(option);
  }

  allOption.addEventListener('click', () => {
    selectedAges.clear();
    refresh();
  });

  // Opdaterer afkrydsninger, knaptekst og selve filtreringen
  function refresh() {
    ageOptions.forEach(option => {
      const isSelected = selectedAges.has(Number(option.getAttribute('data-age')));
      option.classList.toggle('selected', isSelected);
      option.setAttribute('aria-selected', String(isSelected));
    });
    const noneSelected = selectedAges.size === 0;
    allOption.classList.toggle('selected', noneSelected);
    allOption.setAttribute('aria-selected', String(noneSelected));
    toggleButton.textContent = formatSelectedAges();
    toggleButton.classList.toggle('active', !noneSelected);
    updatePinVisibility();
  }

  function openMenu() {
    menu.hidden = false;
    toggleButton.setAttribute('aria-expanded', 'true');
    // Hvis menuen ville stikke ud over skærmens højre kant, så justér til højre
    menu.style.left = '0';
    menu.style.right = 'auto';
    const rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth - 8) {
      menu.style.left = 'auto';
      menu.style.right = '0';
    }
  }

  function closeMenu() {
    menu.hidden = true;
    toggleButton.setAttribute('aria-expanded', 'false');
  }

  toggleButton.addEventListener('click', () => {
    if (menu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  // Luk menuen ved klik udenfor og med Escape
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !wrapper.contains(e.target)) {
      closeMenu();
    }
  });

  wrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      closeMenu();
      toggleButton.focus();
    }
  });

  allOption.classList.add('selected');
  allOption.setAttribute('aria-selected', 'true');

  wrapper.appendChild(toggleButton);
  wrapper.appendChild(menu);
  filterContainer.appendChild(wrapper);
}

/**
 * Opdaterer synligheden af pins baseret på aktive kategorifiltre,
 * "Kun gratis"-filteret og aldersfilteret
 */
function updatePinVisibility() {
  const pins = document.querySelectorAll('.map-pin');

  pins.forEach(pin => {
    const category = pin.getAttribute('data-category');
    const isCategoryActive = activeFilters[category];
    const isFree = pin.getAttribute('data-free') === 'true';
    const passesFreeFilter = !showOnlyFree || isFree;
    const passesAge = passesAgeFilter(pin);

    if (isCategoryActive && passesFreeFilter && passesAge) {
      pin.classList.remove('hidden');
    } else {
      pin.classList.add('hidden');
    }
  });
}

/**
 * Sætter up koordinat-hjælper: klik på billedet for at få procent-koordinater
 * (Hjælpefunktion til justering af pin-placering)
 */
function setupCoordinateHelper() {
  const mapImage = document.getElementById('map-image');
  
  if (!mapImage) {
    console.error('map-image ikke fundet i HTML');
    return;
  }

  mapImage.addEventListener('click', (e) => {
    const rect = mapImage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const message = `Map clicked at: x: ${x.toFixed(1)}%, y: ${y.toFixed(1)}%`;
    console.log(message);
    console.log(`Kopier disse værdier til activities.js: x: ${x.toFixed(1)}, y: ${y.toFixed(1)}`);
  });

  console.log('✓ Koordinat-hjælper aktiveret. Klik på kortbilledet for at få procent-koordinater.');
}

/**
 * Utility: Escaper HTML for at undgå XSS
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
