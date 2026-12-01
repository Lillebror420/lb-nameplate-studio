/* LB Nameplate Studio | v1.0.2 | MIT | github.com/Lillebror420/lb-nameplate-studio */
(() => {
  'use strict';
  const VERSION = '1.0.2';
  const TAG = 'lb-nameplate-studio';
  const EDITOR = 'lb-nameplate-studio-editor';

  // All user-facing card strings are kept in one translation table.
  const I18N = {
  "da": {
    "language": "Sprog",
    "auto": "Automatisk (Home Assistant)",
    "defaultName": "DIT NAVN",
    "invalid": "Ugyldig kortkonfiguration",
    "edit": "Rediger navneskilt",
    "title": "Navneskilt",
    "name": "Navn",
    "placeholder": "Dit navn",
    "localHint": "Gemmes lokalt i denne browser. Standardværdier for bogstavafstand og skrifttype styres via kortets redigering.",
    "reset": "Nulstil",
    "cancel": "Annuller",
    "save": "Gem",
    "unnamed": "uden navn",
    "saveError": "Kunne ikke gemme lokalt. Ændringerne gælder, indtil siden genindlæses.",
    "nameLabel": "Navn på skiltet",
    "spacing": "Bogstavafstand",
    "tight": "Tæt",
    "wide": "Bred",
    "font": "Skrifttype",
    "chooseFont": "Vælg skrifttype",
    "id": "Kort-ID",
    "showSettings": "Vis indstillingsknap på skiltet",
    "idHint": "Kort-ID skal være unikt for forskellige skilte. Lokalt gemte navn/variant har forrang; nulstil dem via skiltets menu.",
    "crystal": "Krystalplader",
    "plate": "Nummerplader",
    "solid": "Farveplader",
    "crystal_red": "Krystal rød",
    "crystal_blue": "Krystal blå",
    "crystal_gray": "Krystal grå",
    "crystal_yellow": "Krystal gul",
    "crystal_green": "Krystal grøn",
    "plate_white": "Normal nummerplade",
    "plate_yellow": "Gul nummerplade",
    "solid_red": "Ensfarvet rød",
    "solid_blue": "Ensfarvet blå",
    "solid_gray": "Ensfarvet grå",
    "solid_yellow": "Ensfarvet gul",
    "solid_green": "Ensfarvet grøn",
    "classic": "Klassisk / Impact",
    "modern": "Moderne",
    "rounded": "Afrundet",
    "condensed": "Smal / Sport",
    "serif": "Elegant",
    "mono": "Skrivemaskine",
    "script": "Håndskrift",
    "tech": "Teknisk",
    "textColor": "Tekstfarve",
    "colorAuto": "Automatisk",
    "colorChoose": "Vælg farve",
    "colorHex": "HEX-farve",
    "colorWhite": "Hvid",
    "colorBlack": "Sort",
    "colorRed": "Rød",
    "colorBlue": "Blå",
    "colorGreen": "Grøn",
    "colorYellow": "Gul",
    "colorPurple": "Lilla",
    "colorOrange": "Orange",
    "colorInvalid": "Indtast en HEX-farve med seks cifre, f.eks. #FF8800."
  },
  "en": {
    "language": "Language",
    "auto": "Automatic (Home Assistant)",
    "defaultName": "YOUR NAME",
    "invalid": "Invalid card configuration",
    "edit": "Edit nameplate",
    "title": "Nameplate",
    "name": "Name",
    "placeholder": "Your name",
    "localHint": "Saved locally in this browser. Default letter spacing and font are set in the card editor.",
    "reset": "Reset",
    "cancel": "Cancel",
    "save": "Save",
    "unnamed": "no name",
    "saveError": "Could not save locally. Changes apply until the page is reloaded.",
    "nameLabel": "Name on the plate",
    "spacing": "Letter spacing",
    "tight": "Tight",
    "wide": "Wide",
    "font": "Font",
    "chooseFont": "Choose a font",
    "id": "Card ID",
    "showSettings": "Show settings button on the plate",
    "idHint": "Use a unique card ID for each plate. Locally saved names and designs take precedence; reset them using the plate menu.",
    "crystal": "Crystal plates",
    "plate": "License plates",
    "solid": "Solid-color plates",
    "crystal_red": "Red crystal",
    "crystal_blue": "Blue crystal",
    "crystal_gray": "Gray crystal",
    "crystal_yellow": "Yellow crystal",
    "crystal_green": "Green crystal",
    "plate_white": "White license plate",
    "plate_yellow": "Yellow license plate",
    "solid_red": "Solid red",
    "solid_blue": "Solid blue",
    "solid_gray": "Solid gray",
    "solid_yellow": "Solid yellow",
    "solid_green": "Solid green",
    "classic": "Classic / Impact",
    "modern": "Modern",
    "rounded": "Rounded",
    "condensed": "Condensed / Sport",
    "serif": "Elegant",
    "mono": "Typewriter",
    "script": "Handwriting",
    "tech": "Technical",
    "textColor": "Text color",
    "colorAuto": "Automatic",
    "colorChoose": "Choose color",
    "colorHex": "HEX color",
    "colorWhite": "White",
    "colorBlack": "Black",
    "colorRed": "Red",
    "colorBlue": "Blue",
    "colorGreen": "Green",
    "colorYellow": "Yellow",
    "colorPurple": "Purple",
    "colorOrange": "Orange",
    "colorInvalid": "Enter a six-digit HEX color, e.g. #FF8800."
  },
  "nb": {
    "language": "Språk",
    "auto": "Automatisk (Home Assistant)",
    "defaultName": "DITT NAVN",
    "invalid": "Ugyldig kortkonfigurasjon",
    "edit": "Rediger navneskilt",
    "title": "Navneskilt",
    "name": "Navn",
    "placeholder": "Ditt navn",
    "localHint": "Lagres lokalt i denne nettleseren. Standardverdier for bokstavavstand og skrifttype angis i kortredigeringen.",
    "reset": "Tilbakestill",
    "cancel": "Avbryt",
    "save": "Lagre",
    "unnamed": "uten navn",
    "saveError": "Kunne ikke lagre lokalt. Endringene gjelder til siden lastes inn på nytt.",
    "nameLabel": "Navn på skiltet",
    "spacing": "Bokstavavstand",
    "tight": "Tett",
    "wide": "Bred",
    "font": "Skrifttype",
    "chooseFont": "Velg skrifttype",
    "id": "Kort-ID",
    "showSettings": "Vis innstillingsknapp på skiltet",
    "idHint": "Kort-ID må være unik for hvert skilt. Lokalt lagrede navn og varianter har forrang; tilbakestill dem i skiltets meny.",
    "crystal": "Krystallskilt",
    "plate": "Registreringsskilt",
    "solid": "Ensfargede skilt",
    "crystal_red": "Rød krystall",
    "crystal_blue": "Blå krystall",
    "crystal_gray": "Grå krystall",
    "crystal_yellow": "Gul krystall",
    "crystal_green": "Grønn krystall",
    "plate_white": "Hvitt registreringsskilt",
    "plate_yellow": "Gult registreringsskilt",
    "solid_red": "Ensfarget rød",
    "solid_blue": "Ensfarget blå",
    "solid_gray": "Ensfarget grå",
    "solid_yellow": "Ensfarget gul",
    "solid_green": "Ensfarget grønn",
    "classic": "Klassisk / Impact",
    "modern": "Moderne",
    "rounded": "Avrundet",
    "condensed": "Smal / Sport",
    "serif": "Elegant",
    "mono": "Skrivemaskin",
    "script": "Håndskrift",
    "tech": "Teknisk",
    "textColor": "Tekstfarge",
    "colorAuto": "Automatisk",
    "colorChoose": "Velg farge",
    "colorHex": "HEX-farge",
    "colorWhite": "Hvit",
    "colorBlack": "Svart",
    "colorRed": "Rød",
    "colorBlue": "Blå",
    "colorGreen": "Grønn",
    "colorYellow": "Gul",
    "colorPurple": "Lilla",
    "colorOrange": "Oransje",
    "colorInvalid": "Angi en HEX-farge med seks sifre, f.eks. #FF8800."
  },
  "sv": {
    "language": "Språk",
    "auto": "Automatiskt (Home Assistant)",
    "defaultName": "DITT NAMN",
    "invalid": "Ogiltig kortkonfiguration",
    "edit": "Redigera namnskylt",
    "title": "Namnskylt",
    "name": "Namn",
    "placeholder": "Ditt namn",
    "localHint": "Sparas lokalt i den här webbläsaren. Standardvärden för teckenavstånd och typsnitt anges i kortredigeraren.",
    "reset": "Återställ",
    "cancel": "Avbryt",
    "save": "Spara",
    "unnamed": "utan namn",
    "saveError": "Kunde inte spara lokalt. Ändringarna gäller tills sidan laddas om.",
    "nameLabel": "Namn på skylten",
    "spacing": "Teckenavstånd",
    "tight": "Tätt",
    "wide": "Brett",
    "font": "Typsnitt",
    "chooseFont": "Välj typsnitt",
    "id": "Kort-ID",
    "showSettings": "Visa inställningsknapp på skylten",
    "idHint": "Kort-ID måste vara unikt för varje skylt. Lokalt sparade namn och varianter har företräde; återställ dem via skyltens meny.",
    "crystal": "Kristallskyltar",
    "plate": "Registreringsskyltar",
    "solid": "Enfärgade skyltar",
    "crystal_red": "Röd kristall",
    "crystal_blue": "Blå kristall",
    "crystal_gray": "Grå kristall",
    "crystal_yellow": "Gul kristall",
    "crystal_green": "Grön kristall",
    "plate_white": "Vit registreringsskylt",
    "plate_yellow": "Gul registreringsskylt",
    "solid_red": "Enfärgad röd",
    "solid_blue": "Enfärgad blå",
    "solid_gray": "Enfärgad grå",
    "solid_yellow": "Enfärgad gul",
    "solid_green": "Enfärgad grön",
    "classic": "Klassisk / Impact",
    "modern": "Modern",
    "rounded": "Rundad",
    "condensed": "Smal / Sport",
    "serif": "Elegant",
    "mono": "Skrivmaskin",
    "script": "Handstil",
    "tech": "Teknisk",
    "textColor": "Textfärg",
    "colorAuto": "Automatisk",
    "colorChoose": "Välj färg",
    "colorHex": "HEX-färg",
    "colorWhite": "Vit",
    "colorBlack": "Svart",
    "colorRed": "Röd",
    "colorBlue": "Blå",
    "colorGreen": "Grön",
    "colorYellow": "Gul",
    "colorPurple": "Lila",
    "colorOrange": "Orange",
    "colorInvalid": "Ange en HEX-färg med sex siffror, t.ex. #FF8800."
  },
  "de": {
    "language": "Sprache",
    "auto": "Automatisch (Home Assistant)",
    "defaultName": "DEIN NAME",
    "invalid": "Ungültige Kartenkonfiguration",
    "edit": "Namensschild bearbeiten",
    "title": "Namensschild",
    "name": "Name",
    "placeholder": "Dein Name",
    "localHint": "Wird lokal in diesem Browser gespeichert. Standardwerte für Zeichenabstand und Schriftart werden im Karteneditor festgelegt.",
    "reset": "Zurücksetzen",
    "cancel": "Abbrechen",
    "save": "Speichern",
    "unnamed": "ohne Namen",
    "saveError": "Lokales Speichern fehlgeschlagen. Die Änderungen gelten bis zum Neuladen der Seite.",
    "nameLabel": "Name auf dem Schild",
    "spacing": "Zeichenabstand",
    "tight": "Eng",
    "wide": "Weit",
    "font": "Schriftart",
    "chooseFont": "Schriftart wählen",
    "id": "Karten-ID",
    "showSettings": "Einstellungsschaltfläche auf dem Schild anzeigen",
    "idHint": "Für jedes Schild eine eindeutige Karten-ID verwenden. Lokal gespeicherte Namen und Designs haben Vorrang; über das Schildmenü zurücksetzen.",
    "crystal": "Kristallschilder",
    "plate": "Kfz-Kennzeichen",
    "solid": "Einfarbige Schilder",
    "crystal_red": "Roter Kristall",
    "crystal_blue": "Blauer Kristall",
    "crystal_gray": "Grauer Kristall",
    "crystal_yellow": "Gelber Kristall",
    "crystal_green": "Grüner Kristall",
    "plate_white": "Weißes Kennzeichen",
    "plate_yellow": "Gelbes Kennzeichen",
    "solid_red": "Einfarbig rot",
    "solid_blue": "Einfarbig blau",
    "solid_gray": "Einfarbig grau",
    "solid_yellow": "Einfarbig gelb",
    "solid_green": "Einfarbig grün",
    "classic": "Klassisch / Impact",
    "modern": "Modern",
    "rounded": "Abgerundet",
    "condensed": "Schmal / Sport",
    "serif": "Elegant",
    "mono": "Schreibmaschine",
    "script": "Handschrift",
    "tech": "Technisch",
    "textColor": "Textfarbe",
    "colorAuto": "Automatisch",
    "colorChoose": "Farbe auswählen",
    "colorHex": "HEX-Farbe",
    "colorWhite": "Weiß",
    "colorBlack": "Schwarz",
    "colorRed": "Rot",
    "colorBlue": "Blau",
    "colorGreen": "Grün",
    "colorYellow": "Gelb",
    "colorPurple": "Violett",
    "colorOrange": "Orange",
    "colorInvalid": "Gib einen sechsstelligen HEX-Farbwert ein, z. B. #FF8800."
  }
};
  const LANGUAGES = {en:'English',da:'Dansk',nb:'Norsk (bokmål)',sv:'Svenska',de:'Deutsch'};
  const languageKey = value => {
    const k=String(value??'auto').toLowerCase().split(/[-_]/)[0];
    if(k==='no'||k==='nn') return 'nb';
    return Object.hasOwn(I18N,k)?k:'auto';
  };
  const resolveLanguage = (value,hass) => {
    const k=languageKey(value);
    if(k!=='auto') return k;
    const ha=languageKey(hass?.locale?.language || hass?.language);
    if(ha!=='auto') return ha;
    if(hass?.locale?.language || hass?.language) return 'en';
    const browser=languageKey(typeof navigator!=='undefined'?navigator.language:'en');
    return browser==='auto'?'en':browser;
  };
  const strings = (value,hass) => I18N[resolveLanguage(value,hass)];
  const languageOptions = t => `<option value="auto">${t.auto}</option>${Object.entries(LANGUAGES).map(([k,label])=>`<option value="${k}">${label}</option>`).join('')}`;


  const VARIANT_GROUPS = [
    {
      key: 'crystal',
      items: [
        ['crystal_red',   {file: 'red.webp'}],
        ['crystal_blue',  {file: 'blue.webp'}],
        ['crystal_gray',  {file: 'gray.webp'}],
        ['crystal_yellow',{file: 'yellow.webp'}],
        ['crystal_green', {file: 'green.webp'}],
      ]
    },
    {
      key: 'plate',
      items: [
        ['plate_white', {file: 'plate_white.webp'}],
        ['plate_yellow',{file: 'plate_yellow.webp'}],
      ]
    },
    {
      key: 'solid',
      items: [
        ['solid_red',   {file: 'solid_red.webp'}],
        ['solid_blue',  {file: 'solid_blue.webp'}],
        ['solid_gray',  {file: 'solid_gray.webp'}],
        ['solid_yellow',{file: 'solid_yellow.webp'}],
        ['solid_green', {file: 'solid_green.webp'}],
      ]
    }
  ];

  const VARIANTS = Object.fromEntries(VARIANT_GROUPS.flatMap(group => group.items));
  const ALIASES = {
    'bus_red':'crystal_red',
    'bus_blue':'crystal_blue',
    'bus_gray':'crystal_gray',
    'bus_yellow':'crystal_yellow',
    'bus_green':'crystal_green',

    'rød':'crystal_red', 'red':'crystal_red',
    'blå':'crystal_blue', 'blue':'crystal_blue',
    'grå':'crystal_gray', 'gray':'crystal_gray', 'grey':'crystal_gray',
    'gul':'crystal_yellow', 'yellow':'crystal_yellow',
    'grøn':'crystal_green', 'green':'crystal_green',
    'normal':'plate_white', 'nummerplade':'plate_white', 'normal nummerplade':'plate_white', 'plate_white':'plate_white',
    'gul nummerplade':'plate_yellow', 'plate_yellow':'plate_yellow',
    'solid_red':'solid_red', 'solid_blue':'solid_blue', 'solid_gray':'solid_gray', 'solid_yellow':'solid_yellow', 'solid_green':'solid_green'
  };

  const fonts = {
    classic: {family:"Impact,'Arial Black','Arial Narrow',system-ui,sans-serif",weight:900,style:'normal'},
    modern: {family:"Arial,Helvetica,'Liberation Sans',sans-serif",weight:700,style:'normal'},
    rounded: {family:"'Arial Rounded MT Bold','Trebuchet MS','DejaVu Sans',sans-serif",weight:700,style:'normal'},
    condensed: {family:"'Arial Narrow','Roboto Condensed','Liberation Sans Narrow','DejaVu Sans Condensed',sans-serif",weight:800,style:'italic'},
    serif: {family:"Georgia,'Times New Roman','Liberation Serif',serif",weight:700,style:'normal'},
    mono: {family:"'Courier New',Courier,'Liberation Mono',monospace",weight:700,style:'normal'},
    script: {family:"'Segoe Script','Brush Script MT','URW Chancery L','Z003',cursive",weight:700,style:'italic'},
    tech: {family:"'Lucida Console',Consolas,'DejaVu Sans Mono',monospace",weight:400,style:'normal'}
  };

  const fontKey = v => Object.hasOwn(fonts,String(v??'')) ? String(v) : 'classic';
  const spacingOf = v => Math.max(0,Math.min(30,Number.isFinite(Number(v ?? 10))?Number(v ?? 10):10));
  const nameOf = v => Array.from(String(v??'').replace(/[\r\n]/g,' ')).slice(0,32).join('');
  const normalizeVariant = v => {
    const raw = String(v ?? '').trim();
    const key = raw.toLowerCase();
    if (Object.hasOwn(VARIANTS, raw)) return raw;
    if (Object.hasOwn(VARIANTS, key)) return key;
    return Object.hasOwn(ALIASES,key) ? ALIASES[key] : 'crystal_red';
  };
  // Numberplate artwork is embedded so there are no additional resources to install.
  const isLicense = v => ['plate_white','plate_yellow'].includes(normalizeVariant(v));
  const licenseArtwork = yellow => {
    const stars = Array.from({length:12},(_,i) => {
      const a = i * Math.PI / 6 - Math.PI / 2;
      const x = 48 + Math.cos(a)*25, y = 47 + Math.sin(a)*25;
      const points = Array.from({length:10},(_,j) => {
        const b = j*Math.PI/5-Math.PI/2, r = j%2 ? 2 : 4.7;
        return `${(x+Math.cos(b)*r).toFixed(2)},${(y+Math.sin(b)*r).toFixed(2)}`;
      }).join(' ');
      return `<polygon points="${points}" fill="#ffe36b"/>`;
    }).join('');
    const face = yellow ? '#fbd038' : '#f8f8f5';
    const rim = yellow ? '#222222' : '#b9222c';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 821 176">
      <rect x="1.5" y="1.5" width="818" height="173" rx="17" fill="#222222" stroke="#858585" stroke-width="2"/>
      <rect x="6" y="6" width="809" height="164" rx="12" fill="${rim}" stroke="${yellow?'#d8c061':'#d6a5a5'}" stroke-width="1.5"/>
      <rect x="12" y="12" width="797" height="152" rx="6" fill="${face}"/>
      <rect x="15" y="15" width="69" height="146" fill="#193e87"/>
      ${stars}
      <text x="49.5" y="137" fill="#ffffff" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="36" font-weight="700">DK</text>
    </svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };
  const LICENSE_ASSETS = {plate_white:licenseArtwork(false),plate_yellow:licenseArtwork(true)};
  // Original procedural crystal artwork. No third-party photos or remote assets.
  const crystalArtwork = (palette, seed) => {
    let state=seed;
    const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
    const points=Array.from({length:10},(_,row)=>Array.from({length:36},(_,col)=>[
      (col-1)*25+(rand()-.5)*18,(row-1)*25+(rand()-.5)*18
    ]));
    const facets=[];
    const draw=(pts)=>`<polygon points="${pts.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="${palette[Math.floor(rand()*palette.length)]}" stroke="#090d12" stroke-width="${(1+rand()*2.2).toFixed(1)}" stroke-linejoin="round"/>`;
    for(let row=0;row<9;row++)for(let col=0;col<35;col++){
      const a=points[row][col],b=points[row][col+1],c=points[row+1][col],d=points[row+1][col+1];
      if(rand()>.5)facets.push(draw([a,b,d]),draw([a,d,c]));else facets.push(draw([a,b,c]),draw([b,d,c]));
    }
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 821 176"><defs><clipPath id="c"><rect x="9" y="9" width="803" height="158" rx="25"/></clipPath><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs><rect x="2" y="2" width="817" height="172" rx="31" fill="#101112" stroke="#757575" stroke-width="2"/><g clip-path="url(#c)"><rect width="821" height="176" fill="${palette[0]}"/>${facets.join('')}<rect width="821" height="176" fill="url(#g)"/></g><rect x="9" y="9" width="803" height="158" rx="25" fill="none" stroke="#fff" stroke-opacity=".2"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };
  const PATTERN_ASSETS = Object.fromEntries(Object.entries({
    crystal_red:['#431216','#76211c','#a32c21','#d14524','#f36b29','#ffad59','#1a1014'],
    crystal_blue:['#09283e','#104268','#16689c','#238dc8','#42c1ed','#a3e6fb','#0a1828'],
    crystal_gray:['#232629','#525659','#777b7e','#a2a4a4','#deded8','#f8f8ed','#111418'],
    crystal_yellow:['#3c260b','#754a13','#ae781a','#d2a321','#ffd352','#fff1ad','#19130d'],
    crystal_green:['#10352b','#185743','#247b58','#4d9d70','#88c49b','#d3eaca','#102019']
  }).map(([key,palette],i)=>[key,crystalArtwork(palette,8921+i*31)]));
  const SOLID_ASSETS = {"solid_red":"data:image/webp;base64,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","solid_blue":"data:image/webp;base64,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","solid_gray":"data:image/webp;base64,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","solid_yellow":"data:image/webp;base64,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","solid_green":"data:image/webp;base64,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"};
  const asset = v => {const k=normalizeVariant(v);return LICENSE_ASSETS[k] || PATTERN_ASSETS[k] || SOLID_ASSETS[k];};
  const labelOf = (v,t) => t[normalizeVariant(v)];

  const renderVariantGroups = t => VARIANT_GROUPS.map(group => `
    <div class="variant-group">
      <div class="group-title">${t[group.key]}</div>
      <div class="variants" role="group" aria-label="${t[group.key]}">
        ${group.items.map(([key,meta]) => `
          <button type="button" class="swatch" data-variant="${key}" aria-label="${t[key]}" aria-pressed="false">
            <img src="${asset(key)}" alt="">
            <span>${t[key]}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  const fontChoices = t => Object.entries(fonts).map(([key,f])=>`<button type="button" class="font-option" data-font="${key}" aria-pressed="false"><span class="font-sample" style="font-family:${f.family};font-weight:${f.weight};font-style:${f.style}">Aa Bb</span><span class="font-label">${t[key]}</span></button>`).join('');

  const COLOR_PRESETS = [['#ffffff','colorWhite'],['#151515','colorBlack'],['#f44336','colorRed'],['#2196f3','colorBlue'],['#4caf50','colorGreen'],['#ffda44','colorYellow'],['#b678ee','colorPurple'],['#ff8800','colorOrange']];
  const colorOf = v => {
    const s=String(v??'auto').trim().toLowerCase();
    if(/^#[0-9a-f]{6}$/.test(s)) return s;
    if(/^#[0-9a-f]{3}$/.test(s)) return '#'+s.slice(1).split('').map(x=>x+x).join('');
    return 'auto';
  };
  const actualColor = (value,variant) => colorOf(value)==='auto' ? (isLicense(variant)?'#151515':'#fffdf5') : colorOf(value);
  const contrastStroke = hex => {
    const channels=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
    return .2126*channels[0]+.7152*channels[1]+.0722*channels[2] < .179 ? '#ffffff' : '#101010';
  };
  const colorControls = t => `<div class="color-box">
    <div class="field-title">${t.textColor}</div>
    <div class="color-options" role="group" aria-label="${t.textColor}">
      <button type="button" class="color-auto" data-color="auto" aria-pressed="false">${t.colorAuto}</button>
      ${COLOR_PRESETS.map(([hex,key])=>`<button type="button" class="color-chip" data-color="${hex}" style="--chip:${hex}" aria-label="${t[key]}" title="${t[key]}" aria-pressed="false"></button>`).join('')}
    </div>
    <div class="color-fields"><label>${t.colorChoose}<input class="color-picker" type="color" value="#ffffff"></label><label>${t.colorHex}<input class="color-hex" type="text" maxlength="7" placeholder="#FFFFFF" autocomplete="off" spellcheck="false"></label></div>
  </div>`;

  const sharedCSS = `
    .color-box{display:grid;gap:10px;padding:12px;border:1px solid #8294ad30;border-radius:12px;background:#8294ad0b}
    .color-options{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
    .color-options button{height:30px;border:1px solid #8294ad60;border-radius:8px;flex-shrink:0}
    .color-auto{padding:0 10px;background:transparent;font-size:12px}
    .color-chip{width:30px;background:var(--chip);position:relative}
    .color-options button[aria-pressed=true]{outline:2px solid #efb96b;outline-offset:2px}
    .color-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end}
    .color-fields input[type=color]{height:40px;width:100%;border:1px solid #8294ad55;border-radius:9px;padding:4px;background:var(--card-background-color,#252525);cursor:pointer}
    .color-fields .color-hex{font-family:monospace;text-transform:uppercase}

    :host{display:block;color:var(--primary-text-color,#eee);font-family:var(--primary-font-family,system-ui,sans-serif)}
    *{box-sizing:border-box}
    button,input,select{font:inherit}
    button{cursor:pointer;color:inherit}
    button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #efb96b;outline-offset:3px}
    .variant-group{display:grid;gap:8px}
    .group-title{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--secondary-text-color,#b9b9b9)}
    .variants{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}
    .variants.two-col{grid-template-columns:repeat(2,minmax(0,1fr))}
    .swatch{background:transparent;border:1px solid #8294ad30;border-radius:10px;padding:4px;display:grid;gap:4px;justify-items:center;align-content:start;min-width:0;font-size:11px;text-align:center}
    .swatch img{width:100%;aspect-ratio:821/176;object-fit:fill;display:block;border-radius:7px}
    .swatch[aria-pressed=true]{border-color:#efb96b;box-shadow:0 0 0 1px #efb96b;color:#efb96b;background:#efb96b0d}
    label{display:grid;gap:6px;font-size:13px;font-weight:600}
    input[type=text],select{background:var(--card-background-color,#252525);color:inherit;border:1px solid #8294ad55;border-radius:9px;padding:10px;width:100%;min-width:0}
    .check{display:flex;align-items:center;font-weight:400}.check input{accent-color:#efb96b}
    .field-title{font-size:13px;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:8px}
    .field-title output{color:#efb96b;font-variant-numeric:tabular-nums;font-weight:700}
    .spacing-box{background:#8294ad0b;border:1px solid #8294ad24;border-radius:12px;padding:12px;display:grid;gap:9px}
    .spacing-box input[type=range]{width:100%;margin:0;accent-color:#efb96b;cursor:pointer}
    .range-labels{display:flex;justify-content:space-between;color:var(--secondary-text-color,#aaa);font-size:11px}
    .fonts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .font-option{background:#8294ad0b;border:1px solid #8294ad30;border-radius:10px;padding:8px;display:grid;gap:4px;text-align:center;min-width:0}
    .font-sample{font-size:24px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .font-label{font-size:11px;color:var(--secondary-text-color,#aaa)}
    .font-option[aria-pressed=true]{border-color:#efb96b;box-shadow:0 0 0 1px #efb96b;background:#efb96b12}
    .font-option[aria-pressed=true] .font-label{color:#efb96b}
  `;

  class Nameplate extends HTMLElement {
    constructor(){ super(); this.attachShadow({mode:'open'}); this._open = false; }
    static getStubConfig(hass){ return {name:strings('auto',hass).defaultName,variant:'crystal_red',id:`nameplate-${Math.random().toString(36).slice(2,10)}`,show_settings:true,letter_spacing:10,font:'classic',language:'auto',text_color:'auto'}; }
    static getConfigElement(){ return document.createElement(EDITOR); }
    getCardSize(){ return 2; }
    getGridOptions(){ return {columns:12,rows:'auto',min_columns:3}; }
    set hass(hass){
      this._hass = hass;
      if(this._config && this._lang !== resolveLanguage(this._config.language,hass)){
        const wasOpen=this._open;
        this._render();
        if(wasOpen){this._els.panel.hidden=false;this._els.input.value=this._draft.name;this._els.gear?.setAttribute('aria-expanded','true');}
      }
    }
    setConfig(config){
      if(!config || typeof config !== 'object') throw new Error(strings(config?.language,this._hass).invalid);
      const c = {
        name: nameOf(config.name ?? strings(config.language,this._hass).defaultName),
        variant: normalizeVariant(config.variant),
        id: String(config.id || 'navneskilt'),
        show_settings: config.show_settings !== false,
        letter_spacing: spacingOf(config.letter_spacing),
        font: fontKey(config.font),
        language: languageKey(config.language),
        text_color: colorOf(config.text_color)
      };
      if(this._config && JSON.stringify(c) === JSON.stringify(this._config)) return;
      this._config = c;
      this._key = `lb-nameplate-studio:v1:${c.id}`;
      this._open = false;
      this._load();
      this._render();
    }
    _load(){
      this._saved = {name:this._config.name, variant:this._config.variant};
      try {
        const raw = localStorage.getItem(this._key) || localStorage.getItem(this._key.replace(':v1:',':'));
        const v = JSON.parse(raw || 'null');
        if(v && typeof v.name === 'string' && typeof v.variant === 'string') this._saved = {name:nameOf(v.name), variant:normalizeVariant(v.variant)};
      } catch(_) {}
      this._draft = {...this._saved};
    }
    _applyConfigAppearance(){
      const f = fonts[this._config.font];
      this.style.setProperty('--lb-nameplate-spacing', `${this._config.letter_spacing}px`);
      this.style.setProperty('--lb-nameplate-font', f.family);
      this.style.setProperty('--lb-nameplate-weight', String(f.weight));
      this.style.setProperty('--lb-nameplate-style', f.style);
    }
    _render(){
      const r = this.shadowRoot;
      this._applyConfigAppearance();
      this._lang=resolveLanguage(this._config.language,this._hass);
      const t=I18N[this._lang];
      r.innerHTML = `<style>${sharedCSS}
        ha-card{background:transparent!important;border:0!important;box-shadow:none!important;overflow:visible;padding:0;display:block}
        .wrap{position:relative;width:100%;container-type:inline-size}
        .plate{position:relative;width:100%;aspect-ratio:821/176;overflow:hidden}
        .plate[data-license="true"] text{fill:#151515;stroke:none;filter:none}
        .plate img,.plate svg{position:absolute;inset:0;width:100%;height:100%;display:block}
        .plate svg{pointer-events:none;overflow:hidden}
        .plate text{font-family:var(--lb-nameplate-font,Impact,'Arial Black','Arial Narrow',system-ui,sans-serif);font-weight:var(--lb-nameplate-weight,900);font-style:var(--lb-nameplate-style,normal);letter-spacing:var(--lb-nameplate-spacing,10px);fill:#fffdf5;stroke:#101010;stroke-width:7;stroke-linejoin:round;paint-order:stroke fill;filter:drop-shadow(0 3px 2px #000b)}
        .gear{position:absolute;top:7px;right:7px;border-radius:9px;width:32px;height:32px;background:#141414c9;border:1px solid #ffffff50;display:grid;place-items:center;z-index:2;opacity:.8;padding:0}
        .gear:hover,.gear[aria-expanded=true]{opacity:1}
        .gear ha-icon{--mdc-icon-size:18px;color:white}
        .panel{margin-top:8px;background:var(--card-background-color,#242424);border:1px solid #8294ad36;border-radius:16px;padding:14px;display:grid;gap:14px}
        .panel[hidden]{display:none}
        .top{display:flex;justify-content:space-between;align-items:center;gap:8px}
        .top strong{font-size:15px}
        .hint{font-size:11px;color:var(--secondary-text-color,#aaa);line-height:1.4}
        .actions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap}
        .actions button{border:1px solid #8294ad40;border-radius:9px;padding:8px 11px;background:#8294ad13;font-size:12px}
        .actions .save{background:#efb96b;color:#211b13;border-color:#efb96b;font-weight:700}
        .actions .reset{margin-right:auto}
        .message{font-size:12px;color:#efb96b}.message:empty{display:none}
        @container(max-width:520px){.variants{grid-template-columns:repeat(3,minmax(0,1fr))}.fonts{grid-template-columns:1fr 1fr}}
        @container(max-width:340px){.variants{grid-template-columns:repeat(2,minmax(0,1fr))}.fonts{grid-template-columns:1fr}.gear{width:27px;height:27px;top:5px;right:5px}}
      </style>
      <ha-card>
        <div class="wrap">
          <div class="plate">
            <img class="bg" alt="">
            <svg viewBox="0 0 821 176" aria-hidden="true"><text x="410.5" y="88" dominant-baseline="central" text-anchor="middle" font-size="118"></text></svg>
          </div>
          ${this._config.show_settings?`<button class="gear" type="button" aria-label="${t.edit}" title="${t.edit}" aria-expanded="false"><ha-icon icon="mdi:cog"></ha-icon></button>`:''}
          <section class="panel" hidden>
            <div class="top"><strong>${t.title}</strong><span class="hint">LB NAMEPLATE STUDIO</span></div>
            <label>${t.name}<input class="name" type="text" maxlength="32" autocomplete="off" placeholder="${t.placeholder}"></label>
            ${renderVariantGroups(t)}
            <div class="hint">${t.localHint}</div>
            <div class="actions"><button class="reset" type="button">${t.reset}</button><button class="cancel" type="button">${t.cancel}</button><button class="save" type="button">${t.save}</button></div>
            <div class="message" role="status"></div>
          </section>
        </div>
      </ha-card>`;
      const q = s => r.querySelector(s);
      this._els = {bg:q('.bg'),text:q('svg text'),plate:q('.plate'),gear:q('.gear'),panel:q('.panel'),input:q('.name'),message:q('.message')};
      this._els.gear?.addEventListener('click',()=>this._open ? this._close() : this._edit());
      this._els.input?.addEventListener('input',e=>{ this._draft.name = nameOf(e.target.value); this._preview(); });
      this._els.input?.addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault(); this._save();} else if(e.key==='Escape'){e.preventDefault(); this._close();} });
      r.querySelectorAll('.swatch').forEach(b=>b.addEventListener('click',()=>{ this._draft.variant = normalizeVariant(b.dataset.variant); this._preview(); }));
      q('.save')?.addEventListener('click',()=>this._save());
      q('.cancel')?.addEventListener('click',()=>this._close());
      q('.reset')?.addEventListener('click',()=>{ this._draft = {name:this._config.name, variant:this._config.variant}; if(this._els.input) this._els.input.value = this._draft.name; this._preview(); });
      this._preview();
    }
    connectedCallback(){ if(this._els){ this._preview(); requestAnimationFrame(()=>this._fit()); } }
    _fit(){
      const t = this._els?.text; if(!t) return;
      t.removeAttribute('textLength');
      t.removeAttribute('lengthAdjust');
      try {
        const width = t.getComputedTextLength();
        const max = isLicense(this._draft.variant) ? 690 : 700;
        if(width > max){ t.setAttribute('textLength',String(max)); t.setAttribute('lengthAdjust','spacingAndGlyphs'); }
      } catch(_) {}
    }
    _preview(){
      if(!this._els) return;
      const d = this._draft;
      const {bg,text,plate} = this._els;
      const license = isLicense(d.variant);
      plate.dataset.license = String(license);
      text.ownerSVGElement.setAttribute('viewBox','0 0 821 176');
      text.setAttribute('x',license?'445':'410.5');
      text.setAttribute('y','88');
      text.setAttribute('font-size',license?'120':'118');
      const src = asset(d.variant);
      if(bg.getAttribute('src') !== src) bg.setAttribute('src', src);
      const t=I18N[this._lang];
      bg.alt = `${t.title}: ${d.name || t.unnamed} (${labelOf(d.variant,t)})`;
      text.textContent = d.name;
      const color=actualColor(this._config.text_color,d.variant);
      text.style.fill=color;
      text.style.stroke=license?'none':(this._config.text_color==='auto'?'#101010':contrastStroke(color));
      plate.setAttribute('aria-label', bg.alt);
      this._fit();
      requestAnimationFrame(()=>this._fit());
      this.shadowRoot.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-pressed', String(normalizeVariant(b.dataset.variant) === d.variant)));
    }
    _edit(){
      this._open = true;
      this._draft = {...this._saved};
      if(this._els.input) this._els.input.value = this._draft.name;
      this._els.panel.hidden = false;
      this._els.gear?.setAttribute('aria-expanded','true');
      this._els.message.textContent = '';
      this._preview();
      this._els.input?.focus();
    }
    _close(){
      this._open = false;
      this._draft = {...this._saved};
      this._els.panel.hidden = true;
      this._els.gear?.setAttribute('aria-expanded','false');
      this._preview();
    }
    _save(){
      try {
        if(this._draft.name === this._config.name && this._draft.variant === this._config.variant) {localStorage.removeItem(this._key);localStorage.removeItem(this._key.replace(':v1:',':'));}
        else localStorage.setItem(this._key, JSON.stringify(this._draft));
      } catch(_) {
        this._els.message.textContent = I18N[this._lang].saveError;
        this._saved = {...this._draft};
        return;
      }
      this._saved = {...this._draft};
      this._close();
    }
  }

  class Editor extends HTMLElement {
    constructor(){ super(); this.attachShadow({mode:'open'}); }
    set hass(hass){ this._hass=hass; if(this._config && this._lang!==resolveLanguage(this._config.language,hass)){this._render();this._sync();} }
    setConfig(c){ this._config = {...c, variant:normalizeVariant(c.variant)}; if(!this._ready || this._lang!==resolveLanguage(c.language,this._hass)) this._render(); this._sync(); }
    _render(){
      this._lang=resolveLanguage(this._config.language,this._hass);
      const t=I18N[this._lang];
      this.shadowRoot.innerHTML = `<style>${sharedCSS}:host{padding:10px 0}.editor{display:grid;gap:14px}.hint{font-size:12px;color:var(--secondary-text-color,#aaa)}</style>
      <div class="editor">
        <label>${t.language}<select class="language">${languageOptions(t)}</select></label>
        <label>${t.nameLabel}<input class="name" type="text" maxlength="32"></label>
        ${renderVariantGroups(t)}
        ${colorControls(t)}
        <div class="spacing-box">
          <label class="field-title" for="lb-spacing">${t.spacing} <output class="spacing-value" for="lb-spacing">10 px</output></label>
          <input id="lb-spacing" class="spacing" type="range" min="0" max="30" step="0.5" value="10" aria-label="${t.spacing}">
          <div class="range-labels"><span>${t.tight} · 0</span><span>30 · ${t.wide}</span></div>
        </div>
        <div>
          <div class="field-title" style="margin-bottom:8px">${t.font}</div>
          <div class="fonts" role="group" aria-label="${t.chooseFont}">${fontChoices(t)}</div>
        </div>
        <label>${t.id}<input class="id" type="text"></label>
        <label class="check"><input class="settings" type="checkbox">${t.showSettings}</label>
        <div class="hint">${t.idHint}</div>
      </div>`;
      const r = this.shadowRoot;
      r.querySelector('.language').addEventListener('change',e=>this._change('language',languageKey(e.target.value)));
      r.querySelector('.name').addEventListener('input',e=>this._change('name',nameOf(e.target.value)));
      r.querySelector('.id').addEventListener('change',e=>this._change('id',e.target.value.trim() || 'navneskilt'));
      r.querySelector('.settings').addEventListener('change',e=>this._change('show_settings',e.target.checked));
      r.querySelector('.spacing').addEventListener('input',e=>this._change('letter_spacing',spacingOf(e.target.value)));
      r.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>this._change('text_color',colorOf(b.dataset.color))));
      r.querySelector('.color-picker').addEventListener('input',e=>this._change('text_color',colorOf(e.target.value)));
      const hex=r.querySelector('.color-hex');
      hex.addEventListener('input',()=>{hex.setCustomValidity('');if(/^#[0-9a-f]{6}$/i.test(hex.value))this._change('text_color',colorOf(hex.value));});
      const commitHex=()=>{const v=colorOf(hex.value);if(v==='auto' && hex.value.trim()!==''){hex.setCustomValidity(I18N[this._lang].colorInvalid);hex.reportValidity();return;}hex.setCustomValidity('');this._change('text_color',v);};
      hex.addEventListener('change',commitHex);
      hex.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitHex();}});
      r.querySelectorAll('.font-option').forEach(b=>b.addEventListener('click',()=>this._change('font',b.dataset.font)));
      r.querySelectorAll('.swatch').forEach(b=>b.addEventListener('click',()=>this._change('variant',normalizeVariant(b.dataset.variant))));
      this._ready = true;
    }
    _sync(){
      const r = this.shadowRoot, c = this._config;
      const n = r.querySelector('.name'), i = r.querySelector('.id');
      r.querySelector('.language').value=languageKey(c.language);
      const selected=colorOf(c.text_color), color=actualColor(selected,c.variant);
      r.querySelector('.color-picker').value=color;
      const hex=r.querySelector('.color-hex');
      hex.setCustomValidity('');
      hex.value=selected==='auto'?'':selected.toUpperCase();
      r.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===selected)));
      const defaultName=I18N[this._lang].defaultName;
      if(n.value !== String(c.name ?? defaultName)) n.value = c.name ?? defaultName;
      if(i.value !== String(c.id ?? 'navneskilt')) i.value = c.id ?? 'navneskilt';
      r.querySelector('.settings').checked = c.show_settings !== false;
      const spacing = spacingOf(c.letter_spacing);
      const slider = r.querySelector('.spacing');
      if(Number(slider.value) !== spacing) slider.value = String(spacing);
      r.querySelector('.spacing-value').textContent = `${spacing.toLocaleString(this._lang)} px`;
      r.querySelectorAll('.font-option').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.font === fontKey(c.font))));
      r.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-pressed', String(normalizeVariant(b.dataset.variant) === normalizeVariant(c.variant))));
    }
    _change(k,v){
      // A language switch must never translate the user's existing plate text.
      const previousName=this._config.name ?? I18N[this._lang].defaultName;
      this._config = {...this._config, [k]:v};
      if(k==='language'){
        if(this._config.name==null) this._config.name=previousName;
        this._render();
      }
      this._sync();
      this.dispatchEvent(new CustomEvent('config-changed', {detail:{config:{...this._config}}, bubbles:true, composed:true}));
    }
  }

  if(!customElements.get(EDITOR)) customElements.define(EDITOR, Editor);
  if(!customElements.get(TAG)) customElements.define(TAG, Nameplate);
  console.info(`LB Nameplate Studio v${VERSION}`);
  window.customCards = window.customCards || [];
  if(!window.customCards.some(c => c.type === TAG)) {
    window.customCards.push({
      type: TAG,
      name: 'LB Nameplate Studio',
      description: 'Personalized nameplates with 12 designs, 8 fonts, adjustable letter spacing, text color and five languages',
      preview: true
    });
  }
})();
