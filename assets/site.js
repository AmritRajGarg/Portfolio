(() => {
  'use strict';
  const header = document.querySelector('.navshell');
  const navLinks = [...header.querySelectorAll('.navlinks a')];
  const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));
  let queued = false;
  function updateNav() {
    queued = false;
    const threshold = header.offsetHeight + 28;
    const active = sections.filter(section => section.getBoundingClientRect().top <= threshold).pop() || sections[0];
    for (const link of navLinks) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function queueUpdate() {
    if (!queued) { queued = true; requestAnimationFrame(updateNav); }
  }
  function measureHeader() {
    document.documentElement.style.setProperty('--nav-height', header.offsetHeight + 'px');
    queueUpdate();
  }
  measureHeader();
  if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header);
  window.addEventListener('resize',measureHeader);
  window.addEventListener('scroll',queueUpdate,{passive:true});
  document.addEventListener('toggle',queueUpdate,true);

  function openTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    const details = target?.closest('details');
    if (details) details.open = true;
    return target;
  }
  function restoreTarget() {
    const target = openTarget(location.hash);
    if (target?.matches('details')) target.scrollIntoView({block:'start',behavior:'instant'});
    queueUpdate();
  }
  document.addEventListener('click',event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) openTarget(link.hash);
  });
  window.addEventListener('hashchange',restoreTarget);
  restoreTarget();

  const menu = document.getElementById('command');
  const trigger = document.querySelector('.cmd');
  const query = document.getElementById('command-input');
  const commands = [...menu.querySelectorAll('.command-list a')];
  function filter() {
    const term = query.value.trim().toLowerCase();
    commands.forEach(link => { link.hidden = !link.textContent.toLowerCase().includes(term); });
    menu.querySelector('.empty').hidden = commands.some(link => !link.hidden);
  }
  function showMenu() {
    if (document.querySelector('dialog[open]')) return;
    query.value = ''; filter(); menu.showModal(); query.focus();
  }
  if (typeof menu.showModal === 'function') {
    trigger.hidden = false;
    trigger.addEventListener('click',showMenu);
    document.addEventListener('keydown',event => {
      if (event.key !== '/' || event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey ||
          event.target.closest('textarea,input,select,[contenteditable]') || document.querySelector('dialog[open]')) return;
      event.preventDefault(); showMenu();
    });
    query.addEventListener('input',filter);
    query.addEventListener('keydown',event => {
      const match = commands.find(link => !link.hidden);
      if (event.key === 'Enter' && match) { event.preventDefault(); match.click(); }
      if (event.key === 'ArrowDown' && match) { event.preventDefault(); match.focus(); }
    });
    commands.forEach(link => link.addEventListener('click',() => {
      menu.close(); openTarget(link.hash)?.focus({preventScroll:true});
    }));
  }
  const resume = document.getElementById('resume');
  let resumeWasOpen = false;
  window.addEventListener('beforeprint',() => { resumeWasOpen = resume.open; resume.open = true; });
  window.addEventListener('afterprint',() => { resume.open = resumeWasOpen; });
  document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
  const form = document.querySelector('#contact-form');
  if (form) {
    for (const field of form.querySelectorAll('input,textarea')) {
      field.addEventListener('input', () => field.setCustomValidity(''));
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.namedItem('name');
      const message = form.elements.namedItem('message');
      for (const field of [name,message]) {
        if (!field.value.trim()) field.setCustomValidity('Please enter some text.');
      }
      if (!form.reportValidity()) return;
      const sender = form.elements.namedItem('email').value.trim();
      const subject = 'Portfolio enquiry from ' + name.value.trim();
      const body = message.value.trim() + '\r\n\r\n' + name.value.trim() + '\r\n' + sender;
      const draft = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      document.getElementById('form-status').textContent = 'Send the draft from your email app. You can also use the address under Correspondence.';
      window.location.href = draft;
    });
  }
})();
