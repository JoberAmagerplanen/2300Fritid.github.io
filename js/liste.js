/**
 * liste.js
 * 
 * Logik for aktivitetsliste med kategorisering og filtrering.
 * Genbruger aktivitets-data fra activities.js og filter-koncept fra map.js.
 * 
 * Funktionalitet:
 * - Grupperer aktiviteter efter kategori
 * - Filter-buttons til at vise/skjule kategorier (klik isolerer en kategori)
 * - "Kun gratis"-knap, der kan kombineres med kategorifiltrene
 * - Aldersfilter (dropdown), der kan kombineres med de andre filtre
 * - Responsive aktivitetskort
 */

// ===========================
// STATE MANAGEMENT
// ===========================

// Holder styr på hvilke kategorier der er aktive filtreret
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

// Kategori-mapping (id til kategori)
const categoryMap = {
  1: "Bold",
  2: "Dans & bevægelse",
  3: "Krea & kultur",
  4: "Kampsport",
  5: "Andet"
};

// CSS-klasse-mapping for farver
const categoryClassMap = {
  "Bold": "bold",
  "Dans & bevægelse": "dans-bevægelse",
  "Krea & kultur": "krea-kultur",
  "Kampsport": "kampsport",
  "Andet": "andet"
};

// ===========================
// INITIALISERING
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  setupFilterButtons();
  setupFreeFilterButton();
  setupAgeFilter();
  renderActivitiesList();
});

// ===========================
// FILTER BUTTONS
// ===========================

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
    button.className = `filter-button active ${categoryClassMap[category]}`;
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

      // Opdater synlighed
      updateVisibility();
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
    updateVisibility();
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
    updateVisibility();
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

// ===========================
// LISTE RENDERING
// ===========================

/**
 * Grupperer aktiviteter efter kategori og renderer listen
 */
function renderActivitiesList() {
  const listContainer = document.getElementById('activities-list');

  if (!listContainer) {
    console.error('activities-list container ikke fundet i HTML');
    return;
  }

  // Gruppér aktiviteter efter kategori
  const groupedActivities = groupActivitiesByCategory();

  // Render hver kategori-sektion
  Object.keys(groupedActivities).forEach(category => {
    const section = renderCategorySection(category, groupedActivities[category]);
    listContainer.appendChild(section);
  });
}

/**
 * Grupperer aktiviteter efter deres kategori
 * Returnerer objekt: { "Bold": [...], "Dans & bevægelse": [...], ... }
 */
function groupActivitiesByCategory() {
  const grouped = {
    "Bold": [],
    "Dans & bevægelse": [],
    "Krea & kultur": [],
    "Kampsport": [],
    "Andet": []
  };

  activities.forEach(activity => {
    const category = activity.category;
    if (grouped[category]) {
      grouped[category].push(activity);
    }
  });

  return grouped;
}

/**
 * Renderer en kategori-sektion med aktivitetskort
 */
function renderCategorySection(category, activitiesInCategory) {
  const section = document.createElement('section');
  section.className = `category-section`;
  section.setAttribute('data-category', category);

  const categoryClass = categoryClassMap[category];

  // Kategori-overskrift
  const header = document.createElement('div');
  header.className = `category-header ${categoryClass}`;
  header.innerHTML = `
    <h2>${escapeHtml(category)}</h2>
    <span class="category-count">${activitiesInCategory.length}</span>
  `;
  section.appendChild(header);

  // Hvis ingen aktiviteter i kategorien
  if (activitiesInCategory.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'category-empty';
    empty.textContent = 'Ingen aktiviteter i denne kategori endnu.';
    section.appendChild(empty);
    return section;
  }

  // Grid med aktivitetskort
  const grid = document.createElement('div');
  grid.className = 'activities-grid';

  activitiesInCategory.forEach(activity => {
    const card = renderActivityCard(activity);
    grid.appendChild(card);
  });

  section.appendChild(grid);
  return section;
}

/**
 * Renderer et enkelt aktivitetskort
 */
function renderActivityCard(activity) {
  const card = document.createElement('div');
  card.className = `activity-card ${categoryClassMap[activity.category]}`;
  // Bruges af gratis-filteret til at afgøre om kortet skal vises/skjules
  card.setAttribute('data-free', isFreeActivity(activity.price) ? 'true' : 'false');

  // Alder: sættes kun hvis den er defineret (bruges af aldersfilteret)
  if (activity.age) {
    if (typeof activity.age.min === 'number') {
      card.setAttribute('data-age-min', activity.age.min);
    }
    if (typeof activity.age.max === 'number') {
      card.setAttribute('data-age-max', activity.age.max);
    }
  }

  card.innerHTML = `
    <h3 class="activity-title">${escapeHtml(activity.title)}</h3>
    <div class="badge-row">
      <span class="activity-badge ${categoryClassMap[activity.category]}">${escapeHtml(activity.category)}</span>
      ${renderPriceBadge(activity.price)}
    </div>
    
    <div class="activity-info">
      <div class="activity-info-row">
        <strong>📍</strong>
        <span>${escapeHtml(activity.location)}</span>
      </div>
      <div class="activity-info-row">
        <strong>🕐</strong>
        <span>${escapeHtml(activity.time)}</span>
      </div>${renderAgeInfoRow(activity.age)}
      <div class="activity-info-row">
        <strong>📞</strong>
        <span>${formatContact(activity.contact)}</span>
      </div>
    </div>
    
    <div class="activity-description">
      ${escapeHtml(activity.description)}
    </div>
  `;

  return card;
}

// ===========================
// FILTRERING
// ===========================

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
 * Tjekker om mindst én af de valgte aldre passer til et kort.
 * Ingen valgte aldre = alt passer. Mangler kortet min/max, har det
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

/**
 * Opdaterer synligheden af kategorisektioner OG enkelte aktivitetskort,
 * baseret på kategorifiltre, "Kun gratis"-filteret og aldersfilteret.
 */
function updateVisibility() {
  const sections = document.querySelectorAll('.category-section');

  sections.forEach(section => {
    const category = section.getAttribute('data-category');
    const isCategoryActive = activeFilters[category];

    // Hel kategori skjules, hvis dens filterknap er fravalgt
    section.classList.toggle('hidden', !isCategoryActive);

    if (!isCategoryActive) {
      return;
    }

    // Inden for en synlig kategori: skjul kort, der ikke matcher
    // "Kun gratis" og/eller den valgte alder
    const cards = section.querySelectorAll('.activity-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const isFree = card.getAttribute('data-free') === 'true';
      const passesFree = !showOnlyFree || isFree;
      const passesAge = passesAgeFilter(card);
      const shouldHide = !(passesFree && passesAge);
      card.classList.toggle('hidden', shouldHide);
      if (!shouldHide) {
        visibleCount++;
      }
    });

    // Vis en besked, hvis filtrene tilsammen skjuler en hel kategori
    let emptyMessage = section.querySelector('.category-empty.filter-empty');
    if (visibleCount === 0 && cards.length > 0) {
      if (!emptyMessage) {
        emptyMessage = document.createElement('div');
        emptyMessage.className = 'category-empty filter-empty';
        emptyMessage.textContent = 'Ingen aktiviteter i denne kategori matcher dine valg lige nu.';
        section.appendChild(emptyMessage);
      }
    } else if (emptyMessage) {
      emptyMessage.remove();
    }
  });
}

// ===========================
// UTILITY
// ===========================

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
 * Renderer alder-rækken på listekortet. Har aktiviteten ingen alder,
 * vises "For alle aldre".
 */
function renderAgeInfoRow(age) {
  // Har aktiviteten ingen angivet alder, er den for alle aldre
  const text = getAgeText(age) || 'For alle aldre';
  return `
      <div class="activity-info-row">
        <strong>👥</strong>
        <span>${escapeHtml(text)}</span>
      </div>`;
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
 * Escaper HTML for at undgå XSS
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
