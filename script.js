// ============================================
// KIIFRAMES — Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Old links (e.g. in social bios) to sections that moved ---------- */
  if (location.hash === '#presets') {
    location.replace('presets.html');
    return;
  }
  if (['#leistungen', '#kontakt'].includes(location.hash) && !document.querySelector(location.hash)) {
    location.replace('services.html' + location.hash);
    return;
  }

  /* ---------- i18n: English default, German toggle ----------
     English lives inline in the HTML (captured on load); only German
     is defined here. Choice is remembered in localStorage. */
  const TRANSLATIONS_DE = {
    skip: 'Zum Inhalt springen',
    nav_portfolio: 'Portfolio',
    nav_about: 'Über mich',
    nav_services: 'Angebote',
    nav_presets: 'Presets',
    nav_gallery: 'Galerie',
    nav_contact: 'Kontakt',
    hero_eyebrow: 'Basel · Sportfotografie &amp; Design',
    hero_title: 'Der Moment,<br><span class="hero-title-outline">bevor er</span><br>Geschichte wird.',
    hero_sub: 'Ich halte fest, was den Bruchteil einer Sekunde zählt, auf dem Platz, im Käfig, im Schnitt. Sportfotografie, Poster-Design und fertige Presets für deinen eigenen Look.',
    hero_btn1: 'Leistungen ansehen',
    hero_btn2: 'Floodlight Presets · CHF 29.90',
    m_football: 'FUSSBALL',
    offer_title: 'Angebote',
    offer_text: 'Fotografie, Design und Video für dein Team, dein Gym oder dein Event.',
    svc_eyebrow: '01 Leistungen',
    svc_title: 'Was ich für dich festhalte',
    card1_h3: 'Sportfotografie<br>Fussball',
    card1_price: 'ab CHF 25 / Spieler',
    card2_h3: 'MMA<br>Fotografie',
    card2_price: 'CHF 550 / Event',
    card3_h3: 'Poster<br>Design',
    card3_price: 'CHF 45 / Poster',
    card4_h3: 'Video',
    card4_price: 'Individuelle Anfrage',
    about_eyebrow: '01 Über mich',
    about_title: 'Hinter der Linse.',
    about_p1: 'Seit August 2025 bin ich mit der Kamera am Spielfeldrand und im Käfig unterwegs. Ich arbeite als Sport- und Eventfotograf in Basel, mit Fokus auf Fussball, Kampfsport und Sportdesign. Mein Ding ist das Fotografieren unter Flutlicht- und Eventbedingungen, wo Timing und Licht über alles entscheiden.',
    about_logo1: 'Fussball',
    about_logo2: 'Kampfsport',
    about_logo3: 'Poster Design',
    pt_eyebrow: '02 Presets',
    pt_title: 'Bearbeitest du selbst?',
    pt_text: 'Meine Lightroom-Presets für Fussball haben jetzt eine eigene Seite.',
    btn_presets: 'Presets ansehen',
    day_home_eyebrow: '02 Presets',
    day_home_text: '4 Lightroom-Presets für Fussballfotos bei Tageslicht.',
    day_eyebrow: 'Lightroom-Presets',
    day_text: '4 Lightroom-Presets für Fussballfotos bei Tageslicht. Kräftiges Grün, tiefes Smaragd, kühles Blau und warmes Schwarzweiss. Gemacht für Spiele am Tag.',
    day_btn: 'Daylight Pack holen',
    day_f1: 'Für Lightroom auf Desktop &amp; Mobile',
    buy_soon: 'Bald da',
    cmp_eyebrow: '01 Die vier Presets',
    cmp_title: 'Vorher und nachher',
    ba_label: 'Raw und Edit vergleichen',
    ba_fresh_cut: 'Frisches Grün mit warmen roten Tiefen.',
    ba_deep_pitch: 'Sattes Smaragdgrün, tiefes Schwarz.',
    ba_overcast: 'Kühle Blautöne für graue Tage.',
    ba_chalk: 'Warmes Schwarzweiss mit Filmkorn.',
    sw_title: 'Farbprofile',
    promo_copy: 'Code kopieren',
    pre_eyebrow: '02 Lightroom-Presets',
    pre_secure: 'Sicherer Checkout mit Kartenzahlung über Lemon Squeezy.',
    pre_desc: 'Die vier Farbprofile, die ich selbst bei jedem Spieltag einsetze, abgestimmt auf Flutlicht und dunklere Lichtverhältnisse. Satte Grüntöne für den Rasen, sauberes, kontrastreiches Flutlicht, true-to-life Trikotfarben. Einmal kaufen, für immer dein eigener Look, egal ob Smartphone-Klick oder Vollformat.',
    pre_f1: '4 Lightroom-Presets (Desktop &amp; Mobile)',
    pre_f2: 'Für Flutlicht &amp; dunklere Lichtverhältnisse',
    pre_f3: 'Sofortiger Download nach Kauf',
    pre_f4: 'Anleitung zur Installation inklusive',
    pre_note: 'Einmalig · Sofort-Download',
    pre_btn: 'Jetzt sichern',
    gal_eyebrow: '03 Galerie',
    gal_title: 'Ausgewählte Aufnahmen',
    gal_f_all: 'Alle',
    gal_f_football: 'Fussball',
    gal_note: 'Die Fussball-Matchbilder auf dieser Seite sind im Rahmen redaktioneller Akkreditierungen entstanden. Sie stehen nicht zum Verkauf und werden nicht für kommerzielle Zwecke lizenziert. Mehr im <a href="press.html">Presse-Archiv</a>.',
    con_eyebrow: '03 Kontakt',
    con_title: 'Lust auf Bilder,<br>die hängen bleiben?',
    con_desc: 'Schreib mir kurz, worum es geht: Matchday, Einzelshooting, Event oder Design. Ich melde mich innert 24h zurück.',
    form_name: 'Name',
    form_topic: "Worum geht's?",
    form_msg: 'Nachricht',
    btn_send: 'Anfrage senden',
    form_hint: 'Öffnet dein E-Mail-Programm mit vorausgefüllter Nachricht. Lieber direkt? <a href="mailto:info@kiiframes.ch">info@kiiframes.ch</a>',
    form_fb_text: 'Kein Mailprogramm geöffnet? Kopier deine Angaben und schick sie über ein beliebiges Konto (Gmail, Outlook …):',
    form_fb_email: 'info@kiiframes.ch kopieren',
    form_fb_msg: 'Nachricht kopieren',
    opt1: 'Sportfotografie Fussball',
    opt2: 'MMA Fotografie',
    opt3: 'Poster Design',
    opt4: 'Video',
    opt5: 'Presets',
    opt6: 'Etwas anderes',
    footer_copy: '© 2026 KIIFRAMES · Basel, Schweiz',
    footer_press: 'Presse / Editorial',
    footer_imprint: 'Impressum',
    footer_privacy: 'Datenschutz',
    mf_title: 'Sportfotografie Fussball',
    mf_price: 'CHF 25 pro Spieler',
    mf_text: 'Ich begleite dein Team an einem Spieltag und liefere dir starke, individuelle Aufnahmen jedes Spielers: Action, Emotion, Portraitmomente. Perfekt für Social Media, Sponsoren oder als Erinnerung an die Saison.',
    mf_li1: 'Mindestens 5 Spieler aus dem Team müssen Interesse haben',
    mf_li2: 'Bearbeitete, druckreife Bilder pro Spieler',
    mf_li3: 'Lieferung digital innert wenigen Tagen',
    mf_li4: 'Einsatz innerhalb BL/BS inklusive, ausserhalb gegen Aufpreis (Anfahrt)',
    mm_title: 'MMA Fotografie',
    mm_price: 'CHF 550 pro Event',
    mm_text: 'Cage-Action lebt von Timing und Licht, genau da setze ich an. Ich begleite dein Event oder dein Gym und liefere dir die intensivsten Momente des Abends, von Walkout bis Siegerpose.',
    mm_li1: 'Tagespauschale, unabhängig von der Kämpferzahl',
    mm_li2: 'Deckt Walkouts, Kämpfe und Siegerfeiern ab',
    mm_li3: 'Bearbeitete Auswahl als digitale Galerie',
    mm_li4: 'Einsatz innerhalb BS/BL inklusive, bei weiteren Strecken ausserhalb gegen Aufpreis (Anfahrt)',
    md_title: 'Poster Design',
    md_price: 'CHF 45 pro Poster',
    md_text: 'Ein starkes Poster macht aus einem guten Foto ein Aushängeschild für Social Media. Ich gestalte dir Poster und andere individuelle Designs für dein Spiel, deinen Kampf oder dein Event.',
    md_li1: 'Poster im Look deines Teams, Gyms oder Events',
    md_li2: 'Sonstige Designs auf Anfrage (Story-Templates, Ankündigungen)',
    md_li3: 'CHF 45 pro Poster',
    md_li4: 'Lieferung als druckfertige Datei',
    mv_title: 'Video',
    mv_price: 'Individuelle Anfrage',
    mv_text: 'Jeder Video-Auftrag ist anders, Aufwand, Schnitt und Lieferformat hängen stark vom Projekt ab. Schreib mir kurz, was du dir vorstellst, dann erhältst du eine passende Offerte.',
    mv_li1: 'Highlight-Clips, Aftermovies oder Social-Content',
    mv_li2: 'Preis nach Aufwand, Länge und Schnittumfang',
    mv_li3: 'Unverbindliche Erstanfrage per Mail'
  };

  /* German versions of alt texts and aria-labels, keyed by the English text */
  const ATTR_DE = {
    'KIIFRAMES behind the camera': 'KIIFRAMES hinter der Kamera',
    'SMMAC MMA event video': 'Video vom MMA-Event SMMAC',
    'Release party video': 'Video der Release-Party',
    'Goal celebration at an international match': 'Torjubel an einem Länderspiel',
    'Team photo before an international match': 'Teamfoto vor einem Länderspiel',
    'MMA face-off': 'MMA Face-off',
    'MMA fighters grappling in the cage': 'MMA-Kämpfer am Boden im Käfig',
    'Running duel in club football': 'Laufduell im Clubfussball',
    'MMA victory pose': 'Siegerpose im MMA',
    'Duel for the ball in club football': 'Zweikampf um den Ball im Clubfussball',
    'MMA kick': 'MMA-Kick',
    'Player reacting at an international match': 'Emotion eines Spielers an einem Länderspiel',
    'MMA submission': 'Aufgabegriff im MMA',
    'Player walking towards the stand': 'Spieler auf dem Weg zur Tribüne',
    'FirstChoiceGym fighters poster': 'Poster der FirstChoiceGym Fighters',
    'MMA fighter walkout in smoke': 'Einlauf eines MMA-Kämpfers im Rauch',
    'MMA fighter crouching': 'MMA-Kämpfer in der Hocke',
    'MMA walkout with flare': 'MMA-Einlauf im Gegenlicht',
    'MMA fighter portrait design': 'Poster mit MMA-Kämpfern',
    'MMA black and white portrait': 'MMA-Portrait in Schwarzweiss',
    'MMA stare-down': 'MMA Staredown',
    'Amateur footballer striking the ball on a training pitch': 'Amateurfussballer beim Schuss auf dem Trainingsplatz',
    'MMA photography': 'MMA Fotografie',
    'Poster design with four fighters': 'Poster Design mit vier Kämpfern',
    'Video production': 'Videoproduktion',
    'Daylight Pack ticket with the four presets Fresh Cut, Deep Pitch, Overcast and Chalk': 'Ticket des Daylight Packs mit den vier Presets Fresh Cut, Deep Pitch, Overcast und Chalk',
    'Amateur footballer striking the ball, unedited raw photo': 'Amateurfussballer beim Schuss, unbearbeitetes Foto',
    'Amateur footballer striking the ball, edited with Fresh Cut': 'Amateurfussballer beim Schuss, bearbeitet mit Fresh Cut',
    'Two amateur players talking on the pitch, unedited raw photo': 'Zwei Amateurspieler im Gespräch auf dem Platz, unbearbeitetes Foto',
    'Two amateur players talking on the pitch, edited with Deep Pitch': 'Zwei Amateurspieler im Gespräch auf dem Platz, bearbeitet mit Deep Pitch',
    'Two amateur players fighting for the ball, unedited raw photo': 'Zwei Amateurspieler im Zweikampf, unbearbeitetes Foto',
    'Two amateur players fighting for the ball, edited with Overcast': 'Zwei Amateurspieler im Zweikampf, bearbeitet mit Overcast',
    'Two amateur players sprinting side by side, unedited raw photo': 'Zwei Amateurspieler im Sprint, unbearbeitetes Foto',
    'Two amateur players sprinting side by side, edited with Chalk': 'Zwei Amateurspieler im Sprint, bearbeitet mit Chalk',
    'Unedited raw photo': 'Unbearbeitetes Foto',
    'Edited photo': 'Bearbeitetes Foto',
    'Enlarge image': 'Bild vergrössern',
    'Play SMMAC video': 'Video vom SMMAC abspielen',
    'Play release party video': 'Video der Release-Party abspielen',
    'Filter gallery by sport': 'Galerie nach Sportart filtern',
    'Image viewer': 'Bildansicht',
    'Previous image': 'Vorheriges Bild',
    'Next image': 'Nächstes Bild',
    'Close': 'Schliessen',
    'Back to top': 'Nach oben',
    'KIIFRAMES home': 'KIIFRAMES Startseite',
    'Main navigation': 'Hauptnavigation',
    'Mobile navigation': 'Mobile Navigation',
    'Legal': 'Rechtliches'
  };

  /* ---------- Presets: name, price, checkout and promo from presets-config.js ----------
     Runs before the i18n setup below, so generated texts are translated too. */
  const PRESETS = window.KII_PRESETS || { packs: {}, promo: {} };
  const canBuy = pack => !!pack && /^https:\/\//.test(pack.checkout || '');
  const priceText = pack => 'CHF ' + Number(pack.price).toFixed(2);
  const ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function translated(tag, key, text, className) {
    const node = make(tag, className, text);
    node.setAttribute('data-i18n', key);
    return node;
  }

  document.querySelectorAll('[data-pack-name]').forEach(node => {
    const pack = PRESETS.packs[node.dataset.packName];
    if (pack) node.textContent = pack.name;
  });
  document.querySelectorAll('[data-pack-price]').forEach(node => {
    const pack = PRESETS.packs[node.dataset.packPrice];
    if (pack) node.textContent = priceText(pack);
  });
  document.querySelectorAll('[data-buy]').forEach(slot => {
    const pack = PRESETS.packs[slot.dataset.buy];
    if (!pack) return;
    let btn;
    if (canBuy(pack)) {
      btn = make('a', 'btn btn-primary btn-large');
      btn.href = pack.checkout;
      btn.append(translated('span', slot.dataset.buyKey, slot.textContent.trim()));
      btn.insertAdjacentHTML('beforeend', ARROW);
    } else {
      btn = make('button', 'btn btn-primary btn-large');
      btn.type = 'button';
      btn.disabled = true;
      btn.append(translated('span', 'buy_soon', 'Coming soon'));
    }
    slot.replaceChildren(btn);
    slot.classList.add('is-ready');
  });

  /* Football pack: a preset with an image pair becomes a slider, the others stay swatches */
  const swatchBox = document.querySelector('[data-swatches="football"]');
  const pairGrid = document.querySelector('[data-pairs="football"]');
  if (swatchBox && pairGrid && PRESETS.packs.football) {
    const list = swatchBox.querySelector('.swatch-list');
    list.replaceChildren();
    PRESETS.packs.football.presets.forEach(preset => {
      if (preset.raw && preset.edit) {
        const fig = make('figure', 'ba');
        fig.dataset.ba = '';
        const stage = make('div', 'ba-stage');
        [['raw', 'Raw', 'Unedited raw photo'], ['edit', 'Edit', 'Edited photo']].forEach(([side, tag, alt]) => {
          const box = make('div', 'ba-side ba-' + side);
          const img = make('img');
          img.loading = 'lazy';
          img.width = 1080;
          img.height = 1350;
          img.alt = alt;
          img.src = preset[side];
          const label = make('span', 'ba-tag', tag);
          label.setAttribute('aria-hidden', 'true');
          box.append(img, label);
          stage.append(box);
        });
        const caption = make('figcaption');
        caption.append(make('h3', 'ba-name', preset.name));
        fig.append(stage, caption);
        pairGrid.append(fig);
        pairGrid.hidden = false;
      } else {
        const li = make('li');
        const chip = make('span', 'swatch swatch--' + preset.swatch);
        chip.setAttribute('aria-hidden', 'true');
        li.append(chip, preset.name);
        list.append(li);
      }
    });
    swatchBox.hidden = !list.children.length;
  }

  /* Before/after slider. A visually hidden range input holds the value (keyboard,
     screen readers); mouse and finger drag anywhere on the photo. `touch-action:
     pan-y` leaves vertical swipes to the page. */
  document.querySelectorAll('[data-ba]').forEach((fig, i) => {
    const stage = fig.querySelector('.ba-stage');
    const range = make('input', 'ba-range');
    range.type = 'range';
    range.min = 0;
    range.max = 100;
    range.value = 50;
    range.id = 'ba-range-' + i;
    const label = make('label', 'visually-hidden');
    label.htmlFor = range.id;
    label.append(translated('span', 'ba_label', 'Compare Raw and Edit'), ': ' + fig.querySelector('.ba-name').textContent);
    const handle = make('span', 'ba-handle');
    handle.setAttribute('aria-hidden', 'true');
    const update = () => {
      stage.style.setProperty('--pos', range.value + '%');
      range.setAttribute('aria-valuetext', 'Raw ' + range.value + '%, Edit ' + (100 - range.value) + '%');
    };
    stage.prepend(label, range);
    stage.append(handle);
    range.addEventListener('input', update);
    update();
    fig.classList.add('is-ready');
    stage.querySelectorAll('img').forEach(img => { img.draggable = false; });

    let dragging = false;
    const moveTo = (e) => {
      const box = stage.getBoundingClientRect();
      range.value = Math.round((e.clientX - box.left) / box.width * 100);
      update();
    };
    stage.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      // A finger may be about to scroll, so touch only reacts once it moves sideways
      if (e.pointerType === 'mouse') { moveTo(e); range.focus({ preventScroll: true }); e.preventDefault(); }
    });
    stage.addEventListener('pointermove', (e) => { if (dragging) moveTo(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => stage.addEventListener(type, () => { dragging = false; }));
  });

  /* Promo: off by default, gone automatically after the end date (Swiss time) */
  const promo = PRESETS.promo || {};
  const promoPack = PRESETS.packs[promo.pack];
  const promoSlots = document.querySelectorAll('[data-promo]');
  const isDay = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '');
  function promoIsLive() {
    if (promo.active !== true || !promo.discount || !promo.code || !isDay(promo.start) || !isDay(promo.end) || !canBuy(promoPack)) return false;
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    return today >= promo.start && today <= promo.end;
  }
  if (promoSlots.length && promoIsLive()) {
    const day = (locale, month) => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', day: 'numeric', month: month, year: 'numeric' }).format(new Date(promo.end + 'T12:00:00Z'));
    const safe = text => make('i', '', text).innerHTML;
    TRANSLATIONS_DE.promo_text = safe(promo.discount + ' Rabatt auf ' + promoPack.name + ', gültig bis ' + day('de-CH', 'numeric'));
    promoSlots.forEach(slot => {
      const copy = make('button', 'promo-copy');
      copy.type = 'button';
      copy.dataset.copy = promo.code;
      const copyLabel = translated('span', 'promo_copy', 'Copy code');
      copyLabel.setAttribute('data-copy-label', '');
      copy.append(copyLabel);
      slot.append(
        translated('span', 'promo_text', promo.discount + ' off ' + promoPack.name + ', valid until ' + day('en-GB', 'long')),
        make('strong', 'promo-code', promo.code),
        copy
      );
      slot.hidden = false;
    });
    setInterval(() => { if (!promoIsLive()) promoSlots.forEach(slot => { slot.hidden = true; }); }, 30000);
  }

  /* Product data for search engines. The offer is only added once a pack can be bought. */
  if (document.querySelector('[data-buy]')) {
    const site = 'https://kiiframes.ch/';
    const product = (pack, description, image) => {
      const data = { '@type': 'Product', name: pack.name, description: description, brand: { '@type': 'Brand', name: 'KIIFRAMES' } };
      if (image) data.image = site + image;
      if (canBuy(pack)) data.offers = { '@type': 'Offer', price: Number(pack.price).toFixed(2), priceCurrency: 'CHF', availability: 'https://schema.org/InStock', url: site + 'presets.html' };
      return data;
    };
    const textOf = key => document.querySelector('[data-i18n="' + key + '"]').textContent.trim().replace(/\s+/g, ' ');
    const json = make('script');
    json.type = 'application/ld+json';
    json.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        product(PRESETS.packs.daylight, textOf('day_text'), 'images/presets/daylight/daylight-ticket.webp'),
        product(PRESETS.packs.football, textOf('pre_desc'))
      ]
    });
    document.head.append(json);
  }

  const i18nEls = document.querySelectorAll('[data-i18n]');
  const attrEls = [];
  document.querySelectorAll('[alt], [aria-label]').forEach(el => ['alt', 'aria-label'].forEach(attr => {
    const en = el.getAttribute(attr);
    if (ATTR_DE[en]) attrEls.push({ el, attr, en });
  }));
  const originalEN = new Map();
  i18nEls.forEach(el => originalEN.set(el, el.innerHTML));
  const titleEN = document.title;
  const titleDE = document.querySelector('title').dataset.titleDe || titleEN;
  const langButtons = document.querySelectorAll('.lang-opt');

  function applyLang(lang) {
    const de = lang === 'de';
    i18nEls.forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.innerHTML = de ? (TRANSLATIONS_DE[key] != null ? TRANSLATIONS_DE[key] : originalEN.get(el)) : originalEN.get(el);
    });
    attrEls.forEach(({ el, attr, en }) => el.setAttribute(attr, de ? ATTR_DE[en] : en));
    document.documentElement.lang = lang;
    labelBurger();
    document.title = de ? titleDE : titleEN;
    langButtons.forEach(b => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('kii-lang', lang); } catch (e) {}
  }

  function labelBurger() {
    const btn = document.getElementById('navBurger');
    const open = btn.classList.contains('open');
    const de = document.documentElement.lang === 'de';
    btn.setAttribute('aria-label', de ? (open ? 'Menü schliessen' : 'Menü öffnen') : (open ? 'Close menu' : 'Open menu'));
  }

  let initialLang = 'en';
  try { const s = localStorage.getItem('kii-lang'); if (s === 'de' || s === 'en') initialLang = s; } catch (e) {}
  applyLang(initialLang);
  langButtons.forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- Helpers: focus trap ---------- */
  const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function trapFocus(container, e) {
    const items = container.querySelectorAll(FOCUSABLE);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open) {
    burger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    labelBurger();
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.getElementById('cursorGlow');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.classList.add('active');
    });
    document.addEventListener('mouseleave', () => glow.classList.remove('active'));
  }

  /* ---------- Modal system ---------- */
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modals = document.querySelectorAll('.modal-overlay');
  let lastFocusedTrigger = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close, .btn');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }
  function anyOpenModal() {
    return Array.from(modals).find(m => m.classList.contains('open'));
  }

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      lastFocusedTrigger = trigger;
      openModal(trigger.dataset.modal);
    });
  });
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-blur-bg')) closeModal(modal);
    });
    modal.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(modal)));
  });

  /* ---------- Lightbox (gallery) ---------- */
  const galleryItems = Array.from(document.querySelectorAll('[data-lightbox-index]'));
  const galleryTiles = Array.from(document.querySelectorAll('.gallery-grid .gallery-item'));
  const galleryVideoItems = Array.from(document.querySelectorAll('.gallery-item-video'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let currentLightboxIndex = 0;
  let activeLightboxSet = galleryItems;
  let lastGalleryTrigger = null;

  function showLightboxImage(index) {
    currentLightboxIndex = (index + activeLightboxSet.length) % activeLightboxSet.length;
    const img = activeLightboxSet[currentLightboxIndex].querySelector('img');
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightboxImg.style.opacity = '1';
    }, 120);
    lightboxCounter.textContent = (currentLightboxIndex + 1) + ' / ' + activeLightboxSet.length;
  }
  function setLightboxMode(isVideo) {
    lightbox.classList.toggle('lightbox--video', isVideo);
    lightboxImg.classList.toggle('is-hidden', isVideo);
    lightboxVideo.classList.toggle('is-hidden', !isVideo);
    lightboxCounter.classList.toggle('is-hidden', isVideo);
    lightbox.querySelectorAll('.lightbox-nav').forEach(n => n.classList.toggle('is-hidden', isVideo));
  }
  function openLightbox(index, set) {
    setLightboxMode(false);
    activeLightboxSet = set || galleryItems;
    showLightboxImage(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  }
  function openVideoLightbox(src) {
    setLightboxMode(true);
    lightboxVideo.src = src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
    lightboxVideo.play().catch(() => {});
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    if (!lightboxVideo.classList.contains('is-hidden')) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
      lightboxVideo.load();
    }
    if (lastGalleryTrigger) lastGalleryTrigger.focus();
  }

  galleryItems.forEach((item) => item.addEventListener('click', () => {
    lastGalleryTrigger = item;
    // Navigate only within the currently visible (filtered) set
    const visible = galleryItems.filter(it => !it.classList.contains('is-hidden'));
    openLightbox(visible.indexOf(item), visible);
  }));
  galleryVideoItems.forEach((item) => item.addEventListener('click', () => {
    lastGalleryTrigger = item;
    openVideoLightbox(item.dataset.video);
  }));

  /* ---------- Gallery category filter (All / Football / MMA / Video) ---------- */
  const galleryFilters = document.querySelectorAll('.gallery-filter');
  const galleryNote = document.querySelector('.gallery-note');
  galleryFilters.forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    // The editorial note only concerns the football photos
    if (galleryNote) galleryNote.hidden = cat !== 'all' && cat !== 'football';
    galleryFilters.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    galleryTiles.forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.classList.toggle('is-hidden', !show);
      if (show) { item.style.opacity = '1'; item.style.transform = 'none'; }
    });
  }));

  // Only the portfolio page has a lightbox
  if (lightbox) {
    document.querySelector('[data-lightbox-close]').addEventListener('click', closeLightbox);
    document.querySelector('[data-lightbox-prev]').addEventListener('click', () => showLightboxImage(currentLightboxIndex - 1));
    document.querySelector('[data-lightbox-next]').addEventListener('click', () => showLightboxImage(currentLightboxIndex + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-blur-bg')) closeLightbox();
    });
  }

  /* ---------- Unified keyboard handling ---------- */
  document.addEventListener('keydown', (e) => {
    // Lightbox takes priority (highest layer)
    if (lightbox && lightbox.classList.contains('open')) {
      const videoMode = !lightboxVideo.classList.contains('is-hidden');
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft' && !videoMode) showLightboxImage(currentLightboxIndex - 1);
      else if (e.key === 'ArrowRight' && !videoMode) showLightboxImage(currentLightboxIndex + 1);
      else if (e.key === 'Tab') trapFocus(lightbox, e);
      return;
    }
    const openMod = anyOpenModal();
    if (openMod) {
      if (e.key === 'Escape') closeModal(openMod);
      else if (e.key === 'Tab') trapFocus(openMod, e);
      return;
    }
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenu(false);
  });

  /* ---------- Contact form -> mail client, with copy fallback ----------
     On desktop a mailto only works if a default mail app is configured;
     many people use webmail and have none, so the click silently fails.
     We still try mailto, but always reveal a copy fallback so anyone can
     reach info@ from any account. */
  const form = document.getElementById('contactForm');
  const formFallback = document.getElementById('formFallback');
  const copyMsgBtn = document.getElementById('copyMsgBtn');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const name = form.elements.name.value.trim();
      const topic = form.elements.topic.value;
      const message = form.elements.message.value.trim();
      const subjectPlain = 'Anfrage: ' + topic + (name ? ', ' + name : '');
      const bodyPlain = message + '\n\n' + name;
      if (copyMsgBtn) copyMsgBtn.dataset.copy = 'An: info@kiiframes.ch\nBetreff: ' + subjectPlain + '\n\n' + bodyPlain;
      if (formFallback) formFallback.hidden = false;
      window.location.href = 'mailto:info@kiiframes.ch?subject=' + encodeURIComponent(subjectPlain) + '&body=' + encodeURIComponent(bodyPlain);
    });
  }

  /* ---------- Copy-to-clipboard buttons ([data-copy]) ---------- */
  function flashCopied(btn) {
    const label = btn.querySelector('[data-copy-label]') || btn;
    const original = label.textContent;
    label.textContent = (document.documentElement.lang === 'de' ? '✓ Kopiert' : '✓ Copied');
    setTimeout(() => { label.textContent = original; }, 1600);
  }
  function legacyCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (err) {}
    document.body.removeChild(ta);
    if (done) done();
  }
  function copyToClipboard(text, btn) {
    const ok = () => flashCopied(btn);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(() => legacyCopy(text, ok));
    } else {
      legacyCopy(text, ok);
    }
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.dataset.copy;
    if (text) copyToClipboard(text, btn);
  });

  /* ---------- Reveal-on-scroll for cards & gallery ---------- */
  const revealTargets = document.querySelectorAll('.service-card, .gallery-item');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && 'IntersectionObserver' in window) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => io.observe(el));
  }

});
