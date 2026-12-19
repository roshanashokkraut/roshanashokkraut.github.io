// Local, accessible stage switcher; no network requests or external libraries.
(() => {
  'use strict';
  const stages = [
    {key:'bim', badge:'01 / BIM MODEL', kicker:'FOUNDATION', title:'Model the built environment', description:'A structured BIM model combines architectural geometry and engineering information into a coordinated digital foundation.', caption:'Model geometry and engineering information'},
    {key:'automation', badge:'02 / AUTOMATION', kicker:'WORKFLOW', title:'Connect tools and processes', description:'Automation links model information to repeatable tasks, validation and document workflows, helping teams reduce manual effort.', caption:'Connected workflows and data movement'},
    {key:'ai', badge:'03 / AI & DIGITAL TWIN', kicker:'FUTURE', title:'Turn data into insight', description:'A digital twin concept connects engineering information with analytical views. AI-assisted approaches can help surface useful patterns and insights.', caption:'Connected information and intelligent insight'}
  ];
  const stageEl = document.getElementById('visualStage');
  const tabs = [...document.querySelectorAll('[data-select]')];
  const next = document.getElementById('nextStage');
  if (!stageEl || !next || tabs.length !== 3) return;
  let current = 0;
  const setText = (id, value) => { const el = document.getElementById(id); if(el) el.textContent = value; };
  function selectStage(index) {
    current = ((index % stages.length) + stages.length) % stages.length;
    const s = stages[current];
    stageEl.dataset.stage = s.key;
    setText('stageBadge', s.badge);
    setText('stageKicker', s.kicker);
    setText('stageTitle', s.title);
    setText('stageDescription', s.description);
    setText('stageCaption', s.caption);
    tabs.forEach(btn => {
      const active = btn.dataset.select === s.key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    next.textContent = current === 2 ? 'Back to BIM ↺' : 'Next stage →';
  }
  tabs.forEach((btn, index) => btn.addEventListener('click', () => selectStage(index)));
  next.addEventListener('click', () => selectStage(current + 1));
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  selectStage(0);
})();