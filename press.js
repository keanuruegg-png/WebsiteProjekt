// Editorial / Press Archive: language toggle + image viewer.
// Kept external because the CSP in vercel.json blocks inline scripts.
document.addEventListener('DOMContentLoaded', () => {
  const DE = {
    pr_back: '← Zurück zur Website',
    pr_eyebrow: 'Redaktionelle Arbeit',
    pr_title: 'Presse-Archiv',
    pr_note: '<strong>Nur redaktionelle Nutzung.</strong> Diese Aufnahmen sind ausschliesslich im Rahmen redaktioneller Akkreditierungen entstanden. Sie dokumentieren meine redaktionelle Arbeit, stehen nicht zum Verkauf und werden <strong>nicht für kommerzielle Zwecke lizenziert</strong>. Sichtbare Vereinsnamen, Logos und Marken gehören den jeweiligen Rechteinhabern. Es besteht keine Partnerschaft mit den abgebildeten Vereinen, Verbänden oder Personen.',
    cap_club_celebration: 'Torjubel, Klubfussball',
    cap_club_shot: 'Schuss, Klubfussball',
    cap_club_duel: 'Zweikampf, Klubfussball',
    cap_club_run: 'Laufduell, Klubfussball',
    cap_club_huddle: 'Mannschaftskreis, Klubfussball',
    cap_club_back: 'Spieler vor der Kurve, Klubfussball',
    cap_club_profile: 'Spielerprofil, Klubfussball',
    cap_nat_celebration: 'Torjubel, Länderspiel',
    cap_nat_emotion: 'Emotion, Länderspiel',
    cap_nat_team: 'Mannschaftsfoto, Länderspiel',
    pr_foot: 'Redaktionelle Anfragen: Kontaktangaben im <a href="impressum.html">Impressum</a>.'
  };
  const TITLE_DE = 'Presse-Archiv · KIIFRAMES';
  const titleEN = document.title;
  const els = document.querySelectorAll('[data-i18n]');
  const originalEN = new Map();
  els.forEach(el => originalEN.set(el, el.innerHTML));
  const altImgs = document.querySelectorAll('[data-i18n-alt]');
  const altEN = new Map();
  altImgs.forEach(img => altEN.set(img, img.alt));
  const langButtons = document.querySelectorAll('.lang-opt');

  function applyLang(lang) {
    const de = lang === 'de';
    els.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = de && DE[key] != null ? DE[key] : originalEN.get(el);
    });
    altImgs.forEach(img => { img.alt = de ? DE[img.dataset.i18nAlt] : altEN.get(img); });
    document.documentElement.lang = lang;
    document.title = de ? TITLE_DE : titleEN;
    langButtons.forEach(b => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('kii-lang', lang); } catch (e) {}
  }

  let initialLang = 'en';
  try { if (localStorage.getItem('kii-lang') === 'de') initialLang = 'de'; } catch (e) {}
  applyLang(initialLang);
  langButtons.forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  // Native <dialog> handles focus trapping, Escape and focus return
  const viewer = document.getElementById('pressViewer');
  const viewerImg = document.getElementById('pressViewerImg');
  document.querySelectorAll('.press-open').forEach(btn => btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    viewerImg.src = img.getAttribute('src');
    viewerImg.alt = img.alt;
    viewer.showModal();
  }));
  viewer.addEventListener('click', (e) => { if (e.target !== viewerImg) viewer.close(); });
});
