// small utilities
const $ = sel => document.querySelector(sel);

document.addEventListener('DOMContentLoaded', () => {
  // year filler
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toggle = $('#login-toggle');
  const panel = $('#login-panel');
  const inner = panel.querySelector('.panel-inner');
  const shadow = panel.querySelector('.panel-shadow');
  const close = $('#login-close');
  const form = $('#login-form');
  const msg = $('#login-message');
  const demo = $('#demo-login');

  let opened = false;

  // open animation: add .open
  function openPanel() {
    if (opened) return;
    panel.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    // give tiny bounce to icon
    toggle.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' });
    // focus first field after animation
    setTimeout(() => {
      const first = panel.querySelector('input');
      if (first) first.focus();
    }, 260);
    opened = true;
  }

  function closePanel(opt = {}) {
    if (!opened) return;
    panel.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    // remove any success class
    inner.classList.remove('success');
    if (opt.focusToggle !== false) toggle.focus();
    opened = false;
  }

  toggle.addEventListener('click', () => {
    if (opened) closePanel();
    else openPanel();
  });

  close.addEventListener('click', () => closePanel());

  // close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && opened) closePanel();
  });

  // click outside the panel should close (but avoid closing when interacting)
  panel.addEventListener('pointerdown', (ev) => {
    if (ev.target === panel) closePanel();
  });

  // simple validation + fake submit to show success animation
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';
    const email = form.email.value.trim();
    const pass = form.password.value;

    if (!email) return (msg.textContent = 'Enter email');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (msg.textContent = 'Enter a valid email');
    if (!pass || pass.length < 6) return (msg.textContent = 'Password must be at least 6 characters');

    // Simulate network check & success animation: disable form, pulse button
    form.querySelector('.submit').disabled = true;
    msg.textContent = 'Signing in…';

    // fake delay
    setTimeout(() => {
      msg.textContent = 'Welcome back!';
      // success animation: add class that scales down panel to the button
      inner.classList.add('success');

      // after animation finishes, close panel and restore form
      setTimeout(() => {
        form.reset();
        form.querySelector('.submit').disabled = false;
        msg.textContent = '';
        closePanel({ focusToggle: true });
      }, 650);
    }, 700);
  });

  // demo login (fills form and submits)
  demo.addEventListener('click', () => {
    form.email.value = 'demo@local';
    form.password.value = 'demopass';
    // small visual pulse
    form.querySelector('.submit').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 320 });
    setTimeout(() => form.dispatchEvent(new Event('submit', { cancelable: true })), 260);
  });

  // small keyboard accessibility: open with Enter when toggle focused
  toggle.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });

});
