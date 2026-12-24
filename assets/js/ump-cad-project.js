(() => {
  'use strict';
  const toc = document.querySelector('.page-toc');
  const wideScreen = window.matchMedia('(min-width: 1200px)');
  const tocLinks = [...toc.querySelectorAll('a')];
  const tocSections = tocLinks.map(link => document.querySelector(link.getAttribute('href')));
  function syncTocLayout() {
    toc.open = wideScreen.matches;
  }
  syncTocLayout();
  wideScreen.addEventListener('change', syncTocLayout);
  tocLinks.forEach(link => link.addEventListener('click', () => {
    if (!wideScreen.matches) toc.open = false;
  }));
  let tocFramePending = false;
  function updateToc() {
    const readingLine = Math.min(180, window.innerHeight * 0.25);
    let active = 0;
    tocSections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= readingLine) active = index;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = tocLinks.length - 1;
    tocLinks.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    tocFramePending = false;
  }
  function scheduleTocUpdate() {
    if (!tocFramePending) {
      tocFramePending = true;
      requestAnimationFrame(updateToc);
    }
  }
  window.addEventListener('scroll', scheduleTocUpdate, {passive: true});
  window.addEventListener('resize', scheduleTocUpdate);
  window.addEventListener('load', scheduleTocUpdate);
  updateToc();

  // Table 1 from the supplied UMP-CAD manuscript.
  const results = {
  "text": [
    [
      "Parts2Words",
      "CVPR 2023",
      4.81,
      15.73,
      23.6,
      61,
      44.14
    ],
    [
      "TriCoLo",
      "WACV 2024",
      2.12,
      8.53,
      13.6,
      144,
      24.25
    ],
    [
      "SCA3D",
      "ICRA 2025",
      6.33,
      19.27,
      27.5,
      45,
      53.1
    ],
    [
      "RoMa",
      "TMM 2025",
      3.8,
      12.23,
      18.6,
      99,
      34.63
    ],
    [
      "RMARN",
      "AAAI 2025",
      6.37,
      18.83,
      27.68,
      46,
      52.88
    ],
    [
      "IMMA",
      "arXiv 2026",
      9.18,
      26.01,
      35.74,
      26,
      70.93
    ],
    [
      "H²ARN",
      "AAAI 2026",
      5.11,
      15.58,
      23.18,
      70,
      43.87
    ],
    [
      "UMP-CAD (Ours)",
      "—",
      9.95,
      26.03,
      35.86,
      26,
      71.84
    ]
  ],
  "cad": [
    [
      "Parts2Words",
      "CVPR 2023",
      4.16,
      13.6,
      21.1,
      64,
      38.86
    ],
    [
      "TriCoLo",
      "WACV 2024",
      2.77,
      9.57,
      15.4,
      123,
      27.74
    ],
    [
      "SCA3D",
      "ICRA 2025",
      5.58,
      16.33,
      23.7,
      58,
      45.61
    ],
    [
      "RoMa",
      "TMM 2025",
      3.84,
      11.78,
      18.4,
      110,
      34.02
    ],
    [
      "RMARN",
      "AAAI 2025",
      5.62,
      15.92,
      23.17,
      66,
      44.71
    ],
    [
      "IMMA",
      "arXiv 2026",
      7.4,
      20.92,
      30.11,
      35,
      58.43
    ],
    [
      "H²ARN",
      "AAAI 2026",
      4.81,
      13.87,
      20.38,
      84,
      39.06
    ],
    [
      "UMP-CAD (Ours)",
      "—",
      8.09,
      21.65,
      30.63,
      33,
      60.37
    ]
  ]
};
  function selectDataset(dataset) {
    document.getElementById('result-body').innerHTML = results[dataset].map(row => `<tr${row[0].includes('(Ours)') ? ' class="highlight"' : ''}>${row.map((value,index) => `<td>${typeof value === 'number' ? (index === 5 ? String(value) : value.toFixed(2)) : value}</td>`).join('')}</tr>`).join('');
    document.getElementById('dataset-label').textContent = dataset === 'text' ? 'Text2CAD' : 'CADTranslator';
    document.querySelectorAll('[data-dataset]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.dataset === dataset)));
  }
  document.querySelectorAll('[data-dataset]').forEach(button => button.addEventListener('click', () => selectDataset(button.dataset.dataset)));
  selectDataset('text');

  const dialog = document.getElementById('figure-dialog');
  const dialogImage = document.getElementById('dialog-image');
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img');
    if (typeof dialog.showModal !== 'function') {
      window.open(image.src, '_blank', 'noopener,noreferrer');
      return;
    }
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    document.getElementById('dialog-caption').textContent = button.closest('figure').querySelector('figcaption').textContent;
    dialog.showModal();
  }));
  document.getElementById('close-figure').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });

  document.getElementById('copy-citation').addEventListener('click', async event => {
    const button = event.currentTarget;
    const bibtex = document.getElementById('bibtex');
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      button.textContent = 'Copied';
      status.textContent = 'BibTeX copied to clipboard.';
      setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2200);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtex);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Text selected';
      status.textContent = 'Press Command+C or Control+C to copy the selected BibTeX.';
    }
  });
})();
