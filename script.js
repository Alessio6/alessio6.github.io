(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // UK clock
  const clock = $('#clock');
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London'
    }) + ' UK';
  };
  tick(); setInterval(tick, 30000);
  $('#yr').textContent = new Date().getFullYear();

  // Skills selector
  const skills = [
    ['Programming', 'Python, C++, Java, SQL and MATLAB, with a solid grounding in data structures, algorithms and object-oriented design.'],
    ['Machine Learning', 'Classification, clustering, feature engineering and rigorous model evaluation with scikit-learn, XGBoost and PyTorch.'],
    ['Computer Vision', 'Object detection with YOLO and OpenCV, trained on custom datasets and deployed into usable tools.'],
    ['Data & LLMs', 'Pandas, NumPy, DuckDB, MLflow; retrieval-augmented generation with measured retrieval quality and citation accuracy.'],
    ['Software', 'Flask, FastAPI, Flutter, Firebase, SQLite, MySQL, Docker, Git and Agile sprint planning.'],
    ['Research & Maths', 'Statistics, linear algebra, calculus, numerical optimisation, experimental design and scientific reporting.']
  ];
  const list = $('#skillList'), panel = $('#skillPanel'), cur = $('#skCur');
  skills.forEach(([name], i) => {
    const li = document.createElement('li');
    li.setAttribute('role', 'presentation');
    li.innerHTML = `<button type="button" role="tab" aria-selected="false">${name}</button>`;
    li.firstChild.addEventListener('click', () => select(i, true));
    list.appendChild(li);
  });
  const tabs = $$('button', list);
  let idx = 0, timer;
  function select(i, user) {
    idx = i;
    tabs.forEach((b, n) => b.setAttribute('aria-selected', n === i));
    cur.textContent = String(i + 1).padStart(2, '0');
    panel.classList.remove('swap'); void panel.offsetWidth;
    panel.innerHTML = `<h3></h3><p></p>`;
    $('h3', panel).textContent = skills[i][0];
    $('p', panel).textContent = skills[i][1];
    panel.classList.add('swap');
    if (user) clearInterval(timer);
  }
  select(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => select((idx + 1) % skills.length), 5000);
  }

  // Scroll reveal
  const targets = $$('.statement, .about__actions, .facts, .sec-title, .card, .result, .timeline li, .skills__panel');
  targets.forEach(t => t.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  targets.forEach(t => io.observe(t));

  // Results chart readout
  const neat = $('#neatChart'), readout = $('output', neat), plot = $('.cols__bars', neat);
  plot.addEventListener('pointermove', e => {
    const col = e.target.closest('[data-g]');
    if (col) readout.textContent = `${col.dataset.v} in generation ${col.dataset.g}`;
  });
  plot.addEventListener('pointerleave', () => { readout.textContent = ''; });

  // CV modal
  const modal = $('#cvModal'), frame = $('.modal__frame', modal);
  let lastFocus;
  const open = () => {
    lastFocus = document.activeElement;
    if (!frame.src) frame.src = frame.dataset.src;
    modal.hidden = false; document.body.classList.add('lock');
    $('#cvClose').focus();
  };
  const close = () => {
    modal.hidden = true; document.body.classList.remove('lock');
    lastFocus && lastFocus.focus();
  };
  $$('[data-open-cv]').forEach(b => b.addEventListener('click', open));
  $$('[data-close-cv]').forEach(b => b.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // keep focus inside modal
      const f = $$('a[href],button,iframe', modal).filter(x => !x.disabled);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
