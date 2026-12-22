// Language switch for the KIWI landing page. Arabic text is written in
// index.html; English comes from the table below.
(function () {
  const en = {
    title: 'KIWI PDF Reader: read, edit and convert PDFs in Arabic and English',
    description: 'KIWI for Windows: a free, light PDF reader in Arabic and English. Coming next: KIWI Pro, with highlights, notes and 35 tools to edit, convert, sign and protect PDFs offline.',
    navTools: 'Tools',
    navFeatures: 'Reading',
    navEditions: 'Editions',
    navInstall: 'Install',
    navFaq: 'Questions',
    navBrand: 'Brand',
    eyebrow: 'KIWI Pro is coming · for Windows',
    heroTitle: 'Read, edit and convert PDFs in <mark class="hl">Arabic</mark> and English',
    heroLead: 'KIWI Pro is a complete PDF reader with 35 tools: edit text, sign, merge, convert to and from Word, Excel and PowerPoint, protect, and read scanned pages. It all runs on your own computer, offline, and every tool saves its result as a new file.',
    ctaDownload: 'Download Lite for free',
    ctaTools: 'See the Pro tools',
    factTools: 'PDF tools',
    factAds: 'ads or accounts',
    factWin: 'Windows, 64-bit',
    noteHead: 'Merged · 3 files',
    noteBody: 'The full book is ready, and your original files are unchanged.',
    mq1: 'Edit Arabic text',
    mq2: '35 tools',
    mq3: 'To and from Word',
    mq4: 'Highlights and notes',
    mq5: 'Works offline',
    mq6: 'Your files stay with you',
    k1: '01 · Tools',
    toTitle: '35 tools in KIWI Pro',
    toSub: 'Press the Tools button or Ctrl+T and pick what you need. Your original file does not change, and the result is a new file that you save where you like.',
    shT: 'Edit Arabic text in place',
    shD: 'Click a paragraph and type. KIWI picks up its direction, font, size and colour, and writes right to left as it should.',
    sh1: 'Change font, size, colour and alignment',
    sh2: 'Add pictures, shapes and your signature',
    sh3: 'Undo and redo freely before you save',
    gEdit: 'Edit and sign',
    t_edit: 'Edit text and pictures',
    d_edit: 'Change the words on the page itself, replace or delete pictures, and add text, shapes and pen strokes.',
    t_sign: 'Sign',
    d_sign: 'Draw your signature, type it or insert a picture of it, then place it where you want.',
    t_forms: 'Fill in forms',
    d_forms: 'Fill in form fields and choices, in Arabic too.',
    t_watermark: 'Watermark',
    d_watermark: 'Text or a picture across the pages you choose.',
    t_numbers: 'Page numbers',
    d_numbers: 'Wherever you want them on the page.',
    t_header: 'Header and footer',
    d_header: 'A title, date, number or the file name on every page.',
    gPages: 'Pages',
    t_merge: 'Merge files',
    d_merge: 'Several files or books in one, in the order you want.',
    t_organize: 'Organize pages',
    d_organize: 'Drag pages into order, rotate them and insert others.',
    t_split: 'Split',
    d_split: 'By number of pages, by ranges you set, or by the chapters in the contents.',
    t_delete: 'Delete pages',
    d_delete: 'Remove the ones you do not need.',
    t_extract: 'Extract pages',
    d_extract: 'Save chosen pages as a new file.',
    t_rotate: 'Rotate pages',
    d_rotate: 'All of them or some.',
    t_crop: 'Crop margins',
    d_crop: 'Hide wide margins for easier reading.',
    t_layout: 'Pages per sheet',
    d_layout: '2, 4, 6 or 9 pages on each sheet.',
    gFrom: 'Convert from PDF',
    t_word: 'To Word',
    d_word: 'An editable document with its paragraphs, tables and pictures.',
    t_excel: 'To Excel',
    d_excel: 'Take tables out into cells you can work with.',
    t_powerpoint: 'To PowerPoint',
    d_powerpoint: 'One slide per page: editable, or an exact picture.',
    t_images: 'To pictures',
    d_images: 'Every page as JPG or PNG, at up to 300 dpi.',
    t_text: 'To text',
    d_text: 'Just the words, in reading order.',
    t_pictures: 'Extract pictures',
    d_pictures: 'The pictures inside the file.',
    gTo: 'Convert to PDF',
    t_fromword: 'From Word',
    d_fromword: 'DOCX, and with Microsoft Office also DOC, RTF and ODT.',
    t_fromexcel: 'From Excel',
    d_fromexcel: 'XLSX and CSV, and with Microsoft Office also XLS and ODS.',
    t_frompowerpoint: 'From PowerPoint',
    d_frompowerpoint: 'PPTX, and with Microsoft Office also PPT and ODP.',
    t_fromimages: 'From pictures',
    d_fromimages: 'Collect photos or scans in one file.',
    t_fromhtml: 'From a saved web page',
    d_fromhtml: 'HTML files on your computer.',
    t_fromtext: 'From a text file',
    d_fromtext: 'Arabic or English text.',
    gSafe: 'Protect',
    t_protect: 'Password',
    d_protect: 'AES-256 encryption, with limits on printing, copying and editing.',
    t_unlock: 'Remove a password',
    d_unlock: 'For files whose password you know.',
    t_redact: 'Redact',
    d_redact: 'What you black out is really deleted from the new file, not just covered.',
    safeNote: 'No need to upload contracts or private papers to a website: every tool here runs on your computer.',
    gMore: 'Improve and check',
    t_compress: 'Make smaller',
    d_compress: 'A smaller file for email or storage.',
    t_ocr: 'Read scanned pages (OCR)',
    d_ocr: 'Make scanned pages searchable and copyable, in Arabic and English.',
    t_compare: 'Compare two files',
    d_compare: 'See which words and areas changed.',
    t_repair: 'Repair',
    d_repair: 'Rebuild a damaged file and keep what can still be read.',
    t_flatten: 'Flatten',
    d_flatten: 'Make forms and notes a fixed part of the page.',
    t_properties: 'Document properties',
    d_properties: 'Change the title and author, or clear them.',
    k2r: '02 · Reading and study',
    featTitle: 'And a comfortable reader for every day',
    featSub: 'For people who read long documents, and for students. Everything here is in Pro; see Editions for what each one includes.',
    f1t: 'Highlights and notes',
    f1d: 'Highlight in four colours, and add a note on text or anywhere on the page. Every note is numbered in a list in the sidebar.',
    f2t: 'Saved inside the file',
    f2d: 'KIWI saves highlights and notes as standard PDF annotations, so they also show up in Acrobat, Edge and Chrome.',
    f3t: 'Truly Arabic',
    f3d: 'A right-to-left Arabic interface and an English one, precise selection and copying of Arabic text, and two-page view for Arabic books from the right.',
    f4t: 'Comfortable reading',
    f4d: 'Two-page book view, full-screen reading mode, cream or night page colour, and light or dark themes.',
    f5t: 'Fast navigation',
    f5d: 'Tabs for several files, contents, page thumbnails and bookmarks, and every file reopens at the last page you read.',
    f6t: 'Your files stay with you',
    f6d: 'KIWI works offline, with no account and no ads, and never sends your files anywhere. Even text recognition and conversion happen on your computer.',
    f6b: 'Local',
    k2: '03 · Editions',
    edTitle: 'Choose the edition that suits you',
    edSub: 'More seeds, more features: Pro is the main edition; Reader and Lite are lighter. Lite is ready to download now.',
    eLite: 'Lite',
    eLiteFor: 'For opening and viewing PDFs as simply as possible.',
    priceFree: 'Free',
    eLite1: 'Viewing, zoom and page navigation',
    eLite2: 'Keyboard shortcuts',
    eAll: 'Arabic and English interface',
    getLite: 'Download for free',
    eReader: 'Reader',
    eReaderFor: 'For reading books and long documents every day.',
    priceSoon: 'Pricing to be announced',
    eReader1: 'Everything in Lite',
    eReader2: 'Copy text, clickable links, tabs',
    eReader3: 'Book view, reading mode, themes',
    eReader4: 'Contents, thumbnails, bookmarks',
    soon: 'Coming soon',
    main: 'Main edition',
    ePro: 'Pro',
    eProFor: 'For everything PDF: reading, editing and converting.',
    ePro1: 'Everything in Reader',
    ePro2: 'Highlights and notes saved inside the file',
    ePro3: 'Edit text and pictures, sign, fill in forms',
    ePro4: 'Convert to and from Word, Excel, PowerPoint',
    ePro5: 'Merge, split, compress, protect, OCR',
    k3: '04 · Install',
    inTitle: 'Install in a minute',
    in1t: 'Download the installer',
    in1d: 'Get the KIWI Lite .exe file from the button at the top of the page.',
    in2t: 'Run it',
    in2d: 'The installer is not code-signed yet. If Windows SmartScreen warns you, click More info, then Run anyway.',
    in3t: 'Open your files',
    in3d: 'On first launch KIWI asks whether to become your default PDF app. It never changes that without your consent.',
    k5: '05 · Questions',
    faqTitle: 'Before you start',
    faqSub: 'What KIWI does, and what it does not, plainly.',
    q1: 'How much does KIWI cost?',
    a1: 'Lite is free and available now. Reader and Pro are paid editions that are not on sale yet; we will announce prices and dates on this page.',
    q2: 'Are my files uploaded?',
    a2: 'No. Every tool runs on your computer, including conversion and text recognition, and you can use them with the internet switched off.',
    q3: 'How accurate is PDF to Word, Excel and PowerPoint?',
    a3: 'Simple documents come out well. Complex layouts can shift, so check the result. Scanned pages need text recognition first.',
    q4: 'Do I need Microsoft Office?',
    a4: 'No. KIWI converts DOCX, XLSX, CSV and PPTX itself, with a simpler layout. If Office is installed, KIWI uses it for the closest result. Older formats such as DOC, XLS and PPT do need Office.',
    q5: 'What are the limits of text editing?',
    a5: 'KIWI uses the fonts installed on your computer and picks a similar one if the original is missing. If your text grows, the rest of the page does not move by itself. Arabic text you add always looks right, but copying it from some other apps may give separated letters.',
    q6: 'How well does it read scanned pages?',
    a6: 'Printed text is read well when the scan is clear. Expect some mistakes in tables and mixed-language text. Handwriting is not supported.',
    q7: 'Is the signature a certified digital signature?',
    a7: 'No. KIWI places a picture of your signature on the page. It is not a certificate-based digital signature.',
    helpTitle: 'Something not working?',
    helpText: 'Tell us on GitHub what happened and which Windows version you use, or suggest a feature. The page is public, so do not attach private documents.',
    helpBtn: 'Report a problem',
    brandTitle: 'The KIWI visual identity',
    brandText: 'The logo, colours, fonts and elements, and how to use them in icons, PDF files and file names.',
    brandBtn: 'Open the brand guide',
    made: '© 2026 Mohamed Farrag. All rights reserved',
    license: 'License',
  };
  // Pictures of the app, one for each language.
  const shots = {
    pro: {
      src: 'pro',
      ar: 'صفحة الأدوات في KIWI برو: التحرير والتوقيع والصفحات والتحويل',
      en: 'The KIWI Pro tools page: edit and sign, pages and conversions',
    },
    edit: {
      src: 'pro-edit',
      ar: 'تحرير فقرة عربية داخل ملف PDF في KIWI برو',
      en: 'Editing a paragraph inside a PDF in KIWI Pro',
    },
  };
  const description = document.querySelector('meta[name="description"]');

  // Keep the Arabic text that is already in the page.
  const ar = { title: document.title, description: description.content };
  document.querySelectorAll('[data-t]').forEach((el) => {
    ar[el.dataset.t] = el.textContent;
  });
  document.querySelectorAll('[data-h]').forEach((el) => {
    ar[el.dataset.h] = el.innerHTML;
  });

  const button = document.getElementById('lang');

  function apply(lang) {
    const t = lang === 'en' ? en : ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = t.title;
    description.content = t.description;
    document.querySelectorAll('[data-t]').forEach((el) => {
      if (t[el.dataset.t]) el.textContent = t[el.dataset.t];
    });
    // Trusted strings from this file only: they may hold a <mark>.
    document.querySelectorAll('[data-h]').forEach((el) => {
      if (t[el.dataset.h]) el.innerHTML = t[el.dataset.h];
    });
    document.querySelectorAll('[data-shot]').forEach((img) => {
      const shot = shots[img.dataset.shot];
      img.src = `assets/img/${shot.src}-${lang}.webp`;
      img.alt = shot[lang];
    });
    button.textContent = lang === 'en' ? 'العربية' : 'English';
    button.lang = lang === 'en' ? 'ar' : 'en';
    document.querySelectorAll('a[href^="brand"]').forEach((a) => {
      a.href = lang === 'en' ? 'brand-en.html' : 'brand.html';
    });
  }

  let lang = new URLSearchParams(location.search).get('lang');
  if (!lang) {
    try { lang = localStorage.getItem('kiwi-lang'); } catch (_) { /* private mode */ }
  }
  if (!lang) lang = (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  if (lang !== 'ar') apply('en');

  // Only a choice the visitor made is remembered.
  button.addEventListener('click', () => {
    const next = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    apply(next);
    try { localStorage.setItem('kiwi-lang', next); } catch (_) { /* private mode */ }
  });

  // Header border once the page scrolls.
  const top = document.querySelector('.top');
  const onScroll = () => top.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal sections as they come into view.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
})();
