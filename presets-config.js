/* ============================================
   KIIFRAMES — Presets: hier alles Veränderliche pflegen
   Gilt für presets.html und die Startseite (EN und DE).
   Nach jeder Änderung in presets.html und index.html die Nummer
   hinter "presets-config.js?v=" um 1 erhöhen, sonst zeigen manche
   Browser noch den alten Stand.
   ============================================ */
window.KII_PRESETS = {

  packs: {
    daylight: {
      name: 'Daylight Pack',
      price: 29.90,          // CHF
      checkout: 'https://kiiframes.lemonsqueezy.com/checkout/buy/683c1ee0-0c24-423d-ae34-a7c18ade47b0' // Lemon-Squeezy-Link (https://...). Leer = "Coming soon" / "Bald da"
    },
    football: {
      name: 'Floodlight Presets',
      price: 29.90,
      checkout: 'https://kiiframes.lemonsqueezy.com/checkout/buy/02084c9f-2fcd-4712-b14a-61f2d71b6d4f',
      /* Sobald bei einem Preset raw UND edit eingetragen sind, erscheint statt
         des Farbmusters der Vorher/Nachher-Slider. Beide Bilder 1080 x 1350.
         Nur eigene Fotos, NIE akkreditierte Matchfotos!
         Beispiel: raw: 'images/presets/football/blue-raw.webp' */
      presets: [
        { name: '01 Blue',             swatch: 'blue',  raw: '', edit: '' },
        { name: '02 Red',              swatch: 'red',   raw: '', edit: '' },
        { name: '03 Signature B&W',    swatch: 'bw',    raw: '', edit: '' },
        { name: '04 T/O Grade',        swatch: 'grade', raw: '', edit: '' }
      ]
    }
  },

  /* Aktion: erscheint nur, wenn active auf true steht, alle Felder ausgefüllt
     sind, heute zwischen start und end liegt (beide Tage inklusive, Zeitzone
     Europe/Zurich) und das Pack kaufbar ist. Den Code auch bei Lemon Squeezy anlegen. */
  promo: {
    active: false,
    pack: 'daylight',        // 'daylight' oder 'football'
    discount: '',            // z.B. '20%'
    code: '',
    start: '',               // JJJJ-MM-TT
    end: ''                  // JJJJ-MM-TT
  }
};
